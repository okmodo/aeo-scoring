---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-pilot-observations.md#scoped-observations-after-further-hardening"
---


# Scoped observations after further hardening — Phase 2 architecture pilot observations

[[02 Research/Phase 2 architecture pilot observations|Phase 2 architecture pilot observations]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-pilot-observations.md#scoped-observations-after-further-hardening)

The same raw capture was re-inspected after adding main-first text retention and bounded ProductGroup/variant extraction. Two previously recorded independent source observations were also found as exact text-node matches inside `<main>`: “60% Cotton/40% Polyester” at UTF-16 offsets 196167–196191 and “Machine wash cold with like colors” at offsets 196249–196283. These are **2/2 targeted lexical observations**, not independent full-field recall or an accuracy estimate. Both matches are case-insensitive exact-phrase observations, not semantic judgments. The main scope retained 100 findings and was itself truncated; the whole page remains incomplete. Context and private original bytes are necessary to reproduce offsets.

The same raw JSON-LD yielded five group observations, 45 observations from 15 bounded variants, and one visible heading. The extractor reports 16 price observations across group and variants, with group/variant indices and `selected: unknown`; these are unverified source claims, not the selected variant's established price. Whole-script offsets do not identify individual JSON properties. The pilot's earlier failed extraction and incomplete-coverage conclusions remain part of the record.
