---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#retention-and-replay"
---


# Retention and replay — Open-ended retained-source assessment

[[03 Implementation/Open-ended retained-source assessment|Open-ended retained-source assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#retention-and-replay)

The frozen profile is persisted before final grading and the replay artifact before final report scoring. They use the existing private profile/facts objects and share the original24-hour snapshot expiry. Reads validate stored integrity and expiry. Replay revalidates the source digest, profile, section inspections and judgments without another inference request. A branded assessment is bound to the exact snapshot/extraction and their unchanged contents; reusing it with a different audit or mutating those inputs cannot authorize scoring.

The24-hour access cutoff is enforced in code. Scheduled cleanup and bucket lifecycle provide physical deletion, which can lag; this does not change PR40's retention guarantees.
