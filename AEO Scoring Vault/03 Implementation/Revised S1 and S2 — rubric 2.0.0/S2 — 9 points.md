---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/revised-s1-s2.md#s2--9-points"
---


# S2 — 9 points — Revised S1 and S2 — rubric 2.0.0

[[03 Implementation/Revised S1 and S2 — rubric 2.0.0|Revised S1 and S2 — rubric 2.0.0]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/revised-s1-s2.md#s2--9-points)

| Subcheck | Points | Full | Partial | Zero | Applicability |
|---|---:|---|---|---|---|
| S2.syntax | 2 | Relevant product markup parses and uses recognized types, properties and value formats. | Some markup is usable but established errors leave part uninterpretable. | Complete inspection establishes no relevant markup or only malformed or uninterpretable markup. | Always applicable to a supported product-page audit. |
| S2.entity | 2 | A Product entity unambiguously represents the audited product page. | An observed plausible Product has ambiguous page association. | Complete inspection establishes no Product or only entities demonstrably describing another product. | Always applicable to a supported product-page audit. |
| S2.offer | 2 | Offers connect to the appropriate Product or variant with internally coherent price, currency and availability fields. | Observed Offer information or association is usable but incomplete or ambiguous. | A merchant product has no associated structured Offer, a confirmed wrong connection, or unusable materially contradictory internal information. | Always applicable under current merchant categories; out-of-stock is not an exclusion. |
| S2.identifiers | 2 | Applicable external identifiers have valid formats and correct product or variant associations. | Useful but incomplete identifier evidence, including merchant SKU alone. | Supplied identifiers are demonstrably invalid or incorrectly assigned, or an established assigned applicable identifier is missing. | Exclude only with reliable explicit no-assignment evidence and no supplied external identifier requiring validation. |
| S2.variants | 1 | Parent products, variants and their distinguishing attributes are correctly connected. | Some observed variant relationships are established but others are incomplete or ambiguous. | Established variants have absent, incorrect or unusable structured family relationships. | Exclude only when source evidence explicitly establishes no variants; missing markup alone is insufficient. |
