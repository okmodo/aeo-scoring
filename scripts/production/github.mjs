import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import policy from '../../config/production-release.json' with { type: 'json' };

export const isCommit = value => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);

export function createGitHubRequest(token, fetcher = globalThis.fetch) {
  if (!token) throw new Error('GitHub release authentication is missing');
  return async (path, query = {}) => {
    const url = new URL('https://api.github.com/repos/' + policy.repository + '/' + path);
    for (const [name, value] of Object.entries(query)) url.searchParams.set(name, value);
    const response = await fetcher(url, {
      headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
      redirect: 'error', signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error('GitHub release check failed (HTTP ' + response.status + ')');
    return response.json();
  };
}

export async function currentMain(request) {
  const ref = await request('git/ref/heads/' + policy.branch);
  if (ref.ref !== 'refs/heads/' + policy.branch || !isCommit(ref.object?.sha)) {
    throw new Error('Unable to verify current main');
  }
  return ref.object.sha;
}

export async function verifyMergedMain(request, {sha, branch, repository, event}) {
  if (branch !== 'refs/heads/' + policy.branch || repository !== policy.repository || event !== 'push' || !isCommit(sha)) {
    throw new Error('Production releases require a push to main in the application repository');
  }
  if (await currentMain(request) !== sha) return { eligible: false, reason: 'superseded' };

  const associated = await request('commits/' + sha + '/pulls', { per_page: '100' });
  const exact = Array.isArray(associated) ? associated.filter(pr =>
    pr.merge_commit_sha === sha && pr.merged_at && pr.base?.ref === policy.branch &&
    pr.base?.repo?.full_name === policy.repository && isCommit(pr.head?.sha) &&
    Number.isInteger(pr.number) && pr.number > 0
  ) : [];
  if (exact.length !== 1) throw new Error('The main commit is not attributable to one merged pull request');
  const pr = exact[0];
  const { workflow_runs: runs } = await request('actions/workflows/pr-evaluation.yml/runs', {
    event: 'pull_request', head_sha: pr.head.sha, per_page: '100'
  });
  // The workflow-runs endpoint returns newest runs first. A failed or
  // pending rerun of the same PR head blocks an older success.
  const latest = Array.isArray(runs) ? runs.find(run =>
    run.event === 'pull_request' && run.head_sha === pr.head.sha &&
    Array.isArray(run.pull_requests) && run.pull_requests.some(link =>
      link.number === pr.number && link.base?.ref === policy.branch && link.head?.sha === pr.head.sha)
  ) : null;
  if (latest?.status !== 'completed' || latest.conclusion !== 'success') {
    throw new Error('No successful PR evaluation for the merged main PR head');
  }
  return { eligible: true, pullRequest: pr.number };
}

export function releaseEvent(env) {
  return { sha: env.GITHUB_SHA, branch: env.GITHUB_REF, repository: env.GITHUB_REPOSITORY, event: env.GITHUB_EVENT_NAME };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await verifyMergedMain(createGitHubRequest(process.env.GH_TOKEN), releaseEvent(process.env));
  appendFileSync(process.env.GITHUB_OUTPUT, 'eligible=' + result.eligible + '\n');
  console.log(result.eligible ? 'Verified merged PR #' + result.pullRequest : 'Skipped superseded main commit');
}
