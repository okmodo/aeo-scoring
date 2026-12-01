---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/free-tier-parser-performance.md#design-implications"
---


# Design implications — Free-tier HTML extraction performance investigation

[[02 Research/Free-tier HTML extraction performance investigation|Free-tier HTML extraction performance investigation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/free-tier-parser-performance.md#design-implications)

Reducing JavaScript callback count is a better lead than changing scoring arithmetic. A possible redesign would use more selective native handlers for relevant product, identity, control, link, and structured-data evidence, while preserving nested text assembly, hidden and related-content handling, microdata scope, JSON-LD completeness, malformed input behavior, element locations, and all bounded-work rules. Before adopting it, compare the **entire** extraction and resulting report against frozen happy, ambiguous, malformed, truncated, policy, and large-input fixtures. An unsupported or incomplete input must remain explicitly incomplete rather than yield a confident absence. Fewer callbacks and local elapsed time alone are insufficient: measure the actual bundle's Cloudflare CPU on synthetic and real cases without weakening evidence.

If a single invocation still exceeds the budget, investigate a bounded, resumable design with independently scheduled stages and durable, access-controlled state. Verify the actual platform CPU accounting, free-tier quotas, request limits, storage, retention, retries, and continuation mechanism before selecting an architecture. Splitting only scoring from extraction does not solve extraction exceeding the limit. Splitting an HTML stream at arbitrary byte boundaries does not preserve parser state, nested scopes, or complete evidence; any extraction continuation must retain the required parsing context or use independently valid bounded units. Each stage needs deterministic input identity, idempotent retries, explicit failure and truncation states, and a final reconciliation that cannot convert missing work into absence. An asynchronous function within one invocation must not be assumed to reset its CPU budget. No staged design has been implemented or proven feasible under the Free limits.
