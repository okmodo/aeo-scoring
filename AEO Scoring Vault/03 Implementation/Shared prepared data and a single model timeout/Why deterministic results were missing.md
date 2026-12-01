---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md#why-deterministic-results-were-missing"
---


# Why deterministic results were missing — Shared prepared data and a single model timeout

[[03 Implementation/Shared prepared data and a single model timeout|Shared prepared data and a single model timeout]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md#why-deterministic-results-were-missing)

Previously, `readPrepared()` supplied the verified cleaned HTML and an intentionally empty extraction record. The scorer's deterministic routines need extracted fields, not only a raw HTML property. The consumer also required AI assessment and suppressed most positive findings without validated model output. A model timeout therefore published a report with no measured checks even when the prepared page contained usable technical evidence.

Deterministic checks must derive eligible observations from the same verified prepared R2 page used by AI. They must not download the page again or read the original `/html` object. The canonical AI input and its checkpoint binding remain stable. Supported deterministic findings must survive model failure and must not be erased by an unmeasured AI proposal.

The consumer derives observations once when publishing a finished or failed assessment, rather than repeating parsing on every checkpoint yield. The helper verifies the prepared artifact and cleaned HTML hashes, binds its result to the originating snapshot, and rejects later mutation. The scorer validates AI output against the untouched canonical input before using the derived view for deterministic observations. Independently established robots and sitemap findings survive report assembly.

This changes input wiring, not the rubric. Structure remains /40 and Content /60. Checks requiring original-response provenance or computed visibility remain unmeasured when those observations were never captured. Model-dependent content judgments remain unknown without validated AI output. Missing applicable checks still produce **Assessment incomplete** with no final total; retrieval failure still produces **Unable to assess** with no number.
