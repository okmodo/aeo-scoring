---
type: index
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md"
---


# Read-only Cloudflare billing access

For the collector, create a custom API token with **Account → Billing → Read**, limited under Account Resources to the one intended account. Put the token in the collector's private process environment or secret store; do not paste it into chat, commit it, put it in a URL, or record it in logs or evaluation traces. Provide the account ID separately in the private environment. Use an API token rather than a Global API key. Cloudflare's [billing permission guide](https://developers.cloudflare.com/billing/understand/billing-permissions/) specifies that permission for billing API tokens; the [subscription endpoint](https://developers.cloudflare.com/api/resources/accounts/subresources/subscriptions/methods/get/) explicitly accepts Billing Read. Billing Write and Workers edit permissions are unnecessary for these reads.

The intended read-only endpoints are `GET /accounts/{account_id}/subscriptions`, `GET /accounts/{account_id}/billable-usage/info`, and `GET /accounts/{account_id}/billable-usage`. The [v1 info](https://developers.cloudflare.com/api/resources/billing/subresources/usage/methods/get_account_usage_info_v1/) and [v1 usage](https://developers.cloudflare.com/api/resources/billing/subresources/usage/methods/get_account_usage_v1/) references identify API token authentication but do not enumerate endpoint-specific accepted permissions. Thus Billing Read is the documented least-privilege starting point, not proof that this account and each alpha endpoint will accept a token. A 403 must remain a blocked result; do not broaden permissions automatically.

The separate [v2 usage endpoint](https://developers.cloudflare.com/api/resources/billing/subresources/usage/methods/get_account_usage_v2/) is labeled **Alpha, Restricted**. Eligibility may be an additional obstacle; Billing Read does not establish eligibility. Its default date range starts at the calendar month and is limited to 31 days, so it cannot be assumed to match the subscription period. The collector does not need additional analytics or Worker permissions merely to read billing.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md)

## What access does and does not establish

[[04 Operations/Read-only Cloudflare billing access/What access does and does not establish|Open note]]

## Access verification

[[04 Operations/Read-only Cloudflare billing access/Access verification|Open note]]

## Worker admission wiring

[[04 Operations/Read-only Cloudflare billing access/Worker admission wiring|Open note]]
