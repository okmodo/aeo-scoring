---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/user-started-audits-only.md#usage-boundaries"
---


# Usage boundaries — User-started audits only

[[05 Decisions/User-started audits only|User-started audits only]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/user-started-audits-only.md#usage-boundaries)

Maintenance reserves usage before touching job data or invoking its watchdog. Cleanup has a separate conservative reservation for up to 10 snapshot rows, 100 pipeline rows, 100 work rows, 100 checkpoints and 25 jobs, plus ledger overhead: 500 D1 writes. This reservation is an allowance booking, not a higher usage ceiling. The 60% operating limits and 1,000 ms CPU cap remain unchanged, as do the 30-second model timeout and all per-call AI admission checks.

If admission fails, the guarded work is skipped. Physical expiration cleanup can therefore occur after the retention deadline; stored data is unavailable for assessment after expiration, and the existing R2 lifecycle remains a separate deletion safeguard.
