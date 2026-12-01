import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readWorker, deployWorker, rehearseWorker } from '../scripts/production/worker.mjs';

const old = '11111111-1111-4111-8111-111111111111', next = '22222222-2222-4222-8222-222222222222';
const oldDeployment = '33333333-3333-4333-8333-333333333333', newDeployment = '44444444-4444-4444-8444-444444444444';
const sha = 'a'.repeat(40);
const bindings = ['AUDIT_DB', 'AUDIT_SELF', 'AUDIT_RATE_SECRET', 'AUDIT_USAGE_READ_TOKEN', 'AUDIT_AI', 'AUDIT_BROWSER', 'AUDIT_PREVIEW_PASSWORD', 'AUDIT_PUBLIC_ACCESS', 'AUDIT_QUEUE', 'AUDIT_QUEUE_MODE', 'AUDIT_SNAPSHOTS', 'AUDIT_AI_PROVIDER', 'AUDIT_GRANITE_KEYED', 'AUDIT_AI_GATEWAY_TOKEN'].map(name => ({ name, type: name === 'AUDIT_QUEUE' ? 'queue' : name === 'AUDIT_SNAPSHOTS' ? 'r2_bucket' : name.includes('SECRET') || name.includes('PASSWORD') || name.includes('TOKEN') ? 'secret_text' : 'plain_text' }));
const base = { id: old, annotations: { 'workers/commit_sha': 'b'.repeat(40) }, bindings, limits: { cpu_ms: 1000 }, env: { AUDIT_QUEUE: { type: 'queue' } }, compatibility_date: '2026-11-05', compatibility_flags: ['nodejs_compat'] };
function api() {
  let version = structuredClone(base), deployment = oldDeployment, candidate;
  const calls = [];
  const request = async (path, options = {}) => {
    calls.push({ path, ...options });
    if (options.method === 'POST' && path.endsWith('/versions')) {
      candidate = { ...structuredClone(base), id: next, annotations: options.body.annotations };
      return { id: next };
    }
    if (options.method === 'POST' && path.endsWith('/deployments')) { version = candidate; deployment = newDeployment; return { id: deployment }; }
    if (path.endsWith('/deployments')) return { deployments: [{ id: deployment, strategy: 'percentage', versions: [{ version_id: version.id, percentage: 100 }] }] };
    if (path.endsWith(`/versions/${old}`)) return structuredClone(base);
    if (path.endsWith(`/versions/${next}`)) return structuredClone(candidate);
    if (path.endsWith('/script-settings')) return { observability: { enabled: false } };
    if (path.endsWith('/schedules')) return [{ cron: '0 * * * *' }];
    if (path.endsWith('/subdomain')) return { enabled: true, previews_enabled: false };
    throw Error('unexpected endpoint');
  };
  return { request, calls };
}
async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), 'worker-bundle-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(join(dir, 'assets'));
  await mkdir(join(dir, '.vite'));
  await writeFile(join(dir, '.vite/manifest.json'), '{}');
  await writeFile(join(dir, 'index.js.map'), '{}');
  await writeFile(join(dir, 'assets/chunk.js.map'), '{}');
  await writeFile(join(dir, 'index.js'), 'import "./assets/chunk.js";');
  await writeFile(join(dir, 'assets/chunk.js'), 'export default 1;');
  return dir;
}
test('inherits every binding from the active version and verifies the 100% activation', async t => {
  const dir = await fixture(t), { request, calls } = api(), previous = await readWorker(request);
  let checked = false;
  const result = await deployWorker({ request, previous, sha, bundleDirectory: dir, assertCurrent: async () => { checked = true; } });
  assert.equal(previous.sourceCommit, 'b'.repeat(40));
  assert.equal(result.versionId, next);
  assert.equal(checked, true);
  const upload = calls.find(c => c.method === 'POST' && c.path.endsWith('/versions'));
  assert(upload.body.bindings.every(b => b.type === 'inherit' && b.version_id === old));
  assert.deepEqual(upload.body.modules.map(m => m.name), ['assets/chunk.js', 'index.js']);
  assert.equal(upload.body.limits.cpu_ms, 1000);
  assert.equal(upload.body.env, undefined);
  assert.equal(upload.query.deploy, false);
});
test('refuses drift before upload', async t => {
  const dir = await fixture(t), { request, calls } = api(), previous = await readWorker(request);
  previous.versionId = next;
  await assert.rejects(deployWorker({ request, previous, sha, bundleDirectory: dir, assertCurrent: async () => {} }), /changed before upload/);
  assert.equal(calls.some(c => c.method === 'POST'), false);
});
test('refuses an unexpected bundle before any write', async t => {
  const dir = await fixture(t), { request, calls } = api(), previous = await readWorker(request);
  await writeFile(join(dir, 'assets/evil.wasm'), '');
  await assert.rejects(deployWorker({ request, previous, sha, bundleDirectory: dir, assertCurrent: async () => {} }), /Unexpected/);
  assert.equal(calls.some(c => c.method === 'POST'), false);
});
test('refuses a candidate with changed limits before activation', async t => {
  const dir = await fixture(t), client = api(), previous = await readWorker(client.request);
  const request = async (path, options) => {
    const result = await client.request(path, options);
    if (path.endsWith(`/versions/${next}`)) result.limits.cpu_ms = 2000;
    return result;
  };
  await assert.rejects(deployWorker({ request, previous, sha, bundleDirectory: dir, assertCurrent: async () => {} }), /CPU limit/);
  assert.equal(client.calls.some(c => c.method === 'POST' && c.path.endsWith('/deployments')), false);
});
test('does not activate when the source freshness guard fails', async t => {
  const dir = await fixture(t), client = api(), previous = await readWorker(client.request);
  await assert.rejects(deployWorker({ request: client.request, previous, sha, bundleDirectory: dir, assertCurrent: async () => { throw Error('stale'); } }), /stale/);
  assert.equal(client.calls.some(c => c.method === 'POST' && c.path.endsWith('/deployments')), false);
});
test('detects an activation readback mismatch', async t => {
  const dir = await fixture(t), client = api(), previous = await readWorker(client.request);
  let activated = false;
  const request = async (path, options) => {
    const result = await client.request(path, options);
    if (options?.method === 'POST' && path.endsWith('/deployments')) activated = true;
    if (activated && !options?.method && path.endsWith('/deployments')) result.deployments[0].versions[0].percentage = 50;
    return result;
  };
  await assert.rejects(deployWorker({ request, previous, sha, bundleDirectory: dir, assertCurrent: async () => {} }), /100%/);
});

test('credential rehearsal uploads an inactive version and keeps live settings', async t => {
  const bundleDirectory = await fixture(t), {request,calls} = api();
  const result = await rehearseWorker({request,sha,bundleDirectory});
  assert.deepEqual(result,{uploadedVersion:next,activeVersion:old,cpuMs:1000});
  const writes = calls.filter(call=>call.method==='POST');
  assert.equal(writes.length,1);
  assert.match(writes[0].path,/\/versions$/);
  assert.equal(writes[0].query.deploy,false);
  assert.equal((await readWorker(request)).versionId,old);
});
