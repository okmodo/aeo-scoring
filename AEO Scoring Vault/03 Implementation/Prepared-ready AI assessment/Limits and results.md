---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#limits-and-results"
---


# Limits and results — Prepared-ready AI assessment

[[03 Implementation/Prepared-ready AI assessment|Prepared-ready AI assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#limits-and-results)

All existing account-wide 60% operating ceilings and the 1,000 ms CPU cap remain unchanged. Every internal invocation reserves Workers/D1 costs, every R2 operation uses the R2 guard, and every real model call uses the existing neuron admission and provider-usage settlement. Replay does not reserve or charge another model call. The existing accepted analytics sampling/reporting limitation remains.

`planPreparedAssessment` reports verified input bytes, source/batch counts, conditional call ceilings and conservative neuron bounds. The active rubric model request has a single 30-second response timeout with no separate application execution deadline clipping it. Requests remain bounded to 60 KiB with at most 4,000 output tokens; a job cannot exceed 128 model steps. Bounds are explicit, with no silent truncation. The 512-section guard remains for legacy inputs but is not a prepared-readiness gate. The current model and conservative byte-based neuron reservations are unchanged: sufficiently large artifacts may exhaust the 6,000-neuron daily operating allowance before completing. The planner is an upper-bound disclosure, not a guarantee that a whole audit fits the remaining allowance.

Profile, replayable findings and the deterministic report are retained through existing private storage. Structure remains /40 and Content /60. An assessment can finish its execution yet produce an incomplete report when supported evidence cannot resolve all checks; no final numerical score is invented. Preparation, integrity, model, budget, validation and persistence errors remain distinguishable through private codes. The public report status contract is unchanged.
