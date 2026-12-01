---
status: current
owner: release operators
branch: main
---

# Production releases from main

The production workflow runs after a push to `main`. It verifies that the exact commit came from a merged PR with a successful PR evaluation for that PR's exact head and pre-merge base, then reruns checks on the actual merge commit. The release reads the PR number, target and base from the successful job's check step so GitHub's optional workflow-run PR links are not required. Keep GitHub's required `PR evaluation` protection on `main`. The reviewer approves the change in the PR. Production releases do not ask for a second approval.

The first successful release establishes main-based provenance for the existing Worker and Pages service. Later releases compare each service's live source commit to the main commit under test. Frontend changes release Pages, backend changes release the Worker, and shared contract changes may release both. Documentation-only changes usually leave the services on their existing builds. If rapid merges supersede a release, the newest verified run compares against both live source commits so earlier changes are still included.

## Configuration

Use GitHub environment `aeo-production`, restricted to branch `main`, with no required deployment reviewers.

| Environment setting | Purpose |
| --- | --- |
| Variable `AEO_CLOUDFLARE_ACCOUNT_ID` | Account containing the two existing production resources |
| Secret `AEO_WORKERS_DEPLOY_TOKEN` | Individual Workers Editor for `aeo-audit-public-20261105` where available |
| Secret `AEO_PAGES_DEPLOY_TOKEN` | Cloudflare Pages Edit for the project account |

PRs and verification jobs do not receive the deployment tokens. Build steps have no Cloudflare credentials. Both tokens are considered deployment credentials and are stored only in the restricted environment. Existing Worker runtime secrets are inherited from the verified active version. Cloudflare Pages editing is account-scoped, so the code restricts writes to the existing named site. The Worker build uses a placeholder ID to compile modules and never provisions that database.

The deployment stage checks that the commit is still the head of main before publication. The Worker adapter uploads inactive modules, compares the candidate runtime limits and binding definitions with the prior version, then verifies activation at 100%. The Pages adapter uploads a content-addressed static build to the existing site and verifies the canonical deployment and commit. Release logs identify the commit and resource IDs. The two services activate independently, with the Worker first when both change.

## Failure and recovery

- Missing credentials or unexpected deployment scope stops the release. Add or renew credentials in the restricted environment, then rerun the failed workflow for the current main commit.
- If the Worker succeeds and Pages fails, a rerun reads both active commits and skips the Worker at the same source. If a newer PR merged, use the current main workflow. Check both live versions before deciding whether a rollback is needed.
- A Worker schema, migration or deployment config change triggers a release stop. Coordinate migration and configuration changes with the operator, verify the resulting live state, and release the reviewed main commit through a separate authorized procedure. The automated workflow makes no migration, configuration, Queue consumer, or scheduling writes.
- Rollback is an operator action. Use the recorded prior version or deployment and check compatibility with the current D1 schema before rollback. A rollback does not restore database rows, objects or messages.

No paid model calls are made by the workflow. The Worker release preserves the 1,000 ms CPU cap and existing admission safeguards. Use the [repository handoff](repository-handoff.md) for current storage, runtime limits and archived release provenance.

[GitHub Actions triggers](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) · [Cloudflare Workers deployment permissions](https://developers.cloudflare.com/workers/authorization/workers/) · [Cloudflare Pages CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)

## Rehearse the deployment credentials

Run **Deployment credential rehearsal** manually from the Actions tab on `main`. The workflow uses the same two environment secrets, builds and upload paths as the production release. It uploads a Worker version without activating it and publishes a Pages preview on a unique `credential-check-*` branch. Each service has its own result in the run summary. The workflow reads back the active Worker version and canonical Pages deployment to verify neither moved. The test artifacts remain in Cloudflare history, and no audit or AI work is started.

When first introducing this workflow, put `[skip ci]` in the generated **merge commit message only** after the PR evaluation passes. This prevents the push-triggered production release for that introducing commit while leaving the new manual rehearsal available. Do not put it in the PR head commit.
