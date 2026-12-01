import test from 'node:test';
import assert from 'node:assert/strict';
import { deployPages, readPages, rehearsePages } from '../scripts/production/pages.mjs';

const project = 'aeo-scoring-preview-20261105-kk7';
const domain = `${project}.pages.dev`;
const oldSha = 'a'.repeat(40), sha = 'b'.repeat(40);
const oldId = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', newId = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', otherId = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
const manifest = { '/index.html': 'c'.repeat(32) };
function projectState(id = oldId, commit = oldSha) {
  return { name: project, production_branch: 'main', domains: [domain], canonical_deployment: { id, environment: 'production' }, details: { id, environment: 'production', latest_stage: { status: 'success' }, deployment_trigger: { metadata: { commit_hash: commit, branch: 'main' } } } };
}
function mock({ states = [projectState()], created = { id: newId } } = {}) {
  const calls = [];
  let index = 0, state;
  return { calls, request: async (path, options = {}) => {
    calls.push({ path, ...options });
    if (path.endsWith('/upload-token')) return { jwt: 'secret-token' };
    if (options.method === 'POST') return created;
    if (path.includes('/deployments/')) return state.details;
    state = states[Math.min(index++, states.length - 1)];
    return state;
  } };
}
const previous = { project, domain, sourceCommit: oldSha, deploymentId: oldId };
test('reads the exact successful production identity', async () => {
  assert.deepEqual(await readPages(mock().request), previous);
  for (const bad of [
    { ...projectState(), name: 'other' },
    { ...projectState(), domains: [] },
    { ...projectState(), production_branch: 'preview' },
    { ...projectState(), canonical_deployment: null },
    { ...projectState(), details: { ...projectState().details, latest_stage: { status: 'failure' } } },
  ]) await assert.rejects(readPages(mock({ states: [bad] }).request));
});

test('uploads reviewed assets and posts a multipart production deployment', async () => {
  const api = mock({ states: [projectState(), projectState(), projectState(newId, sha)] });
  let assertions = 0;
  const receipt = await deployPages({ request: api.request, previous, sha, directory: 'dist', assertCurrent: async () => { assertions++; }, upload: async args => {
    assert.deepEqual(args, { directory: 'dist', token: 'secret-token' });
    return manifest;
  } });
  assert.deepEqual(receipt, { project, domain, sourceCommit: sha, deploymentId: newId });
  assert.equal(assertions, 2);
  const post = api.calls.find(call => call.method === 'POST');
  assert.equal(post.path, `/pages/projects/${project}/deployments`);
  assert.equal(post.body.get('manifest'), JSON.stringify(manifest));
  assert.equal(post.body.get('branch'), 'main');
  assert.equal(post.body.get('commit_hash'), sha);
  assert.equal(post.body.get('commit_dirty'), 'false');
});

test('stops on initial drift before token or asset upload', async () => {
  const api = mock({ states: [projectState(otherId)] });
  await assert.rejects(deployPages({ request: api.request, previous, sha, directory: 'dist', assertCurrent: async () => {}, upload: async () => { throw Error('must not upload'); } }), /drifted/);
  assert.equal(api.calls.length, 2);
});

test('stops on drift after upload and on changed main before creation', async () => {
  const api = mock({ states: [projectState(), projectState(otherId)] });
  await assert.rejects(deployPages({ request: api.request, previous, sha, directory: 'dist', assertCurrent: async () => {}, upload: async () => manifest }), /drifted/);
  assert.ok(!api.calls.some(call => call.method === 'POST'));
  const api2 = mock();
  let count = 0;
  await assert.rejects(deployPages({ request: api2.request, previous, sha, directory: 'dist', assertCurrent: async () => { if (++count === 2) throw Error('main changed'); }, upload: async () => manifest }), /main changed/);
  assert.ok(!api2.calls.some(call => call.method === 'POST'));
});

test('rejects malformed manifests and unexpected activation', async () => {
  const api = mock();
  await assert.rejects(deployPages({ request: api.request, previous, sha, directory: 'dist', assertCurrent: async () => {}, upload: async () => ({ '/index.html': 'invalid' }) }), /manifest/);
  assert.ok(!api.calls.some(call => call.method === 'POST'));
  const api2 = mock({ states: [projectState(), projectState(), projectState(otherId, sha)] });
  await assert.rejects(deployPages({ request: api2.request, previous, sha, directory: 'dist', assertCurrent: async () => {}, upload: async () => manifest }), /Unexpected Pages/);
});

test('credential rehearsal publishes only a preview and verifies the original canonical deployment', async () => {
  const api = mock();
  const branch = 'credential-check-123-1';
  const request = async (path, options) => path.endsWith('/deployments/' + newId)
    ? {id:newId,environment:'preview',latest_stage:{status:'success'},deployment_trigger:{metadata:{branch,commit_hash:sha}}}
    : api.request(path,options);
  const options = {request,sha,directory:'dist',branch,upload:async()=>manifest};
  await assert.rejects(rehearsePages({...options,branch:'main'}),/Invalid Pages rehearsal inputs/);
  assert.equal(api.calls.length,0);
  assert.deepEqual(await rehearsePages(options),{previewDeployment:newId,canonicalDeployment:oldId});
  const writes = api.calls.filter(call=>call.method==='POST');
  assert.equal(writes.length,1);
  assert.equal(writes[0].body.get('branch'),branch);
  assert.equal(writes[0].body.get('commit_hash'),sha);
  assert.deepEqual(await readPages(request),previous);
});
