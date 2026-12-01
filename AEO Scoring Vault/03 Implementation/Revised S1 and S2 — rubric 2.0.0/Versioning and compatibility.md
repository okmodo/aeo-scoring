---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/revised-s1-s2.md#versioning-and-compatibility"
---


# Versioning and compatibility — Revised S1 and S2 — rubric 2.0.0

[[03 Implementation/Revised S1 and S2 — rubric 2.0.0|Revised S1 and S2 — rubric 2.0.0]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/revised-s1-s2.md#versioning-and-compatibility)

The default `scoreAudit` produces rubric and engine 2.0.0. Service cache identities include both versions, for calibrated AI and uncalibrated fallback reports; no older cached score can satisfy the new key. Clients cannot request the internal legacy scorer. The API remains version 1 with the same report shape and forty checks. Source IDs S1.1–S1.5 map to `delivery`, `readability`, `scope`, `configuration`, `supporting-access`; S2.1–S2.5 map to `syntax`, `entity`, `offer`, `identifiers`, `variants`.

`scoreAuditV1` explicitly replays historical rubric 1 results. Existing v1 tests retain their assertions and recorded fixtures. Historical R13/R14 comparator tests use the existing exact `synthetic-cases.json` snapshots rather than regenerating their source objects with a newer extractor. Their source/request binding, mandatory facts and adversarial comparisons remain intact. Current v2 extraction, arithmetic, cache, report and unchanged-criterion isolation tests run separately in the normal feasibility suite.

The v2 complete example uses the existing independently reviewed semantic judgment fixture, plus explicit source statements of no external identifier assignment and no configuration-dependent values. Its content fit judgment remains 0.5, so Content 58.125 plus Structure 20 totals 78.125; this is a different fixture from the previously validated 80.0 report. Those original fixtures and runtime results have not been changed. The new example is independently reviewed before acceptance.
