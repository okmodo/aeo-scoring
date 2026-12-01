---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#activation-prerequisites-and-verification-limits"
---


# Activation prerequisites and verification limits — Retained AI pipeline

[[03 Implementation/Retained AI pipeline|Retained AI pipeline]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#activation-prerequisites-and-verification-limits)

No Cloudflare resources, bindings, secrets or deployment are changed by this PR. Before activation, create a dedicated **private Standard** bucket, add a one-day lifecycle deletion rule scoped to `retained/`, bind it as `AUDIT_SNAPSHOTS`, apply migrations `0003`, `0004`, and `0005` after the existing migrations, and set `AUDIT_PIPELINE_RELEASE=retained-ai-1` only after live validation is accepted. Keep the existing content release binding, password settings, usage token and CPU cap. Production admission requires the retained storage when AI is configured; absent storage cannot silently fall back to an unretained AI call.

Keep the existing hourly scheduled trigger. The scheduled handler reserves Workers/D1 usage before cleaning at most ten expired snapshots and 100 expired diagnostic records. If account usage cannot be verified or the 60% ceiling is exhausted, it stops; the bucket lifecycle remains the deletion fallback. DeleteObject operations are free and do not require Class A headroom. Cleanup throughput is intentionally bounded; lifecycle timing and delayed scheduled cleanup mean physical removal is not guaranteed at exactly 24 hours.

Read-only checks on November 17, 2026 verified account R2 metrics and GraphQL operation/storage query shapes after the user enabled R2. The private runtime usage token was also tested after its permissions were updated. No model calls, new native Worker CPU measurements, bucket writes, deployment or frontend modifications are part of this verification. Frozen offline scenarios validate orchestration and arithmetic; they do not establish real model quality, real-page completion, or native CPU cost.

Existing historical fixture inputs and rubric-v1 replay are preserved unchanged. The new engine's report metadata changes to `2.1.0`; the regression against the frozen `2.0.0` complete report explicitly expects only that metadata difference. Historical fixture replay is distinct from permanent storage of every public audit: individual page/profile/facts snapshots expire after 24 hours by design.

Local read-only page preparation on November 17 found Scarpa's boot response could prepare a category request without the prior T-shirt keyword gate. Faherty's shorts response reached the 1 MiB capture limit, so full inspection remains unproven. Kokatat returned HTTP 200 and its page title, but the local parser produced no usable product-region blocks; category preparation therefore lacked source evidence. No LLM was invoked for these checks. These outcomes do not constitute passing live model calibration or complete real-page reports.
