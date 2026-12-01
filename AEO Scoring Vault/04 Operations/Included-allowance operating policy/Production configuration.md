---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/included-allowance-policy.md#production-configuration"
---


# Production configuration — Included-allowance operating policy

[[04 Operations/Included-allowance operating policy|Included-allowance operating policy]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/included-allowance-policy.md#production-configuration)

The Worker requires its project D1 binding, a pinned account and Workers Paid subscription, and the private `AUDIT_USAGE_READ_TOKEN` secret with account-scoped Billing Read and Account Analytics Read. The public configuration requires the shared testing password before audit access. The password is stored in the AUDIT_PREVIEW_PASSWORD Worker secret. Missing scope, credentials or usable estimates returns `503 service_unavailable`. Exhausting an allocation returns `429 rate_limited`. Scheduled maintenance remains paused. [Worker setup and access](../Read-only%20Cloudflare%20billing%20access.md)

Account reads verified all six analytics quantities and the current subscription period with the updated token. Production verification must confirm the deployed 1,000 ms CPU limit and exercise the same ledger on D1. Comprehensive model and report calibration remains separate work.
