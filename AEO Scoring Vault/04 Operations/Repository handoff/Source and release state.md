---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#source-and-release-state"
---


# Source and release state — Repository handoff

[[04 Operations/Repository handoff|Repository handoff]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#source-and-release-state)

For current source and release evidence, start with the [[06 GitHub/GitHub Snapshot|GitHub snapshot]] and the [recorded deployment manifest](../../../config/deployed-releases.json). Treat the figures below as the original handoff record.

GitHub's default `main` was `f92ac89` at handoff. The deployed frontend is source commit `216100b5d936c6818c62d639a8e45d8017c7d1b1` on Pages project `aeo-scoring-preview-20261105-kk7`. Its Pages label is `main`, but that label does not establish that GitHub `main` supplied the deployed source. The deployed backend is source commit `ee5d6622e8f92efd3fbdab7d289562c7b1892b6b`, Worker `aeo-audit-public-20261105`, version `10801460-4421-4e2a-b704-e37cfd63e104`.

Use `main` as the canonical source for frontend and backend changes. This reconciliation imports the reviewed release and cleanup source while preserving the unique history and historical receipts on each original lineage. The active checkout includes replay fixtures needed by current tests. The complete pre-cutover release history and source-bound receipts are available at the [pinned release commit](https://github.com/okmodo/aeo-scoring/tree/ee5d6622e8f92efd3fbdab7d289562c7b1892b6b/evals/changes) and in [cleanup PR #82](https://github.com/okmodo/aeo-scoring/pull/82). Do not re-run historical receipts as if they describe the current tree. The manifest records the exact running commits even when they differ from current source.
