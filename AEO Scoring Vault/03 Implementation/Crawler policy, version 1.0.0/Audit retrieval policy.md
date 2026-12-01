---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/crawler-policy.md#audit-retrieval-policy"
---


# Audit retrieval policy — Crawler policy, version 1.0.0

[[03 Implementation/Crawler policy, version 1.0.0|Crawler policy, version 1.0.0]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/crawler-policy.md#audit-retrieval-policy)

The audit fetches publicly addressable product and supporting pages independently of robots.txt permissions. A bounded robots observation supports sitemap discovery and S5 scoring. Missing, malformed, blocked or slow robots responses leave policy evidence unmeasured and do not prevent the audit. This product decision was updated on November 8, 2026.
