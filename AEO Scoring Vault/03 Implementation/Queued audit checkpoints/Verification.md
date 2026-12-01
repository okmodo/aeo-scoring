---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-queue.md#verification"
---


# Verification — Queued audit checkpoints

[[03 Implementation/Queued audit checkpoints|Queued audit checkpoints]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-queue.md#verification)

The offline integration test verifies that an accepted audit completes its queue workflow after the client closes. Five fixture calls span 35 seconds of simulated time. It also checks duplicate delivery, initial dispatch failure and a dead-letter partial report. The service integration uses SQLite and simulated Queue/R2/Browser/inference transports. A separately authorized staging run is needed to measure hosted CPU, delivery and billing behavior with a real Faherty audit.
