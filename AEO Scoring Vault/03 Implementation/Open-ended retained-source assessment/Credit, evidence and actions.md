---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#credit-evidence-and-actions"
---


# Credit, evidence and actions — Open-ended retained-source assessment

[[03 Implementation/Open-ended retained-source assessment|Open-ended retained-source assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#credit-evidence-and-actions)

Leaf judgments use1,0.5 or0 credit. Dynamic C2/C4 subchecks average their applicable leaves, so an aggregate such as0.75 is valid. Backend arithmetic preserves weights, criterion-local exclusion redistribution and conditional recoverable points. An applicable unknown withholds the final score. Retrieval failure remains unable_to_assess; storage or assessment failure after successful retrieval remains incomplete with no final score.

Zero for absence requires a complete relevant inspection. Zero for a confirmed contradiction or unusable information requires supporting evidence instead. Not-applicable is restricted to a permitted, justified exclusion, not model preference. C5 no-material-claims exclusion requires an explicit complete absence inspection. The model cannot declare external claim verification.

C5 inventories material claims and comparable observations across the captured sections. Each discovered claim must receive an individual judgment, including unsupported claims, and each comparison candidate must be accounted for. The backend averages those results. Unread referenced substantiation leaves support unknown; a claim's own wording is not distinct supporting evidence. Semantic equivalence can be explained without identical phrasing, while technical numeric checks remain binding.

Reports retain existing evidence and assignable-action fields. Actions are recalculated after judgments, grouped without double-counting subcheck recovery. Recovery is conditional on a subsequent audit; unknown recovery remains null. The backend owns the new assessment modules and optional coverage metadata; frontend and shared-contract integration remain separate ownership. No presentation or shared dependency change is included.
