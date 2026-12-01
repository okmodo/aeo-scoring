---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#c4-decision-support-and-scoring-homes"
---


# C4 decision support and scoring homes — Category templates v1

[[03 Implementation/Category templates v1|Category templates v1]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#c4-decision-support-and-scoring-homes)

Each question belongs only to its specified C4 subcheck. Within each subcheck divide its points equally among its applicable fixed questions; apply the question's full, half, or zero anchor. The same conditional and incomplete-inspection rules apply; if all questions in a subcheck are excluded, redistribute its weight among the remaining applicable C4 subchecks and disclose the denominator. If all C4 subchecks are excluded, withhold the overall score under the contract.

C2 scores the presence and completeness of an attribute value; C4 scores the distinct explanatory guidance requested by its question. `attributeRefs` show context, not extra scoring homes. For example, a numerical pack capacity satisfies the C2 capacity question, but alone does not answer how to choose capacity for a carrying need. A size value alone does not answer size-selection guidance. A single passage may contain both a value and distinct guidance, but a missing or inadequate value must not be deducted again as if it were missing guidance: judge the C4 answer on its own guidance anchor. C1 scores identity, explanation, and included configuration, not these C2 or C4 questions. No FAQ section, fixed FAQ count, competitor comparison, or irrelevant limitation is required.

Identifier handling is specified for compatibility with the broader rubric: GTIN and MPN are considered when assigned, and SKU-only evidence earns the configured 0.5 fraction where that rubric check applies. Do not assume an identifier was assigned or require an unassigned GTIN or MPN; inability to establish assignment is unmeasured. Identifier scoring is not an extra C2 category attribute.
