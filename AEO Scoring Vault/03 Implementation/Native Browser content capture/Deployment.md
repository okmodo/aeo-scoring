---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-api-content.md#deployment"
---


# Deployment — Native Browser content capture

[[03 Implementation/Native Browser content capture|Native Browser content capture]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-api-content.md#deployment)

Apply project migrations `0008-browser-content-inputs.sql` and `0009-quick-action-allowances.sql` before activating the new bundle. Preserve existing bindings, secrets, monitoring, hourly legacy-cleanup cron, release flags, 60% limits and CPU cap. No frontend or unrelated Cloudflare service changes are needed. Offline tests do not establish merchant-site parity or live runtime CPU consumption.

Primary references: [content endpoint](https://developers.cloudflare.com/browser-run/quick-actions/content-endpoint/), [Quick Actions binding](https://developers.cloudflare.com/browser-run/quick-actions/), [Browser pricing](https://developers.cloudflare.com/browser-run/pricing/).
