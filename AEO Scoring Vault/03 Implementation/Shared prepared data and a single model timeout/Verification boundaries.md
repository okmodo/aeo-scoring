---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md#verification-boundaries"
---


# Verification boundaries — Shared prepared data and a single model timeout

[[03 Implementation/Shared prepared data and a single model timeout|Shared prepared data and a single model timeout]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md#verification-boundaries)

Offline fake timers establish the 30-second response timeout and the absence of application deadline clipping. Native local workerd checks exercise the production RPC methods, awaiting completion and continuing after an HTTP response. The long synthetic local test also passes under the earlier RPC behavior; it does not prove production enforcement of the platform's post-response cutoff.

Frozen SQLite/R2-compatible fixtures must establish retained deterministic evidence on model failure, stable AI checkpoint replay, and no original HTML reads. These checks do not measure production CPU, provider latency or billing freshness. Production activation requires reviewed source, passing hosted CI and deployment authorization. Frontend files, dependencies and unrelated Cloudflare services are outside scope.

Native local parsing and scoring used actual HTMLRewriter: a synthetic 435,704-byte page took 448 ms local wall time; a 4,128,768-byte page took 1,991 ms. The latter is a material runtime risk near the existing prepared-input maximum. These measurements include fixture/hash work and do not prove production CPU fits the 1,000 ms cap. No cap increase or live model invocation is part of this change. New submissions use `prepared-assessment-v3`; older audits remain unchanged.
