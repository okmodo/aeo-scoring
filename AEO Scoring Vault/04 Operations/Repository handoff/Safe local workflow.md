---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#safe-local-workflow"
---


# Safe local workflow — Repository handoff

[[04 Operations/Repository handoff|Repository handoff]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#safe-local-workflow)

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

Follow [AGENTS.md](../../../AGENTS.md) for the committed plan, evaluation, independent review and PR process. Local tests and PR evaluation run offline. The separate [production workflow](../Production%20releases%20from%20main.md) releases verified main commits and records live deployment IDs. The evaluation base must reflect the PR's actual target and its recorded history. Keep credentials in a private secret store or ignored local files; [.env.example](../../../.env.example) contains names only. Manual deploys, live model experiments, remote migrations and GitHub branch changes require operator authorization.

The queue progress and component publication tests use synthetic inputs and local SQLite. To trace a finding, start with [queue assessment and finalization](../../../backend/audit-queue-runtime.mjs), then follow [D1 result staging and publication](../../../backend/audit-check-results.mjs), the [audit status route](../../../backend/service.mjs), and [frontend polling](../../../src/audit.ts) into the [report adapter](../../../src/live-report/model.ts). The suite checks that component evidence survives and that polling continues while the final report is publishing.

Before an authorized rollback, record the current Worker version and Pages deployment, confirm the previous version is compatible with the current D1 schema and bindings, then use the platform rollback for the affected service only. Read back its active version after rollback. Worker and Pages rollbacks do not revert D1, R2, Queue, or migrations.
