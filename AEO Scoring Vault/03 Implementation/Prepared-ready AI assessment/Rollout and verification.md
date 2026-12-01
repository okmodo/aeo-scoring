---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#rollout-and-verification"
---


# Rollout and verification — Prepared-ready AI assessment

[[03 Implementation/Prepared-ready AI assessment|Prepared-ready AI assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#rollout-and-verification)

Apply project migration `0011-prepared-assessment-jobs.sql` after existing `0010-prepared-html.sql`. Deploy the reviewed bundle with the new project self-binding, preserving all active secrets, release flags, compatibility settings, monitoring, hourly cron, AI/R2/D1/browser bindings and CPU cap. No frontend or unrelated service changes are required.

Offline coverage includes real SQLite/R2-compatible ready-only readback, forbidden original/input reads, tampering/expiry, concurrent ownership, checkpoint replay, retry exhaustion, preparation failure/races, positive validated findings and retained report publication. A fresh agent resumes exported ready data and a completed checkpoint. A native local workerd test exercises the actual RPC entrypoint after its submitting HTTP response closes, caps a chain at eight calls and restarts it from a fresh invocation. These tests are not Cloudflare production CPU, model-quality or billing verification.

A separately budgeted native rollout check must verify the ready transition, model invocation, checkpoint/usage state, retained findings where the provider returns valid output, and observed production CPU. Model timeouts and unknown billing evidence remain explicit limitations rather than passing reports.

Primary runtime reference: https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/
