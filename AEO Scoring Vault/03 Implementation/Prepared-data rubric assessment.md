---
type: index
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md"
---


# Prepared-data rubric assessment

The backend starts assessment after D1 records `prepared_state = ready`. It loads the verified, unexpired prepared artifact from R2. The original download remains separate; it is not the AI assessment input. Retention remains 24 hours.

The model proposes observations and rubric findings. Application code validates the cited evidence and calculates points from the existing rubric anchors. Structure remains /40 and Content /60. This change does not introduce readiness bands or change criterion weights.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md)

## Evidence failures

[[03 Implementation/Prepared-data rubric assessment/Evidence failures|Open note]]

## Runtime and cost boundaries

[[03 Implementation/Prepared-data rubric assessment/Runtime and cost boundaries|Open note]]

## Validation limits

[[03 Implementation/Prepared-data rubric assessment/Validation limits|Open note]]
