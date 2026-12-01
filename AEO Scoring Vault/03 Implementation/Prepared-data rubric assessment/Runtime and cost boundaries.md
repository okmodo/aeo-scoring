---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md#runtime-and-cost-boundaries"
---


# Runtime and cost boundaries — Prepared-data rubric assessment

[[03 Implementation/Prepared-data rubric assessment|Prepared-data rubric assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md#runtime-and-cost-boundaries)

The existing account-wide 60% admission checks and conservative reservations remain required before work. The Worker CPU cap remains 1,000 ms. The model response wait remains 15 seconds, clipped by the invocation deadline; that wall-clock wait is distinct from CPU time.

Completed model checkpoints replay without a second model call or AI reservation. Started or uncertain calls remain held and are not automatically retried. A policy version separates the new assessment behavior from earlier cached failures. No live calls belong in CI.

The front end, public contracts, unrelated Cloudflare services, model selection, paid integrations and dependencies are outside this change. Offline regression and independent review precede a PR; production activation requires separate merge/deployment authorization.
