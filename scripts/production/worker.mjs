import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const worker = 'aeo-audit-public-20261105';
const script = `workers/scripts/${worker}`;
const versions = `workers/workers/${worker}/versions`;
const uuid = value => typeof value === 'string' && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);
const stable = value => JSON.stringify(value, function (_key, item) {
  if (item && !Array.isArray(item) && typeof item === 'object') return Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b)));
  return item;
});
const required = ['AUDIT_DB', 'AUDIT_SELF', 'AUDIT_RATE_SECRET', 'AUDIT_USAGE_READ_TOKEN', 'AUDIT_AI', 'AUDIT_BROWSER', 'AUDIT_PREVIEW_PASSWORD', 'AUDIT_PUBLIC_ACCESS', 'AUDIT_QUEUE', 'AUDIT_QUEUE_MODE', 'AUDIT_SNAPSHOTS', 'AUDIT_AI_PROVIDER', 'AUDIT_GRANITE_KEYED', 'AUDIT_AI_GATEWAY_TOKEN'];
const versionFields = ['bindings', 'compatibility_date', 'compatibility_flags', 'limits', 'placement', 'usage_model', 'observability', 'assets', 'env', 'exports', 'containers', 'logpush', 'tail_consumers'];
function safeVersion(version) {
  if (!version || !uuid(version.id) || !Array.isArray(version.bindings) || version.limits?.cpu_ms !== 1000) throw Error('Worker version or CPU limit is invalid');
  const names = new Set();
  for (const binding of version.bindings) {
    if (!binding || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(binding.name) || names.has(binding.name) || typeof binding.type !== 'string') throw Error('Invalid Worker binding inventory');
    names.add(binding.name);
  }
  if (required.some(name => !names.has(name))) throw Error('Required Worker bindings missing');
  if (!version.bindings.some(b => b.type === 'r2_bucket') || !version.bindings.some(b => b.type === 'queue')) throw Error('Required Worker resources missing');
  const result = {};
  for (const key of versionFields) if (version[key] !== undefined) result[key] = version[key];
  // Secret values are never needed for comparisons or logs.
  result.bindings = result.bindings.map(b => b.type === 'secret_text' ? { name: b.name, type: b.type } : b).sort((a, b) => a.name.localeCompare(b.name));
  return result;
}
function active(deployments) {
  const list = Array.isArray(deployments) ? deployments : deployments?.deployments;
  if (!Array.isArray(list) || !list.length) throw Error('Worker deployment inventory unavailable');
  const deployment = list[0];
  if (!uuid(deployment.id) || deployment.strategy !== 'percentage' || deployment.versions?.length !== 1 || deployment.versions[0].percentage !== 100 || !uuid(deployment.versions[0].version_id)) throw Error('Worker must have one active version at 100%');
  return deployment;
}
export async function readWorker(request) {
  const deployment = active(await request(`${script}/deployments`));
  const versionId = deployment.versions[0].version_id;
  const [version, settings, schedules, subdomain] = await Promise.all([
    request(`${versions}/${versionId}`), request(`${script}/script-settings`), request(`${script}/schedules`), request(`${script}/subdomain`),
  ]);
  if (version.id !== versionId || !settings || !schedules || !subdomain) throw Error('Worker state unavailable');
  const state = safeVersion(version);
  const tag = version.annotations?.['workers/tag'];
  const commit = version.annotations?.['workers/commit_sha'];
  if (/^[0-9a-f]{40}$/.test(tag ?? '') && /^[0-9a-f]{40}$/.test(commit ?? '') && tag !== commit) throw Error('Conflicting Worker source annotations');
  const sourceCommit = /^[0-9a-f]{40}$/.test(tag ?? '') ? tag : /^[0-9a-f]{40}$/.test(commit ?? '') ? commit : null;
  return { sourceCommit, versionId, deploymentId: deployment.id, state, settings, schedules, subdomain };
}
async function bundle(directory) {
  const modules = [];
  const root = await readdir(directory, { withFileTypes: true });
  for (const entry of root) {
    if (entry.name === 'index.js' && entry.isFile()) {
      const content = await readFile(join(directory, entry.name));
      modules.push({ name: entry.name, content_type: 'application/javascript+module', content_base64: content.toString('base64') });
    } else if (entry.name === '.vite' && entry.isDirectory()) {
      for (const item of await readdir(join(directory, '.vite'), { withFileTypes: true })) {
        if (!item.isFile() || item.name !== 'manifest.json') throw Error('Unexpected Worker build metadata');
      }
    } else if (entry.isFile() && entry.name === 'index.js.map') {
      // Source maps are build metadata and are not uploaded.
    } else if (entry.name === 'assets' && entry.isDirectory()) {
      for (const asset of await readdir(join(directory, 'assets'), { withFileTypes: true })) {
        if (asset.isFile() && /^[A-Za-z0-9_-]+\.js\.map$/.test(asset.name)) continue;
        if (!asset.isFile() || !/^[A-Za-z0-9_-]+\.js$/.test(asset.name)) throw Error('Unexpected Worker bundle asset');
        const content = await readFile(join(directory, 'assets', asset.name));
        modules.push({ name: `assets/${asset.name}`, content_type: 'application/javascript+module', content_base64: content.toString('base64') });
      }
    } else throw Error('Unexpected Worker bundle entry');
  }
  if (!modules.some(m => m.name === 'index.js')) throw Error('Worker bundle entrypoint missing');
  modules.sort((a, b) => a.name.localeCompare(b.name));
  return modules;
}
async function stageWorker({ request, previous, sha, bundleDirectory, message }) {
  if (!/^[0-9a-f]{40}$/.test(sha) || !previous || !uuid(previous.versionId)) throw Error('Invalid Worker release inputs');
  const modules = await bundle(bundleDirectory);
  const before = await readWorker(request);
  if (stable(before) !== stable(previous)) throw Error('Worker state changed before upload');
  // The beta API rejects requests that contain both env and bindings.
  const { env: _env, ...uploadState } = before.state;
  const body = { ...uploadState, main_module: 'index.js', modules, bindings: before.state.bindings.map(({ name }) => ({ name, type: 'inherit', version_id: before.versionId })), annotations: { 'workers/tag': sha, 'workers/message': message } };
  const uploaded = await request(versions, { method: 'POST', query: { deploy: false }, body });
  if (!uuid(uploaded?.id) || uploaded.id === before.versionId) throw Error('Invalid uploaded Worker version');
  const candidate = await request(`${versions}/${uploaded.id}`);
  if (candidate.id !== uploaded.id || candidate.annotations?.['workers/tag'] !== sha || stable(safeVersion(candidate)) !== stable(before.state)) throw Error('Uploaded Worker version differs from active configuration');
  const current = await readWorker(request);
  if (stable(current) !== stable(before)) throw Error('Worker state changed before activation');
  return { before, uploaded, modules };
}

