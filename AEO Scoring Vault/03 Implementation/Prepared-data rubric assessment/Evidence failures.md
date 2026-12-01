---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md#evidence-failures"
---


# Evidence failures — Prepared-data rubric assessment

[[03 Implementation/Prepared-data rubric assessment|Prepared-data rubric assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md#evidence-failures)

An observation is a proposal, not an admission prerequisite. Invalid observations are rejected individually. A finding requires its own valid, eligible evidence; an unrelated bad observation or finding must not discard supported results.

Quotation validation permits exact text and conservative entity/whitespace normalization. It must preserve numbers, units, negation, product identity and variant context. A model cannot cite a section outside the sources supplied to its request. Structured field references require a verified field path and exact value in an eligible structured source; a fabricated `brand: value` string is not a quotation.

Citation validation proves provenance, not semantic truth. The model must still establish that an excerpt concerns the primary product and supports the rubric anchor. Related products, hidden content and unselected variants must not be treated as primary product facts. Cleaned HTML does not establish computed visibility.

Missing or invalid evidence makes the affected finding unmeasured. Invalid category evidence prevents category-specific expectations from being established, while independent direct checks may proceed. Missing applicable checks retain **Assessment incomplete** with no final score. Retrieval failure retains **Unable to assess** with no numerical score. An unknown finding does not earn zero credit or become not applicable by default.
