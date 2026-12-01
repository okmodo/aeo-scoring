---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#reports-and-actions"
---


# Reports and actions — Product extraction and scoring engine

[[03 Implementation/Product extraction and scoring engine|Product extraction and scoring engine]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#reports-and-actions)

A final score appears only when all applicable checks are measured and a category is supported. Excluded subchecks redistribute points only inside their criterion. `availablePoints` records a subcheck's effective weight after redistribution; `maxPoints` retains the published nominal rubric weight. Per-attribute, question, comparison and policy evidence remains attached through evidence IDs. Incomplete evidence can have known findings and a partial earned subtotal, never a scaled final score.

Actions group affected checks under an assignable owner. Known conditional recovery is ranked descending; unresolved assessment work follows it with null recovery. Recovery uses the same within-criterion redistribution as scoring. An affected subcheck belongs to one action, preventing numerical double counting. Changes may share implementation work across actions; actual recovery requires a new audit in the same product context.
