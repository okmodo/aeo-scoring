---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector.md#persistent-reconciliation"
---


# Persistent reconciliation — Usage collection and reconciliation

[[04 Operations/Usage collection and reconciliation|Usage collection and reconciliation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector.md#persistent-reconciliation)

`runUsageCollection` calls `begin()` before acquisition. This increments a generation and invalidates prior admission immediately, including when credentials, transport or parsing fail. `finish()` serializes updates with a generation/pending compare-and-set; an older or competing completion cannot overwrite a later attempt.

The production transition evaluator checks normalized complete observations for account/subscription identity, period and UTC-day scope, watermarks, stale/replayed/out-of-order input, counter decreases and cycle/day transitions. Storage retains its conservative high-water mark; local reservations are not refunded. Partial observations are retained separately as untrusted diagnostic highs and cannot establish complete totals, lower counters or fresh eligibility. Complete normalized test observations are still untrusted; no receipt flag, public callback or direct evidence object grants authority.

The guard reads only persisted, active, current evidence for the pinned account and subscription and rechecks the generation atomically at reservation. This adapter has no path to activate that evidence. Future trusted-provider integration must be independently reviewed, discard/migrate untrusted diagnostic baselines, and establish authoritative coverage and cost bounds. Synthetic helpers only seed isolated test databases; they do not replace production reconciliation algorithms.
