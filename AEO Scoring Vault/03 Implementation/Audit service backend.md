---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-service.md"
---


# Audit service backend

This records a prior investigation, release, or implementation. For current guidance, see [[04 Operations/Repository handoff/Architecture and ownership|the current architecture]].

The current backend pipeline, limits, ownership and release boundaries are specified in [complete-scoring-engine.md](Product%20extraction%20and%20scoring%20engine.md). The versioned response types and frozen examples are in [contracts/v1](../../contracts/v1/README.md).

The public Worker uses the existing isolated public-only egress transport, D1 audit storage, HMAC client quotas and a background audit lease. Robots policy never gates product retrieval. Reports preserve Structure /40, Content /60, evidence, assignable fixes and conditional recovery. Missing applicable evidence withholds the final score; retrieval failure returns no report or numerical score.

Frontend presentation, integration adapters and live browser CORS configuration have separate ownership. The browser CORS wrapper is now canonical in backend/public-worker.mjs after upstream PR #18. This branch preserves it unchanged; retain its exact origin and method rules in any separately authorized release.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-service.md)
