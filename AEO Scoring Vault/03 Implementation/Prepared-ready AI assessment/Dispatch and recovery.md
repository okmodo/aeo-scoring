---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#dispatch-and-recovery"
---


# Dispatch and recovery — Prepared-ready AI assessment

[[03 Implementation/Prepared-ready AI assessment|Prepared-ready AI assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#dispatch-and-recovery)

The public Worker exports the private `AuditContinuation` RPC entrypoint. The project-only `AUDIT_SELF` service binding points to that entrypoint on the same existing Worker. No public HTTP route exposes its methods. Required public browser submissions fail closed if the binding is missing.

Capture completion notifies preparation independently of report polling. Automatic preparation publishes and verifies `/prepared`, notifies AI, and stops. It does not run optional extraction or write `/inputs`. Explicit legacy reads can still request extraction separately. The AI consumer independently checks D1 readiness and atomically claims a job. A prepared-ready row can be consumed with no parser inputs at all. An older incomplete report can be reassessed only under a new current-policy claim; completed reports are preserved. Cache keys include the input/job policy.

Each AI invocation runs at most one new model call, saving its validated parsed response as a checkpoint. Later invocations replay completed steps without another model call or neuron reservation. A checkpoint's input digest must match. Started or uncertain calls are not automatically repeated; unknown usage remains reserved. Jobs are fenced by audit ID, prepared hash, policy, owner and lease. Publishing findings and reports requires the current live owner.

RPC continuations are capped at eight hops per chain, below the documented platform request-chain ceiling. Reaching that cap leaves a resumable job waiting. Hourly maintenance does not discover, restart or resume audits. It only performs guarded browser-session safety checks and expired-data cleanup. An interrupted preparation, dropped continuation or reached chain cap will not automatically resume later. New audit work must originate in an explicit user submission; report polling does not start work on the public backend. There is no scheduled AI recovery, new queue/product or minute cron.

Five unsuccessful claims exhaust normal crash retries. A terminal-only claim then publishes an explicit incomplete result rather than leaving the audit pending indefinitely. Successful checkpoint yields do not consume crash retries. An interrupted prepared publication remains pending and is not overwritten; fenced recovery reports preparation failure unless a concurrent publisher has made it ready. Expired job/checkpoint cleanup uses indexed expiry and bounded batches (100 checkpoints and 25 jobs).
