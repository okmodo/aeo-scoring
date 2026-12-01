---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md#queued-audits"
---


# Queued audits — Granite binary benchmark

[[02 Research/Granite binary benchmark|Granite binary benchmark]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md#queued-audits)

Set `AUDIT_GRANITE_KEYED=enabled` only for an audit Worker environment that already has the queue enabled, Granite configured, and the existing assessment release bindings. Apply migration 0014 to its audit D1 before enabling the route. The keyed policy has a separate cache and checkpoint namespace. The existing non-keyed paths remain available.

The assess delivery reads the verified prepared capture and builds scoped evidence from its primary product region. It sends a single keyed request through the existing Granite guard. The response gets a stable D1 attempt ID bound to the audit and prepared input. Redelivery can finish a received response or reuse a completed checkpoint without submitting another inference. It cannot replace an unresolved attempt with a fresh inference. The hourly cleanup prunes expired response records when the keyed path is enabled.

The public endpoint continues to serve the existing rubric report. The keyed route evaluates 13 selected semantic checks and the scorer retains its deterministic observations and evidence rules for the full rubric. The compact input does not establish exhaustive absence, an unknown size selection, or stock for that selection. Those checks remain unmeasured unless their evidence requirements are satisfied. The apparel attributes require both composition and fit with a dimension, and the current price requires amount and currency from the same scoped observation. The report keeps verified findings and omits a final score while applicable checks remain unresolved. Raw responses stay in D1 and are not served by the report API.
