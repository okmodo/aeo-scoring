---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#c2-attributes"
---


# C2 attributes — Category templates v1

[[03 Implementation/Category templates v1|Category templates v1]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#c2-attributes)

Divide the 14 essential points equally among applicable essential attributes and the 6 supporting points equally among applicable supporting attributes. Full, half, and zero anchors are specified per attribute; partial credit is 0.5. A value must refer to the audited product and selected variant, with the specified units and measurement scope where required. An unambiguous product-wide value applies to the selected variant; do not assume a value from a different variant. Measurements such as size require their stated system, units, or reference context; ordinary categorical values do not need invented units. Do not infer a missing numeric value from an image or marketing language. A confirmed material contradiction belongs to C5: do not lower C2 solely because two otherwise complete values conflict. Assess C2 on the presence and completeness of the reported attribute information and its stated variant association, without choosing which conflicting value is true. A genuinely missing unit, missing variant association, or otherwise independently unusable value can still reduce C2 under its own anchor; document that separate deficiency rather than treating the contradiction itself as missing data. If inspection cannot establish what was actually reported or whether the required context is present, use `not_measured`. Record evidence and its location, including a documented absence check for zero.

A conditional attribute applies when its explicit condition is established by observable product content. If inspection confirms the trigger is absent, mark it `not_applicable` and redistribute its pool among the remaining applicable attributes. If inspection cannot establish whether the trigger exists, mark it `not_measured`, not excluded. Once triggered, an unanswered question is zero after a complete absence check, not `not_applicable`. If a pool has no applicable attributes, withhold the overall score until a versioned rule defines treatment; never transfer its points to another criterion. Inspection failure is `not_measured`, never zero.
