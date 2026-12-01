---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#completion-evidence"
---


# Completion evidence — Reservation reconciliation

[[04 Operations/Reservation reconciliation|Reservation reconciliation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#completion-evidence)

The backend keeps each original reservation immutable and appends one idempotent settlement. Provider-root positive token counts and valid completed-response metadata establish AI consumption; model-generated `usage` text is ignored. The charge rounds up the greater of reported provider neurons and the pinned model's token-rate estimate. Token-derived values are estimates, not measured CPU or account billing counters. A completed response that reaches its output limit can settle even when its model JSON is unusable. A two-call assessment settles only when both issued calls have reliable usage. Missing usage, an unresolved exception or a timeout retains the original hold; a late response cannot release it after timeout.

Requests, CPU, D1 operations and potential storage growth retain their original conservative reservation amounts as completed consumption. The runtime cannot measure these quantities exactly per invocation. It does not invent measurements or release them to zero. The request's combined invocation hold settles only after both its response work and registered background work finish. Failed settlement persistence retains the hold. Usage above a reservation is recorded in full and can block subsequent admission.

SQLite triggers update fixed-size pending and period-settled counters atomically. Admission does indexed point lookups, not scans over historical reservations. Receipt generation and scope are checked inside conditional writes. Database constraints reject invalid or underfunded settlements. Duplicate completions cannot release capacity twice.
