---
status: current
owner: project maintainers
last_verified: 2026-11-30
---

# Repository handoff

This is an operational starting point, recorded November 30, 2026. [Deployment metadata](../config/deployed-releases.json) records the known source commits and resource identities; verify the actual deployment and bindings before any release. A Git branch name, Pages branch label, and deployed source are separate facts.

## Source and release state

GitHub's default `main` was `f92ac89` at handoff. The deployed frontend is source commit `216100b5d936c6818c62d639a8e45d8017c7d1b1` on Pages project `aeo-scoring-preview-20261105-kk7`. Its Pages label is `main`, but that label does not establish that GitHub `main` supplied the deployed source. The deployed backend is source commit `ee5d6622e8f92efd3fbdab7d289562c7b1892b6b`, Worker `aeo-audit-public-20261105`, version `10801460-4421-4e2a-b704-e37cfd63e104`.

Use `main` as the canonical source for frontend and backend changes. This reconciliation imports the reviewed release and cleanup source while preserving the unique history and historical receipts on each original lineage. The active checkout includes replay fixtures needed by current tests. The complete pre-cutover release history and source-bound receipts are available at the [pinned release commit](https://github.com/okmodo/aeo-scoring/tree/ee5d6622e8f92efd3fbdab7d289562c7b1892b6b/evals/changes) and in [cleanup PR #82](https://github.com/okmodo/aeo-scoring/pull/82). Do not re-run historical receipts as if they describe the current tree. The manifest records the exact running commits even when they differ from current source.

## Architecture and ownership

`src/` is the React/TypeScript UI and its report adapter; `backend/` contains the Worker, retrieval, scoring, queue and storage logic; `config/` contains versioned policy and rubric inputs. `contracts/v1/` owns the service wire contract and fixtures; the backend owns routes and response shape, and the frontend owns presentation and adaptation. Coordinate contract changes across both sides and preserve compatibility with retained reports. See [contract details](../contracts/v1/README.md) and [shared report contract](shared-report-contract.md). The vault describes product intent; implementation and contract files are canonical for current behavior.

The public Worker uses D1, Workers AI, a self-service binding and private secrets, with browser, Queue, R2 and Granite-related paths used by configured releases. The checked-in [public deployment config](../backend/public-deploy/cloudflare.config.ts) is not a complete inventory of inherited live bindings. Before any authorized deployment, read back the current Worker version and **all** bindings and settings, compare them to the intended release, and preserve required inherited bindings and configuration, including Queue producer/consumer and mode, R2, Granite and its credentials, D1, AI, browser, secrets, service bindings, triggers and CPU limits. Do not assume an omitted binding will be inherited safely. Stop on unexplained differences; do not print or commit secret values. See [queue operations](audit-queue.md), [allowance policy](included-allowance-policy.md), and [model setup](terra-byok-model.md).

Migration [0015](../backend/migrations/0015-audit-check-results.sql) adds audit check results. Inspect the target database's migration history and the reviewed release requirements before any separately authorized database operation; never blindly replay migrations or assume a checkout proves remote state.

## Safe local workflow

```sh
git status --short
git log -1 --oneline
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm test
npm run test:exit
npm run build
npm run test:queue-progress
npm run test:component-publication
npm run test:backend
```

Follow [AGENTS.md](../AGENTS.md) for the committed plan, evaluation, independent review and PR process. Local tests and PR evaluation run offline. The separate [production workflow](production-release.md) releases verified main commits and records live deployment IDs. The evaluation base must reflect the PR's actual target and its recorded history. Keep credentials in a private secret store or ignored local files; [.env.example](../.env.example) contains names only. Manual deploys, live model experiments, remote migrations and GitHub branch changes require operator authorization.

The queue progress and component publication tests use synthetic inputs and local SQLite. To trace a finding, start with [queue assessment and finalization](../backend/audit-queue-runtime.mjs), then follow [D1 result staging and publication](../backend/audit-check-results.mjs), the [audit status route](../backend/service.mjs), and [frontend polling](../src/audit.ts) into the [report adapter](../src/live-report/model.ts). The suite checks that component evidence survives and that polling continues while the final report is publishing.

Before an authorized rollback, record the current Worker version and Pages deployment, confirm the previous version is compatible with the current D1 schema and bindings, then use the platform rollback for the affected service only. Read back its active version after rollback. Worker and Pages rollbacks do not revert D1, R2, Queue, or migrations.

## GitHub metadata

Suggested repository description is “Product-page answer engine optimization audits with evidence and actionable findings.” Use the current Pages site for the homepage while it remains the project entry point. Suggested topics are `aeo`, `technical-seo`, `cloudflare-workers`, and `product-audits`. Assign maintainers to the role-based ownership above before adding CODEOWNERS. License terms require an owner decision.

## Operating limits and failure behavior

The [included allowance policy](included-allowance-policy.md) documents the accepted sampled and delayed account estimates, reservation ledger, and shared account limits. Collection failure, invalid scope or unavailable estimates fail closed; exhausted allocations deny admission. Timeouts and unknown provider usage retain holds, so an apparent timeout is not proof that work or billing stopped. The limits are not an invoice guarantee. Diagnose with private operational evidence, preserve the 1,000 ms invocation CPU limit and do not weaken admission to make an audit pass.

## Archived and isolated probes

These paths are historical diagnostic code, not deployment targets for this handoff. Do not touch their services:

| Path | Historical source commit |
| --- | --- |
| `backend/open-rubric-exit.mjs` | `0d3137f0790c56e98ad5446f1ee2144d0b9d63bc` |
| `backend/stream-probe/` | `9b4f4c2cf1ac4aba36da99b4bf06891e6ae98b68` |
| `backend/rollout-probe/` | `b7b38c7853017678161c1916c255c43c686f778a` |
