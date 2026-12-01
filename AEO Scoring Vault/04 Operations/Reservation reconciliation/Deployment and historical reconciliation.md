---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#deployment-and-historical-reconciliation"
---


# Deployment and historical reconciliation — Reservation reconciliation

[[04 Operations/Reservation reconciliation|Reservation reconciliation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#deployment-and-historical-reconciliation)

1. Apply `backend/migrations/0002-reservation-reconciliation.sql` to this project's existing database while the old Worker remains deployed. Its bootstrap is a single atomic recomputation of all six pending counters from immutable history, safe with old writers before or after that statement. The migration can be replayed without losing or duplicating holds.
2. Verify every historical target's exact account, ID, original costs, cycle and AI day before changing any hold. The frozen `evals/changes/reservation-reconciliation/legacy-settlement.json` maps seven reservations to nine retained provider receipts. Independent review must confirm all hashes and usage calculations. No unrelated or uncertain reservation is cleared.
3. Append the verified settlements before the first new admission creates anchors. For the retained test cohort, 5,322 reserved neurons become 809 conservatively rounded completed neurons. With an account estimate of 805, the initial floor is 809, rather than 805 plus 809. Original reservations and the old counters remain available for audit.
4. After independent review and hosted CI, deploy the exact backend bundle preserving all current access settings and secrets. Verify actual database admission, deployed bundle, CPU cap and frontend-origin access behavior. Keep AI activation off until its separate real-product validation passes.
