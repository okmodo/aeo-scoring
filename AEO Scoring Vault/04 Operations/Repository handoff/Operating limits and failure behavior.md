---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#operating-limits-and-failure-behavior"
---


# Operating limits and failure behavior — Repository handoff

[[04 Operations/Repository handoff|Repository handoff]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#operating-limits-and-failure-behavior)

The [included allowance policy](../Included-allowance%20operating%20policy.md) documents the accepted sampled and delayed account estimates, reservation ledger, and shared account limits. Collection failure, invalid scope or unavailable estimates fail closed; exhausted allocations deny admission. Timeouts and unknown provider usage retain holds, so an apparent timeout is not proof that work or billing stopped. The limits are not an invoice guarantee. Diagnose with private operational evidence, preserve the 1,000 ms invocation CPU limit and do not weaken admission to make an audit pass.
