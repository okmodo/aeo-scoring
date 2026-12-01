import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { createGitHubRequest, currentMain, releaseEvent, verifyMergedMain } from './github.mjs';
import { deploymentNeeded } from './selection.mjs';
import { readWorker, deployWorker } from './worker.mjs';
import { readPages, deployPages } from './pages.mjs';

export function cloudflareRequest(accountId, token) {
  if (!/^[0-9a-f]{32}$/.test(accountId ?? '') || !token) throw new Error('Cloudflare release credentials are missing');
  return async (path, { method = 'GET', body, query = {} } = {}) => {
    const url = new URL('https://api.cloudflare.com/client/v4/accounts/' + accountId + '/' + path.replace(/^\//, ''));
    for (const [name, value] of Object.entries(query)) url.searchParams.set(name, value);
    const headers = { Authorization: 'Bearer ' + token };
    if (body !== undefined && !(body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(body);
    }
    const response = await fetch(url, { method, headers, body, redirect: 'error', signal: AbortSignal.timeout(45000) });
    const payload = await response.json();
    if (!response.ok || payload?.success !== true) {
      const codes = Array.isArray(payload?.errors) ? payload.errors.map(item => item.code).filter(Number.isInteger) : [];
      throw new Error('Cloudflare ' + method + ' ' + path + ' failed (HTTP ' + response.status + ', codes ' + codes.join(',') + ')');
    }
    return payload.result;
  };
}

export async function releaseServices({
  sha, workerApi, pagesApi, assertCurrent, decide, bundleDirectory, directory,
  workerRead = readWorker, pagesRead = readPages, workerRelease = deployWorker, pagesRelease = deployPages,
  record = value => console.log(JSON.stringify(value))
}) {
  const [worker, pages] = await Promise.all([workerRead(workerApi), pagesRead(pagesApi)]);
  const deploy = { worker: decide('worker', worker.sourceCommit), pages: decide('pages', pages.sourceCommit) };
  record({ sha, deploy });
  await assertCurrent();
  if (deploy.worker) record({ worker: await workerRelease({ request: workerApi, previous: worker, sha, bundleDirectory, assertCurrent }) });
  if (deploy.pages) record({ pages: await pagesRelease({ request: pagesApi, previous: pages, sha, directory, assertCurrent }) });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [bundleDirectory, directory] = process.argv.slice(2);
  const event = releaseEvent(process.env);
  const sha = event.sha;
  const github = createGitHubRequest(process.env.GH_TOKEN);
  if (!(await verifyMergedMain(github, event)).eligible) {
    console.log('Skipped superseded main commit');
  } else {
    const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
    if (git('rev-parse', 'HEAD') !== sha || !bundleDirectory || !directory) {
      throw new Error('Release checkout or build inputs do not match the verified main commit');
    }
    const account = process.env.AEO_CLOUDFLARE_ACCOUNT_ID;
    const workerApi = cloudflareRequest(account, process.env.AEO_WORKERS_DEPLOY_TOKEN);
    const pagesApi = cloudflareRequest(account, process.env.AEO_PAGES_DEPLOY_TOKEN);
    const assertCurrent = async () => {
      if (await currentMain(github) !== sha) throw new Error('A newer main commit superseded this release');
    };
    const decide = (target, sourceCommit) => deploymentNeeded({
      target, sourceCommit, candidate: sha,
      isAncestor(from, to) {
        try { git('merge-base', '--is-ancestor', from, to); return true; }
        catch (error) { if (error.status === 1) return false; throw error; }
      },
      changedFiles(from, to) {
        return execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', from, to, '--'], { encoding: 'utf8' })
          .split('\0').filter(Boolean);
      }
    });
    await releaseServices({ sha, workerApi, pagesApi, bundleDirectory, directory, assertCurrent, decide });
  }
}
