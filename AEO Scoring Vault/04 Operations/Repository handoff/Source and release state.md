---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#source-and-release-state"
  - "https://github.com/okmodo/aeo-scoring/actions/runs/46567435447/job/142370425664"
  - "https://api.github.com/repos/okmodo/aeo-scoring/deployments/8185182687/statuses/23565785715"
---


# Source and release state — Repository handoff

[[04 Operations/Repository handoff|Repository handoff]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#source-and-release-state)

GitHub's default branch `main` was at `9cf56bdbef4ef71a2a6872d692016a6e6dfba814` when checked on November 30, 2026 at 19:22 PST. PR #87 merged at 19:17 PST. Use `main` as the canonical source for frontend and backend changes. [[06 GitHub/GitHub Snapshot|GitHub snapshot]] · [[06 GitHub/Pull Requests/PR 87|PR #87]]

Production release run #4 succeeded for the merge commit. The verification job passed PR provenance and backend tests, and the deploy job built both artifacts. GitHub recorded success for the `aeo-production` environment. The release selection reported `worker: false` and `pages: false`, so the run skipped publication to both Cloudflare services. Verify the active versions and bindings with Cloudflare before an authorized release. [[06 GitHub/PR 87 Production Release|PR #87 production release]] · [[06 GitHub/GitHub Deployment Records|GitHub deployment records]]

The [recorded deployment manifest](../../../config/deployed-releases.json) preserves the earlier handoff snapshot, when GitHub `main` was at `f92ac892559777087df90e66cfeecdac29fc9fe9`. It records frontend source `216100b5d936c6818c62d639a8e45d8017c7d1b1` on Pages project `aeo-scoring-preview-20261105-kk7`, deployment `acf16e6e-32f0-4bf2-b404-d9f7ab348060`. The Pages label `main` is separate from the GitHub source ref. The manifest records backend source `ee5d6622e8f92efd3fbdab7d289562c7b1892b6b` on Worker `aeo-audit-public-20261105`, version `10801460-4421-4e2a-b704-e37cfd63e104`.

The reconciliation imported the reviewed release and cleanup source while preserving the unique history and historical receipts on each original lineage. The active checkout includes replay fixtures needed by current tests. For pre-cutover release history and source-bound receipts, use the [pinned release commit](https://github.com/okmodo/aeo-scoring/tree/ee5d6622e8f92efd3fbdab7d289562c7b1892b6b/evals/changes) and [cleanup PR #82](https://github.com/okmodo/aeo-scoring/pull/82).
