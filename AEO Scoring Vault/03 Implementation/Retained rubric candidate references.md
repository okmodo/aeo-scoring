---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/ai-candidate-references.md"
---


# Retained rubric candidate references

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

Category candidate extraction uses only retained product-scope sections: the captured product HTML and supplemental product text. Retrieval metadata, serialized extraction records, policies and site guides remain in the retained source bundle and are still subject to the later mandatory complete-section inspections. Exact quotation checks remain mandatory for every candidate and subsequent evidence reference. An invalid product quotation still makes the assessment unavailable.

For browser captures, candidates are restricted further to the scoped visible rendered product text. Initial HTML and full rendered HTML remain available to their appropriate later checks, but cannot establish shopper-visible product identity or content credit. Browser source provenance and all-section inspection are preserved.

A private recorded synthetic validation stopped when the model returned a non-verbatim quote for serialized retrieval metadata during candidate extraction. An offline replay reused the recorded first provider output against the retained input, supplied empty synthetic responses for remaining product sections, and stopped at identity classification. It reached identity without a provider call; it does not demonstrate a complete or accurate model assessment. The full retained-section inspection and strict bad-product-quote paths are covered by the focused tests. Engine version 2.2.1 isolates cached scoring results from the prior candidate selection behavior.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/ai-candidate-references.md)
