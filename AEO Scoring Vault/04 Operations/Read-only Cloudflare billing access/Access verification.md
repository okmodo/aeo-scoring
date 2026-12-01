---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md#access-verification"
---


# Access verification — Read-only Cloudflare billing access

[[04 Operations/Read-only Cloudflare billing access|Read-only Cloudflare billing access]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector-access.md#access-verification)

The local read-only verification interface uses `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_SUBSCRIPTION_ID`, and `CLOUDFLARE_BILLING_READ_TOKEN` in the private process environment, with `--db` pointing to a private local SQLite file in a trusted private directory. Its `--fixture` mode uses frozen wire responses offline and does not contact the API. Keep the database, output and environment private; output includes the account ID.

A read-only probe recorded at 2026-11-10 21:42:30 UTC returned HTTP 403 `credential_not_authorized` for each of the three v1 GET paths above with the then-available credential. This establishes neither the token's exact grants nor the account's endpoint eligibility; supply the documented one-account Billing Read token and verify again only through an explicitly authorized read-only run. Never interpret a denial as zero usage.
