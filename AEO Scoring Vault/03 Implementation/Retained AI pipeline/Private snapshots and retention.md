---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#private-snapshots-and-retention"
---


# Private snapshots and retention — Retained AI pipeline

[[03 Implementation/Retained AI pipeline|Retained AI pipeline]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#private-snapshots-and-retention)

The bounded product response is captured as it passes through the same stream used for extraction. The cap is 1 MiB; a size- or time-limited response remains marked incomplete. Optional supporting pages are represented by their bounded extracted evidence in the snapshot, rather than separately retained HTML. The extracted snapshot and raw product bytes are separate private R2 Standard objects, with a D1 manifest keyed by audit ID. The manifest records their sizes and SHA-256 digests; reads verify both objects, their bounds and their integrity. Access must remain through the Worker binding, never a public bucket or public object URL.

The manifest is created before either object is written, and only becomes ready after both writes. The validated profile and facts are persisted in separate immutable private objects, with manifest claims before their writes. They share the snapshot expiry; profile is capped at 32 KiB and facts at 256 KiB. Reads verify each object’s size and digest before replay. A failed write leaves a pending manifest for cleanup. Reusing an audit ID cannot overwrite a previous manifest. Reads reject snapshots at or after 24 hours from creation, including when they expire during a read. Scheduled cleanup must invoke the bounded cleanup method under a separate Workers/D1 budget reservation; cleanup removes objects before the manifest and is safe to retry. It processes at most 100 manifests per call and stops on failure. The scheduler and private bucket binding must be configured before this feature is enabled.

A bucket lifecycle expiration rule is a fallback for orphaned objects, not a precise deletion guarantee. Cloudflare says expired objects are typically removed within 24 hours of their expiration time and may take longer. Physical deletion can therefore lag the 24-hour access cutoff, especially if cleanup or lifecycle processing is delayed. A one-day lifecycle rule must be configured separately; the code alone does not configure or verify it. See [R2 object lifecycles](https://developers.cloudflare.com/r2/buckets/object-lifecycles/).

Each write or read reserves conservative R2 usage before touching objects. A successful operation settles its reservation; failed or uncertain operations retain their reservation until reconciled. Standard R2 includes 10 GB-month, 1 million Class A operations and 10 million Class B operations per month; the shared 60% operating limits are 6 GB-month, 600,000 and 6 million respectively. The storage reservation uses the full object size conservatively, rather than assuming deletion will occur promptly. Delete operations are free according to [R2 pricing](https://developers.cloudflare.com/r2/pricing/); cleanup reserves Workers and D1 capacity separately and does not require R2 operation headroom. These are account-wide limits and application counters alone cannot guarantee billing safety.
