---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md#what-access-does-and-does-not-establish"
---


# What access does and does not establish — Read-only Cloudflare billing access

[[04 Operations/Read-only Cloudflare billing access|Read-only Cloudflare billing access]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md#what-access-does-and-does-not-establish)

Cloudflare's subscriptions response has optional `current_period_start` and `current_period_end` fields; the relevant subscription must be unambiguously matched and both dates present. The v1 info response gives an anchor and subscription metadata, but its `end_timestamp` is a cancellation time, not the active billing period end. V1 usage records explicitly have no `BillingPeriodEnd`. Their `ChargePeriodEnd` identifies a charge period, not a data-completeness watermark. The v1 reference describes an anchor-day requirement for a date-filtered query; an empty response can therefore mean a range mismatch rather than zero usage. See the [subscriptions](https://developers.cloudflare.com/api/resources/accounts/subresources/subscriptions/methods/get/), [info](https://developers.cloudflare.com/api/resources/billing/subresources/usage/methods/get_account_usage_info_v1/), and [usage](https://developers.cloudflare.com/api/resources/billing/subresources/usage/methods/get_account_usage_v1/) schemas.

No completeness watermark or guaranteed reporting-lag bound was found in those references. A successful read, a recent request, a daily bucket end, or a missing metric does not prove complete current account-wide consumption. The [billable usage dashboard](https://developers.cloudflare.com/billing/manage/billable-usage/) describes usage-based overage charges and Pay-as-you-go eligibility; it is not a guarantee of all included-allowance counters. In particular, a cost of zero is not evidence that usage is zero. Keep optional work paused until every required metric, unit, scope, stock semantics, lag and concurrent account usage have independently adequate evidence and a conservative enforcement mechanism. The project's [60% policy](../Included-allowance%20operating%20policy.md) remains the operating limit and is shared with other account usage.