export async function rehearseWorker({ request, sha, bundleDirectory }) {
  const previous = await readWorker(request);
  const { before, uploaded } = await stageWorker({
    request, previous, sha, bundleDirectory, message: 'Inactive credential rehearsal ' + sha
  });
  return { uploadedVersion: uploaded.id, activeVersion: before.versionId, cpuMs: before.state.limits.cpu_ms };
}

export async function deployWorker({ request, previous, sha, bundleDirectory, assertCurrent }) {
  if (typeof assertCurrent !== 'function') throw Error('Invalid Worker release inputs');
  const { before, uploaded, modules } = await stageWorker({ request, previous, sha, bundleDirectory, message: 'Release ' + sha });
  await assertCurrent();
  const deployment = await request(`${script}/deployments`, { method: 'POST', body: { strategy: 'percentage', versions: [{ version_id: uploaded.id, percentage: 100 }] } });
  if (!uuid(deployment?.id)) throw Error('Invalid Worker deployment response');
  const after = await readWorker(request);
  if (after.versionId !== uploaded.id || after.deploymentId !== deployment.id || after.sourceCommit !== sha || stable(after.state) !== stable(before.state) || stable(after.settings) !== stable(before.settings) || stable(after.schedules) !== stable(before.schedules) || stable(after.subdomain) !== stable(before.subdomain)) throw Error('Worker activation readback mismatch');
  const hashes = Object.fromEntries(modules.map(m => [m.name, createHash('sha256').update(Buffer.from(m.content_base64, 'base64')).digest('hex')]));
  return { sourceCommit: sha, previousVersionId: before.versionId, versionId: after.versionId, deploymentId: after.deploymentId, moduleSha256: hashes };
}
