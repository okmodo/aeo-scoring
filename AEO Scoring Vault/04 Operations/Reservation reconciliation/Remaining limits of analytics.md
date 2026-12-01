---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#remaining-limits-of-analytics"
---


# Remaining limits of analytics — Reservation reconciliation

[[04 Operations/Reservation reconciliation|Reservation reconciliation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#remaining-limits-of-analytics)

The user accepted account analytics sampling and reporting delay. This calculation preserves known local consumption and observed account usage; it cannot identify unreported concurrent consumption by unrelated services or prove which pending call is included in a sample. It remains an estimated application admission policy, not a guaranteed $5 invoice. Failed collection still denies admission. No billing settings or unrelated service settings are changed.

References: [D1 transaction batches](https://developers.cloudflare.com/d1/worker-api/d1-database/#batch), [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/), and [the operating policy](../Included-allowance%20operating%20policy.md).
