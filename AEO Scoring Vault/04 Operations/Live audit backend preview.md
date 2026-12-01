---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/live-audit-preview.md"
---


# Live audit backend preview

This records a prior investigation, release, or implementation. For current guidance, see [[04 Operations/Repository handoff|the current implementation and deployment handoff]].

The preview runs the v1 API on a dedicated Workers Free Worker and D1 database. Its adapter trusts one operator-approved HTTPS product URL on the public Books to Scrape demo site and that origin's robots.txt. It rejects all other outbound destinations, including redirect hops. It uses standard HTTPS verification and does not implement IP pinning. Keep this adapter confined to known trusted origins. General public audit submissions still require a trusted transport with address pinning and live validation.

The public product page is fetched at audit time. It is a demo catalog page, and a resulting incomplete report reflects only what the current deterministic checks can measure. No browser rendering or AI is used. This API preview does not change the existing front-end deployment or configure cross-origin browser access.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/live-audit-preview.md)

## Deploy a dedicated copy

[[04 Operations/Live audit backend preview/Deploy a dedicated copy|Open note]]
