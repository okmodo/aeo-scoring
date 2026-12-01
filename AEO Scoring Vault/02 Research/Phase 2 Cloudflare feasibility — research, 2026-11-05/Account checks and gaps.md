---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#account-checks-and-gaps"
---


# Account checks and gaps — Phase 2 Cloudflare feasibility — research, 2026-11-05

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05|Phase 2 Cloudflare feasibility — research, 2026-11-05]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#account-checks-and-gaps)

The connected Cloudflare account listing returned one account. Read-only Workers account settings returned `default_usage_model: standard`; this is not proof of Free or Paid. A read-only subscription request failed with HTTP 403 because the connector lacks billing permission. The Cloudflare CLI was unauthenticated. A guessed Browser Run limits GET returned 404 and is not an authoritative usage check. No cloud resource, deployment, or settings mutation was performed; subsequent bounded model and browser calls are documented separately. Confirm the Workers subscription in **Manage Account → Billing → Subscriptions**, then check shared usage in **AI → Workers AI** and **Compute → Browser Run** immediately before a test. The connected account may have other consumers; yesterday's usage or a locally tracked budget cannot establish remaining capacity or reserve it against concurrent usage. [Billing dashboard](https://developers.cloudflare.com/billing/understand/how-billing-works/), [AI pricing and dashboard](https://developers.cloudflare.com/workers-ai/platform/pricing/), [Browser pricing and dashboard](https://developers.cloudflare.com/browser-run/pricing/).
