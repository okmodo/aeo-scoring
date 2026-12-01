---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md#worker-admission-wiring"
---


# Worker admission wiring — Read-only Cloudflare billing access

[[04 Operations/Read-only Cloudflare billing access|Read-only Cloudflare billing access]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md#worker-admission-wiring)

The audit entry point uses `AUDIT_DB`, `AUDIT_BILLING_ACCOUNT_ID`, and `AUDIT_BILLING_SUBSCRIPTION_ID`. The public build derives these identifiers from `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_SUBSCRIPTION_ID`. The Worker uses a private `AUDIT_USAGE_READ_TOKEN` secret with Account Billing Read and Account Analytics Read limited to that account. Store the token through the Cloudflare secret interface. Keep token contents out of source, build output, chat and logs.

The user accepted the analytics reporting and sampling limitation on November 11, 2026. Production admission now uses GraphQL estimates for the six guarded metrics and the subscription API for the actual billing cycle. It stores an explicitly estimated receipt in the project D1 database and refreshes it on demand every five minutes. Successful empty aggregates count as estimated zero. Collection time is the freshness criterion for this mode, with no claim of provider completeness. The ledger reserves request costs before audit work. Failure returns `503`; exhaustion returns `429`. See the [operating policy](../Included-allowance%20operating%20policy.md).

The separate local collector remains useful for billing diagnostics and does not publish active receipts. Run it using the private environment file described above. Production and billing-diagnostic receipts must use separate databases so a diagnostic run cannot invalidate the live estimate.
