import { appendFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { isCommit } from './github.mjs';
import { cloudflareRequest } from './release.mjs';
import { rehearsePages } from './pages.mjs';
import { rehearseWorker } from './worker.mjs';

const safeErrors = new Set([
  'Cloudflare release credentials are missing', 'Unexpected Pages project, production branch, or domain',
  'Invalid Pages canonical deployment', 'Invalid Pages production deployment details',
  'Pages production deployment is missing or not successful', 'Pages production state drifted', 'Pages asset upload failed',
  'Invalid Pages upload token', 'Invalid Pages asset manifest', 'Invalid Pages rehearsal deployment ID',
  'Unexpected Pages rehearsal deployment', 'Pages production changed during rehearsal', 'Pages preview deployment failed',
  'Pages preview deployment did not finish within the polling limit', 'Worker must have one active version at 100%',
  'Worker version or CPU limit is invalid', 'Required Worker bindings missing', 'Required Worker resources missing',
  'Worker state changed before upload', 'Uploaded Worker version differs from active configuration',
  'Worker state changed before activation', 'Invalid uploaded Worker version', 'Worker state unavailable',
  'Worker deployment inventory unavailable', 'Unexpected Worker bundle asset', 'Unexpected Worker bundle entry'
]);

export async function runRehearsal({ worker, pages }) {
  const entries = await Promise.all(Object.entries({ worker, pages }).map(async ([service, run]) => {
    try {
      return [service, { passed: true, ...await run() }];
    } catch (error) {
      // Only report known adapter errors. Request bodies and headers stay out of logs.
      const message = error?.message ?? '';
      const cloudflare = /^Cloudflare (?:GET|POST) [\w/-]+ failed \(HTTP \d{3}, codes [\d,]*\)$/.test(message);
      const detail = cloudflare || safeErrors.has(message) ? message : 'Rehearsal failed before verification';
      return [service, { passed: false, detail }];
    }
  }));
  return Object.fromEntries(entries);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const env = process.env;
  const sha = env.GITHUB_SHA;
  const run = env.GITHUB_RUN_ID;
  const attempt = env.GITHUB_RUN_ATTEMPT;
  if (env.GITHUB_EVENT_NAME !== 'workflow_dispatch' || env.GITHUB_REF !== 'refs/heads/main' ||
      env.GITHUB_REPOSITORY !== 'okmodo/aeo-scoring' || !isCommit(sha) || !/^\d+$/.test(run ?? '') ||
      !/^\d+$/.test(attempt ?? '') || execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8'}).trim() !== sha) {
    throw new Error('This rehearsal requires a manual main workflow');
  }
  const [bundleDirectory, directory] = process.argv.slice(2);
  const result = await runRehearsal({
    worker: () => rehearseWorker({
      request: cloudflareRequest(env.AEO_CLOUDFLARE_ACCOUNT_ID, env.AEO_WORKERS_DEPLOY_TOKEN), sha, bundleDirectory,
    }),
    pages: () => rehearsePages({
      request: cloudflareRequest(env.AEO_CLOUDFLARE_ACCOUNT_ID, env.AEO_PAGES_DEPLOY_TOKEN), sha, directory,
      branch: 'credential-check-' + run + '-' + attempt,
    }),
  });
  console.log(JSON.stringify(result));
  appendFileSync(env.GITHUB_STEP_SUMMARY, '## Deployment credential rehearsal\n\n' +
    Object.entries(result).map(([service, value]) => '- **' + service + '** ' + (
      value.passed ? 'passed (' + (value.uploadedVersion ?? value.previewDeployment) + ')' : 'failed (' + value.detail + ')'
    )).join('\n') + '\n');
  process.exitCode = Object.values(result).every(item => item.passed) ? 0 : 1;
}
