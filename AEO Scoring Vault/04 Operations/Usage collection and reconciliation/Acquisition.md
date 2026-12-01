---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector.md#acquisition"
---


# Acquisition — Usage collection and reconciliation

[[04 Operations/Usage collection and reconciliation|Usage collection and reconciliation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector.md#acquisition)

`backend/usage-collector.mjs` makes at most three fixed GET requests: subscriptions, v1 usage metadata and v1 billable usage. Account and subscription identifiers are explicit. Requests do not follow redirects or retry; each response is limited to 1 MiB and each parallel acquisition is limited to ten seconds. Error bodies and credentials are not included in receipts. The collector matches actual subscription period start/end rather than deriving a calendar month or treating cancellation dates as period ends.

Metric labels require an explicitly reviewed mapping. The repository supplies only synthetic example labels; those are not a real Cloudflare mapping. Missing, mismatched, malformed, truncated, overflowed or unmapped data remains unknown. The collector uses returned ConsumedQuantity, never priceable quantity or zero cost as a proxy for total consumption. Returned rows are explicitly partial billing-period observations. Daily AI usage and instantaneous storage cannot be derived from those aggregates and remain null.

The documented v1 API does not provide a completeness watermark. Neither retrieval time nor ChargePeriodEnd proves current, complete, account-wide consumption. Receipts are therefore diagnostic and blocked, even after a successful authorized GET. Billing Read unlocks acquisition, not automatic audit admission.
