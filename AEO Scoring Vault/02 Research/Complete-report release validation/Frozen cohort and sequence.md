---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#frozen-cohort-and-sequence"
---


# Frozen cohort and sequence — Complete-report release validation

[[02 Research/Complete-report release validation|Complete-report release validation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#frozen-cohort-and-sequence)

Run five synthetic cases first, one per supported category, with independent source-based expectations frozen before model calls. Then attempt these real inputs in this fixed order, retaining retrieval failures in the denominator.

1. https://kokatat.com/naiad-pfd-lvhnai
2. https://www.underarmour.com/en-us/p/ua_wordmark_mens_short_sleeve/1385068.html
3. https://www.katespade.com/products/duo-leather-crossbody-bag/KM218-302.html
4. https://www.brooksrunning.com/en_us/mens/shoes/road-running-shoes/ghost-17/1104422E041.110.html
5. https://www.patagonia.com/product/refugio-daypack-26-liters/47914.html

Retain exact retrieved inputs privately and record hashes, method, timestamps, source locations and access failures. Do not commit full merchant HTML or raw API credentials. A failed retrieval is an unavailable case and cannot establish absence. No challenge bypass or silent cohort replacement is permitted. Real expected observations are authored from the same retained inputs before the model responses are seen. Independently inspect proposed roles and absence judgments against those inputs and preserve disagreements.
