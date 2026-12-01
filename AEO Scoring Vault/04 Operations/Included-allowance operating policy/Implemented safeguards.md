---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/included-allowance-policy.md#implemented-safeguards"
---


# Implemented safeguards — Included-allowance operating policy

[[04 Operations/Included-allowance operating policy|Included-allowance operating policy]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/included-allowance-policy.md#implemented-safeguards)

`config/workers-ai-allowance.json` sets the daily neuron ceiling. Changing the configured AI limit also applies to existing default billing cycles, carrying forward usage and holds. The other ceilings are defined in `backend/allowance-policy.mjs`. `backend/allowance-store.mjs` uses one conditional SQLite insert and transactional triggers to reserve all requested metrics atomically. Indexed counters replace scans over reservation history. Idempotent retries cannot reserve a different amount under the same identifier. Known completed work appends an idempotent settlement; original reservation history is retained. Unknown usage and timeouts retain their holds. A true multi-connection SQLite test checks contention and all-or-nothing reservations. The user authorized [reservation reconciliation](../Reservation%20reconciliation.md) on November 11, 2026 to remove double counting of completed work without increasing any ceiling.

On November 11, 2026, the user accepted analytics sampling and reporting delay and authorized production admission using the available account data. The Worker collects account-wide Workers request and CPU totals, D1 row totals, D1 storage maxima per database over the preceding 24 hours, and Workers AI neurons for the UTC day. It gets the actual current period from the pinned Workers Paid subscription. Successful empty aggregates become estimated zero in this mode. API failures, malformed responses, invalid scope and unsupported billing windows deny admission.

`backend/analytics-allowance.mjs` caches an explicitly labeled `analytics_estimate` receipt in D1 for five minutes, refreshed on demand. Receipt watermarks in this mode represent collection time. They make no claim about provider completeness or ingestion lag. Counters retain their maximum observed estimate within the relevant cycle or AI day, including concurrent refreshes. Admission takes the greater of the account estimate and a persistent anchored local-completion floor, then adds unresolved holds and the proposed reservation. Completed usage is reconciled against the account estimate rather than added again. Sampling, unreported activity and concurrent unrelated services can still make actual usage higher. A failed refresh denies admission and backs off for 30 seconds. The diagnostic-only local billing collector remains separate and cannot activate production admission.
Service submission, polling and cached-report reads require a successful, nonduplicate allowance reservation before audit database or retrieval work. Both inference runners require the allowance guard. Reports are bounded to 256 KiB. Project configs set the CPU limit to 1,000 ms per invocation and disable runtime log and trace ingestion. The allowance ledger still reserves 2,000 ms per invocation as headroom because Cloudflare allows occasional overruns. This reservation is an estimate. Network timeouts still bound elapsed waits and protect audit completion. Cloudflare excludes network waits from Worker CPU time. [Worker CPU limits](https://developers.cloudflare.com/workers/platform/limits/#cpu-time)
