---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md#failure-and-recovery"
---


# Failure and recovery — Production releases from main

[[04 Operations/Production releases from main|Production releases from main]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md#failure-and-recovery)

- Missing credentials or unexpected deployment scope stops the release. Add or renew credentials in the restricted environment, then rerun the failed workflow for the current main commit.
- If the Worker succeeds and Pages fails, a rerun reads both active commits and skips the Worker at the same source. If a newer PR merged, use the current main workflow. Check both live versions before deciding whether a rollback is needed.
- A Worker schema, migration or deployment config change triggers a release stop. Coordinate migration and configuration changes with the operator, verify the resulting live state, and release the reviewed main commit through a separate authorized procedure. The automated workflow makes no migration, configuration, Queue consumer, or scheduling writes.
- Rollback is an operator action. Use the recorded prior version or deployment and check compatibility with the current D1 schema before rollback. A rollback does not restore database rows, objects or messages.

No paid model calls are made by the workflow. The Worker release preserves the 1,000 ms CPU cap and existing admission safeguards. Use the [repository handoff](../Repository%20handoff.md) for current storage, runtime limits and archived release provenance.

[GitHub Actions triggers](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) · [Cloudflare Workers deployment permissions](https://developers.cloudflare.com/workers/authorization/workers/) · [Cloudflare Pages CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)
