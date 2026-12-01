---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/revised-s1-s2.md#evidence-and-implementation-limits"
---


# Evidence and implementation limits — Revised S1 and S2 — rubric 2.0.0

[[03 Implementation/Revised S1 and S2 — rubric 2.0.0|Revised S1 and S2 — rubric 2.0.0]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/revised-s1-s2.md#evidence-and-implementation-limits)

Every confirmed deduction and exclusion retains source evidence. Configuration exclusions cannot override contradictory controls or variant evidence. Merchant pages keep Offer applicable, including out-of-stock items. Missing external identifiers without established assignment remain unmeasured; a supplied invalid identifier remains a failure. SKU alone is partial. Variant-family modeling is independent of whether every child has an Offer; those connections belong in S2.offer.

Initial source inspection does not claim browser rendering or computed visibility. Opaque state containers do not by themselves prove what product information they contain. Deferred delivery, informational images and no-identifier statements use explicit supported source markers; unsupported wording remains unmeasured. Referenced support may be inline or linked. The existing policy retriever does not preserve an HTTP failure status, so its generic failed fetch cannot establish a broken link; it remains unknown. Confirmed 404/410 or explicit login evidence can establish inaccessibility when present. Unknown structured vocabularies, unresolved graph references, AggregateOffer and unsupported price specifications remain unmeasured rather than being assumed invalid. Processing retains existing extraction size/count limits; no live CPU measurement is claimed.

The frontend still imports rubric v1 for its full-credit explanatory copy. It can render the unchanged report shape and check IDs, but its owner must add version-aware explanatory copy before a coordinated rubric v2 UI rollout. This PR does not change presentation files, shared types or dependencies. Existing S2 identifiers reuse their IDs with changed meaning, so explanatory copy must follow report.rubricVersion rather than assuming v1.

No Cloudflare service or configuration changes, deployment, model call or merge are included. The existing 60% allowance limits, 1,000 ms CPU cap, account admission, selected model and password protection remain unchanged. Robots policy remains a nonblocking signal.
