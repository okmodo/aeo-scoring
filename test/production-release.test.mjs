import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import policy from '../config/production-release.json' with { type: 'json' };
import { verifyMergedMain } from '../scripts/production/github.mjs';
import { deploymentNeeded } from '../scripts/production/selection.mjs';

const sha = 'a'.repeat(40);
const head = 'b'.repeat(40);
const prior = 'c'.repeat(40);
const event = { sha, baseSha: prior, branch: 'refs/heads/main', repository: policy.repository, event: 'push' };
const match = { number: 83, head: { sha: head, ref: 'codex/release', repo: { id: 13 } }, base: { ref: 'main', sha: prior, repo: { full_name: policy.repository } } };
const pr = { ...match, merge_commit_sha: sha, merged_at: '2026-11-30T22:00:00Z' };
const run = { id: 71, run_attempt: 1, head_branch: match.head.ref, head_repository: { id: 13 }, status: 'completed', conclusion: 'success', event: 'pull_request', head_sha: head, pull_requests: [match] };
const proof = { name: 'Evaluate PR #83 into main at ' + prior, conclusion: 'success' };
const job = { name: 'PR evaluation', conclusion: 'success', steps: [proof] };
function github({ branchHead = sha, pulls = [pr], runs = [run], jobs = [job] } = {}) {
  return async path => {
    if (path === 'git/ref/heads/main') return { ref: 'refs/heads/main', object: { sha: branchHead } };
    if (path === 'commits/' + sha + '/pulls') return pulls;
    if (path === 'actions/workflows/pr-evaluation.yml/runs') return { workflow_runs: runs };
    if (path === 'actions/runs/71/attempts/1/jobs') return { jobs };
    throw Error('Unexpected API endpoint');
  };
}
test('requires an exact merged main PR with successful named PR workflow', async () => {
  assert.deepEqual(await verifyMergedMain(github(), event), { eligible: true, pullRequest: 83 });
  await assert.rejects(verifyMergedMain(github({ pulls: [] }), event), /merged pull request/);
  await assert.rejects(verifyMergedMain(github({ runs: [{...run, conclusion:'failure'},run] }), event), /No successful/);
  await assert.rejects(verifyMergedMain(github({ runs: [{...run, status:'in_progress'},run] }), event), /No successful/);
  await assert.rejects(verifyMergedMain(github({ runs: [{...run, pull_requests:[{...match, number:84}]}] }), event), /No successful/);
});
test('the successful job proves the exact PR and base even after GitHub drops its PR links', async () => {
  const unlinked = {...run, pull_requests: []};
  assert.deepEqual(await verifyMergedMain(github({runs:[unlinked]}), event), {eligible:true, pullRequest:83});
  for (const name of [
    'Evaluate PR #84 into main at ' + prior,
    'Evaluate PR #83 into codex/release at ' + prior,
    'Evaluate PR #83 into main at ' + head,
  ]) {
    await assert.rejects(verifyMergedMain(github({runs:[unlinked], jobs:[{...job,steps:[{...proof,name}]}]}), event), /did not prove/);
  }
  await assert.rejects(verifyMergedMain(github({runs:[{...unlinked,head_repository:{id:99}}]}), event), /No successful/);
  await assert.rejects(verifyMergedMain(github({pulls:[{...pr,base:{...pr.base,sha:head}}]}), event), /not attributable/);
});
test('stale runs skip and untrusted events fail before consulting an API', async () => {
  assert.deepEqual(await verifyMergedMain(github({ branchHead: prior }), event), { eligible: false, reason: 'superseded' });
  const never = () => assert.fail('No GitHub call expected');
  for (const overrides of [{ branch:'refs/heads/codex/feature' }, {event:'pull_request'}, {repository:'other/repo'}]) {
    await assert.rejects(verifyMergedMain(never, {...event,...overrides}), /require a push to main/);
  }
});
function needs(target, files, overrides = {}) {
  return deploymentNeeded({ target, sourceCommit: prior, candidate: sha, isAncestor: () => true,
    changedFiles: () => files, ...overrides });
}
test('initial cutover reattests both services and ordinary releases use each live source', () => {
  assert.equal(needs('worker', [], {sourceCommit:policy.bootstrap.worker,isAncestor:()=>false}), true);
  assert.equal(needs('pages', [], {sourceCommit:policy.bootstrap.pages,isAncestor:()=>false}), true);
  assert.equal(needs('worker', ['src/App.tsx']), false);
  assert.equal(needs('pages', ['src/App.tsx']), true);
  assert.equal(needs('worker', ['backend/service.mjs']), true);
  assert.equal(needs('worker', ['scripts/granite-binary-harness.mjs']), true);
  assert.equal(needs('pages', ['scripts/granite-binary-harness.mjs']), false);
  assert.equal(needs('pages', ['backend/service.mjs']), false);
  assert.equal(needs('pages', ['contracts/report-contract.mjs']), true);
  assert.equal(needs('worker', ['contracts/report-contract.mjs']), true);
  assert.equal(needs('worker', ['backend/service.test.mjs','README.md','config/deployed-releases.json']), false);
  assert.equal(needs('worker', ['backend/service.mjs'], {sourceCommit:sha}), false);
});
test('blocks unknown live history, migration and configuration drift', () => {
  assert.throws(() => needs('worker', ['backend/schema.sql']), /reviewed migration/);
  assert.throws(() => needs('worker', ['backend/migrations/0016.sql']), /reviewed migration/);
  assert.throws(() => needs('worker', ['backend/public-deploy/cloudflare.config.ts']), /configuration rollout/);
  assert.throws(() => needs('pages', [], {isAncestor:()=>false}), /not an ancestor/);
  assert.throws(() => needs('worker', [], {sourceCommit:null}), /Invalid production/);
});
test('deployment credentials are separated from PR evaluation and only follow verified main', () => {
  const workflow = readFileSync(new URL('../.github/workflows/production-release.yml', import.meta.url),'utf8');
  const pr = readFileSync(new URL('../.github/workflows/pr-evaluation.yml', import.meta.url),'utf8');
  assert.match(workflow, /^on:\n  push:\n    branches: \[main\]/m);
  assert.match(workflow, /needs: verify\n    if: needs\.verify\.outputs\.eligible == 'true'\n[^\n]+\n[^\n]+\n    environment: aeo-production/);
  assert.match(workflow, /\nconcurrency:\n  group: aeo-production-main\n  cancel-in-progress: false\n\njobs:/);
  assert.match(pr, /Evaluate PR #[^\n]+into[^\n]+base\.ref[^\n]+at[^\n]+base\.sha/);
  assert.equal((workflow.match(/PRODUCTION_BASE_SHA:/g) ?? []).length, 2);
  assert.doesNotMatch(pr, /AEO_.*DEPLOY_TOKEN|production-release\.mjs/);
  for (const [, sha] of workflow.matchAll(/uses: [\w/-]+@([a-f0-9]+)/g)) assert.equal(sha.length, 40);
});

test('resumes a partial release from the two live commits without repeating the Worker deployment', async () => {
  const { releaseServices } = await import('../scripts/production/release.mjs');
  let worker = prior;
  let pages = prior;
  let interrupted = true;
  const calls = [];
  const options = {
    sha, assertCurrent: async () => {}, decide: (_target, source) => source !== sha,
    workerRead: async () => ({ sourceCommit:worker }), pagesRead: async () => ({ sourceCommit:pages }),
    workerRelease: async () => { calls.push('worker'); worker = sha; return {sourceCommit:sha}; },
    pagesRelease: async () => {
      calls.push('pages');
      if (interrupted) throw Error('simulated publication error');
      pages = sha;
      return {sourceCommit:sha};
    },
    record: () => {}
  };
  await assert.rejects(releaseServices(options), /simulated publication error/);
  assert.equal(worker,sha);
  assert.equal(pages,prior);
  interrupted = false;
  await releaseServices(options);
  assert.deepEqual(calls, ['worker','pages','pages']);
  assert.equal(pages,sha);
});

test('manual rehearsal tests both credentials independently and redacts unexpected errors', async () => {
  const workflow = readFileSync(new URL('../.github/workflows/deployment-credential-rehearsal.yml', import.meta.url),'utf8');
  assert.match(workflow,/^on:\n  workflow_dispatch:\n/m);
  assert.match(workflow,/github\.ref == 'refs\/heads\/main'/);
  assert.match(workflow,/environment: aeo-production/);
  assert.match(workflow,/group: aeo-production-main/);
  const {runRehearsal} = await import('../scripts/production/rehearsal.mjs');
  const auth='Cloudflare GET /pages/projects/example failed (HTTP 401, codes 10000)';
  assert.deepEqual(await runRehearsal({
    worker:async()=>({uploadedVersion:'inactive'}),
    pages:async()=>{throw Error(auth);},
  }),{worker:{passed:true,uploadedVersion:'inactive'},pages:{passed:false,detail:auth}});
  assert.deepEqual(await runRehearsal({
    worker:async()=>{throw Error('raw secret unexpectedly in an error');},
    pages:async()=>({previewDeployment:'preview'}),
  }),{worker:{passed:false,detail:'Rehearsal failed before verification'},pages:{passed:true,previewDeployment:'preview'}});
});
