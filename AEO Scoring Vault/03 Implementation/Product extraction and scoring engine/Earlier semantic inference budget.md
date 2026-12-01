---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#earlier-semantic-inference-budget"
---


# Earlier semantic inference budget — Product extraction and scoring engine

[[03 Implementation/Product extraction and scoring engine|Product extraction and scoring engine]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#earlier-semantic-inference-budget)

`semantic_budget` is an additive table in the project's D1 schema. Apply that schema to the project's database only when an authorized release is performed. An atomic reservation caps this application's inference reservations at 8,000 neurons per UTC day. Each request reserves a conservative estimate using UTF-8 input bytes, output limits, pricing of 31,818 input / 68,182 output neurons per million tokens, and framing headroom. Failed, invalid and timed-out requests retain their reservations. There is no paid fallback, automatic model substitution or quota reset. Reservations from old days are pruned after two days.

The account was identified by the user as Workers Free. Cloudflare's account-wide allowance is 10,000 neurons per day; other applications can consume it, so this application's cap does not guarantee remaining account allowance. The provider's Free hard stop remains the final billing boundary. No paid plan, gateway credits or unrelated services are configured. A missing AI binding, unavailable budget table, exhausted allowance or model failure yields a partial report with an explicit limitation.

An inference invocation has a 20-second response deadline and one call maximum. The binding has no cancellation primitive, so a timed-out provider call can continue, retaining its budget reservation. Together with the eight-second retrieval deadline this leaves headroom inside the 30-second background-extension window. The existing audit lease remains 60 seconds. Cache keys distinguish semantic-enabled and deterministic-only audits and include the scoring/category versions.
