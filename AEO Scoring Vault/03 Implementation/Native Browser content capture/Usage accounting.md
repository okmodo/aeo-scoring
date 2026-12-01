---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-api-content.md#usage-accounting"
---


# Usage accounting — Native Browser content capture

[[03 Implementation/Native Browser content capture|Native Browser content capture]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-api-content.md#usage-accounting)

Quick Actions bill browser hours; they do not consume Browser Sessions concurrency. Admission uses the same account-wide 60% operating limit (21,600,000 browser milliseconds), current available account analytics, and a conservative 62-minute reservation. Only one unresolved capture is admitted at a time. Legacy unresolved session reservations also block admission, and a database interlock prevents old and new capture paths from racing.

Only the provider response's outer `X-Browser-Ms-Used` header settles that reservation. Origin headers inside `meta` cannot settle it. Missing, malformed or unavailable usage evidence leaves the hold intact. A valid zero is provider evidence, not a fallback. Settled actuals form a local floor against delayed analytics; actuals and already accounted reservations are not blindly added together. The accepted analytics sampling/reporting limitation remains. This is not a provider invoice hard cap.

The client waits at most 28 seconds. A late response may reconcile known usage but cannot trigger a late R2 write or extraction. This timeout cannot forcibly terminate provider work; uncertain usage remains reserved. The Worker CPU cap remains 1,000 ms, and all other service guards remain enabled.
