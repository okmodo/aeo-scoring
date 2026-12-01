---
type: index
status: current
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/config/rubric.v3.mjs"
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/contracts/report-contract.mjs"
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/contracts/catalog.v3.json"
---

# AEO Scoring Rubric — 24 Checks

Rubric 3.0.0 presents **24 checks** across seven groups, with **40 Structure points and 60 Content points**. Rows can combine components from different scoring criteria. Verified exclusions preserve the original component scoring boundaries. The v3 rubric allocates the former website agent guide point to parseable on-page Product or ProductGroup JSON-LD. The `llms.txt` check retains one point.

- [[01 Specification/Rubric v3/AEO Rubric — Page readability|Page readability]] · 4 checks, 13 points
- [[01 Specification/Rubric v3/AEO Rubric — Product data for search and AI|Product data for search and AI]] · 5 checks, 19 points
- [[01 Specification/Rubric v3/AEO Rubric — Easy-to-find details|Easy-to-find details]] · 2 checks, 3 points
- [[01 Specification/Rubric v3/AEO Rubric — Page discovery|Page discovery]] · 3 checks, 5.0 points
- [[01 Specification/Rubric v3/AEO Rubric — Product explanation and choice|Product explanation and choice]] · 5 checks, 40 points
- [[01 Specification/Rubric v3/AEO Rubric — Buying terms|Buying terms]] · 3 checks, 10 points
- [[01 Specification/Rubric v3/AEO Rubric — Consistent facts and supported claims|Consistent facts and supported claims]] · 2 checks, 10 points

The rubric config and report contract govern grades, components, applicability and validation. The catalog governs displayed names and descriptions. The group notes include plain-language review guidance from the two local drafts. See [[01 Specification/AEO Incomplete Assessments and Earned Points|incomplete assessments]] and [[01 Specification/AEO Score Wording|score wording]].

Rubric 4.0.0 is available for local review. It keeps the 40/60 split, consolidates the structured data quality points, and puts the former variant point toward matching the data to the audited product. Its 10-point **Clarity and useful detail** group evaluates the primary product page. A missing detail can affect the score when the relevant page evidence is sufficiently complete. [Rubric v4](../../config/rubric.v4.mjs) · [Customer catalog](../../contracts/catalog.v4.json) · [Wire contract](../../contracts/v1/README.md#rubric-400)

[Rubric v3](../../config/rubric.v3.mjs) · [Report contract](../../contracts/report-contract.mjs) · [Catalog](../../contracts/catalog.v3.json) · [Scoring entry points](../../backend/scoring.mjs) · [Report contract tests](../../test/report-contract.test.mjs) · [Rubric regression tests](../../backend/revised-rubric.test.mjs)

[[Start Here]]
