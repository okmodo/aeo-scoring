---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/candidate-fact-validation.md#algorithm-and-source-preservation"
---


# Algorithm and source preservation — R7 candidate-bound extraction validation

[[02 Research/R7 candidate-bound extraction validation|R7 candidate-bound extraction validation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/candidate-fact-validation.md#algorithm-and-source-preservation)

The backend builds eligible observation IDs separately for each fact kind/key. The response schema binds a fact to that pair's eligible IDs, and the payload exposes the same compact candidate table. The decoder independently validates the actual request, source IDs, scopes, roles and context even if a provider ignores its schema. Empty candidate sets remain empty/unknown. Every original observation and completeness marker remains available for source inspection; excluding a candidate never establishes absence.

Eligibility is a conservative filter, not semantic proof. Before outputs, an independent reviewer checks both included and excluded observations against all frozen expected facts and the actual source. Known headings, empty stock labels, previous prices, navigation, care referrals, buoyancy-versus-weight and unrelated measurement roles must not become facts. Useful actual evidence must remain, including the real product's audience/use and body-mapped fit description. A shortened identity label remains visible but cannot be normalized into a full canonical identity without an explicit alias rule.

The PFD fixture already includes “Rinse with fresh water” as an expected care fact. The old cue omitted rinsing and produced an unknown supporting outcome. A separately planned, independently adjudicated correction changes only that PFD supporting reference to1.0; the original reference remains in Git history. All15 checks per category, all other expected values and shirt78.125 remain unchanged. See `evals/changes/pfd-care-gold/rationale.md`.
