---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-queue.md#activation-checklist"
---


# Activation checklist — Queued audit checkpoints

[[03 Implementation/Queued audit checkpoints|Queued audit checkpoints]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-queue.md#activation-checklist)

Apply migrations `0012-audit-queue.sql` and `0013-audit-queue-allowance.sql` to the dedicated project D1 database before activation. Queue mode is off until the project Worker receives `AUDIT_QUEUE_MODE=enabled` and a producer binding named `AUDIT_QUEUE`. Configure the same project Worker's queue handler as consumer of both project queues.

| Setting | Main queue | Dead-letter queue |
| --- | --- | --- |
| Queue name | `aeo-audit-checkpoints` | `aeo-audit-checkpoints-dead` |
| Maximum batch size | 1 | 1 |
| Maximum retries | 2 | 2 |
| Message retention | 24 hours or less | 24 hours or less |
| Dead-letter target | `aeo-audit-checkpoints-dead` | None |

The application uses a retry delay slightly beyond its 120-second lease. Keep retention and retry settings aligned with the allowance guard. Confirm the queues have only the intended project consumer and that existing CPU and billing bindings are preserved. Verify the usage token can query account-wide `billableOperations` for the pinned billing cycle before accepting production traffic. When switching off queue mode, stop new submissions and drain or resolve the active queue messages before changing the flag. [Consumer settings](https://developers.cloudflare.com/queues/configuration/batching-retries/) · [Queue usage metrics](https://developers.cloudflare.com/queues/observability/metrics/)

Workers Paid includes 1 million monthly Queue operations. The guard uses a 600,000-operation operating ceiling for the account and reserves 10 operations before every send. The reservation covers the configured main and dead-letter attempts. Account estimates plus bounded daily reservation buckets can conservatively count some activity twice. There is no release of a send reservation on an ambiguous response. Account analytics can lag and duplicate delivery can occur, so this is an application guard. [Queue pricing](https://developers.cloudflare.com/queues/platform/pricing/)
