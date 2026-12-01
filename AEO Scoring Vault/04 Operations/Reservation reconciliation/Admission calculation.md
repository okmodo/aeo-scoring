---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#admission-calculation"
---


# Admission calculation — Reservation reconciliation

[[04 Operations/Reservation reconciliation|Reservation reconciliation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/reservation-reconciliation.md#admission-calculation)

For each account, metric and accounting period, admission uses:

`max(latest retained account estimate, anchor baseline + settled consumption - anchor cutoff) + unresolved holds + proposed reservation <= operating ceiling`

An anchor atomically captures both the existing settled counter and a baseline equal to the greater of that counter and the account estimate. Its cutoff never moves during the period. Subsequent known local consumption therefore remains counted when analytics is delayed; an estimate catching up does not add the same completed consumption a second time. Every unresolved hold remains additive, including earlier-period work whose completion is uncertain. Samples may already include some unresolved work, so that portion remains deliberately conservative until settlement.

Monthly metrics use the actual subscription cycle. AI uses the UTC day. Storage is a persistent stock with a persistent anchor, not a monthly allowance reset. Pending counters are account-wide and carry across boundaries. A completion crossing one UTC midnight or a proven adjacent billing cycle is charged conservatively in both periods. Invalid chronology or ambiguous longer spans retain the hold.
