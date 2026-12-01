---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md"
---


# Cloudflare CPU benchmark: preparation and evidence

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

This preparation guide does not itself authorize deployment. The completed bounded experiment and limitations are recorded in [CPU pilot results](Isolated%20Cloudflare%20CPU%20pilot%20results.md). The frozen [closure protocol](Phase%202%20closure%20experiment%20protocol.md) governs launch eligibility and decisions. The separate [architecture pilot](Bounded%20architecture%20pilot%20protocol.md) permits at most 30 requests total, which cannot pass the closure protocol's 30-successes-per-class gate. The measured outcome would be exploratory and the closure gate remains inconclusive. It also requires actual account-wide headroom and maximum CPU, neither of which this analytics query establishes.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md)

## Read-only checks made

[[02 Research/Cloudflare CPU benchmark preparation and evidence/Read-only checks made|Open note]]

## Prerequisites and deployment boundary

[[02 Research/Cloudflare CPU benchmark preparation and evidence/Prerequisites and deployment boundary|Open note]]

## Measurement query

[[02 Research/Cloudflare CPU benchmark preparation and evidence/Measurement query|Open note]]
