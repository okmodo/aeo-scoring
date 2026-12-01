---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#classification-and-scope"
---


# Classification and scope — Category templates v1

[[03 Implementation/Category templates v1|Category templates v1]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#classification-and-scope)

Select a template only when shopper-visible product identity and description explicitly establish its scope and do not establish an exclusion. Record the quoted evidence and classification as high confidence. If the identity, intended category, or exclusion status cannot be established from accessible evidence, classification is insufficient: C2 is `not_measured`, and do not invent a category-specific C4 checklist. An excluded product also has no matching template here. A model's unsupported inference or a category label alone that conflicts with the product description is insufficient. Running shoes exclude protective and medical footwear; casual daypacks exclude safety equipment, medical products, technical climbing packs and child carriers; basic T-shirts exclude protective, medical, and specialized performance or safety garments.
