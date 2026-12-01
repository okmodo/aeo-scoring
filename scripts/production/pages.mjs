import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = 'aeo-scoring-preview-20261105-kk7';
const domain = `${project}.pages.dev`;
const base = `/pages/projects/${project}`;
const uploader = fileURLToPath(new URL('../pages-upload-assets.mjs', import.meta.url));

function validCommit(value) { return typeof value === 'string' && /^[a-f0-9]{40}$/.test(value); }

// This snapshot is deliberately small and JSON-serializable so it can be compared
// with the independently captured state immediately before a release.
const validId = value => typeof value === 'string' && /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(value);

async function readState(request) {
  const p = await request(base);
  if (!p || p.name !== project || p.production_branch !== 'main' || !Array.isArray(p.domains) || !p.domains.includes(domain)) {
    throw new Error('Unexpected Pages project, production branch, or domain');
  }
  const id = p.canonical_deployment?.id;
  if (!validId(id) || p.canonical_deployment?.environment !== 'production') throw new Error('Invalid Pages canonical deployment');
  const deployment = await request(`${base}/deployments/${id}`);
  const sourceCommit = deployment?.deployment_trigger?.metadata?.commit_hash;
  if (deployment?.id !== id || deployment.environment !== 'production' || deployment.deployment_trigger?.metadata?.branch !== 'main' || !validCommit(sourceCommit)) {
    throw new Error('Invalid Pages production deployment details');
  }
  return { project, domain, sourceCommit, deploymentId: id, status: deployment.latest_stage?.status };
}

export async function readPages(request) {
  const { status, ...result } = await readState(request);
  if (status !== 'success') throw new Error('Pages production deployment is missing or not successful');
  return result;
}

async function uploadAssets({ directory, token }) {
  const temp = await mkdtemp(join(tmpdir(), 'aeo-pages-'));
  const manifest = join(temp, 'manifest.json');
  try {
    await new Promise((accept, reject) => {
      const child = spawn(process.execPath, [uploader, resolve(directory), manifest], { stdio: ['pipe', 'ignore', 'ignore'], env: {} });
      child.on('error', reject);
      child.on('close', code => code === 0 ? accept() : reject(new Error('Pages asset upload failed')));
      child.stdin.on('error', () => {});
      child.stdin.end(token);
    });
    return JSON.parse(await readFile(manifest, 'utf8'));
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

function sameSnapshot(a, b) {
  return a && a.project === b.project && a.domain === b.domain && a.sourceCommit === b.sourceCommit && a.deploymentId === b.deploymentId;
}

async function makeDeploymentBody({ request, directory, sha, branch, upload }) {
  const credential = await request(`${base}/upload-token`);
  const token = credential?.jwt;
  if (typeof token !== 'string' || !token || /\s/.test(token)) throw new Error('Invalid Pages upload token');
  const manifest = await upload({ directory, token });
  if (!manifest || Array.isArray(manifest) || typeof manifest !== 'object' || typeof manifest['/index.html'] !== 'string' || Object.keys(manifest).length > 20000 || Object.values(manifest).some(value => typeof value !== 'string' || !/^[a-f0-9]{32}$/.test(value))) {
    throw new Error('Invalid Pages asset manifest');
  }
  const body = new FormData();
  body.append('manifest', JSON.stringify(manifest));
  body.append('branch', branch);
  body.append('commit_hash', sha);
  body.append('commit_dirty', 'false');
  return body;
}

export async function rehearsePages({ request, sha, directory, branch, upload = uploadAssets }) {
  if (!validCommit(sha) || !directory || !/^credential-check-[0-9]+-[0-9]+$/.test(branch ?? '')) {
    throw new Error('Invalid Pages rehearsal inputs');
  }
  const previous = await readPages(request);
  const body = await makeDeploymentBody({ request, directory, sha, branch, upload });
  if (!sameSnapshot(previous, await readPages(request))) throw new Error('Pages production state drifted');
  const deployment = await request(base + '/deployments', { method: 'POST', body });
  if (!validId(deployment?.id) || deployment.id === previous.deploymentId) throw new Error('Invalid Pages rehearsal deployment ID');
  const deadline = Date.now() + 60_000;
  do {
    const candidate = await request(base + '/deployments/' + deployment.id);
    const metadata = candidate.deployment_trigger?.metadata;
    if (candidate.id !== deployment.id || candidate.environment !== 'preview' ||
        metadata?.branch !== branch || metadata?.commit_hash !== sha) throw new Error('Unexpected Pages rehearsal deployment');
    if (!sameSnapshot(previous, await readPages(request))) throw new Error('Pages production changed during rehearsal');
    const status = candidate.latest_stage?.status;
    if (status === 'success') return { previewDeployment: deployment.id, canonicalDeployment: previous.deploymentId };
    if (!['idle', 'active', 'queued'].includes(status)) throw new Error('Pages preview deployment failed');
    await new Promise(resolve => setTimeout(resolve, 1000));
  } while (Date.now() < deadline);
  throw new Error('Pages preview deployment did not finish within the polling limit');
}

export async function deployPages({ request, previous, sha, directory, assertCurrent, upload = uploadAssets }) {
  if (!validCommit(sha) || !directory || typeof assertCurrent !== 'function') throw new Error('Invalid Pages release inputs');
  if (!sameSnapshot(previous, await readPages(request))) throw new Error('Pages production state drifted');
  await assertCurrent();
  const body = await makeDeploymentBody({ request, directory, sha, branch: 'main', upload });
  if (!sameSnapshot(previous, await readPages(request))) throw new Error('Pages production state drifted');
  await assertCurrent();
  const deployment = await request(`${base}/deployments`, { method: 'POST', body });
  if (!validId(deployment?.id)) throw new Error('Pages deployment creation returned invalid ID');
  for (let i = 0; i < 12; i++) {
    const { status, ...current } = await readState(request);
    if (current.deploymentId === deployment.id && current.sourceCommit === sha) {
      if (status === 'success') return current;
      if (!['idle', 'active', 'queued'].includes(status)) throw new Error('Pages deployment failed');
    } else if (status !== 'success' || !sameSnapshot(previous, current)) {
      throw new Error('Unexpected Pages production deployment after creation');
    }
    if (i < 11) await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error('Pages deployment did not become active within the polling limit');
}
