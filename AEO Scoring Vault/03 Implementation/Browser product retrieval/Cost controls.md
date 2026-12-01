---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#cost-controls"
---


# Cost controls — Browser product retrieval

[[03 Implementation/Browser product retrieval|Browser product retrieval]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#cost-controls)

Keep Worker CPU configured at 1,000 ms and every existing account operating allowance at 60%. Workers Paid includes 10 browser hours per month: the browser-time ceiling is 21,600,000 ms (6 hours). The included concurrency allowance is a monthly average of daily peaks of 10; our operating ceiling is 6. One unsettled project lease serializes project browser launches.

Before launch, reserve 3,720,000 ms (62 minutes), including cleanup contingency. Application capture times out at 20 seconds, attempts bounded forced close and verifies the provider's session history before releasing the hold. The hourly watchdog closes only session IDs persisted in this project's leases. Unknown acquisition, closure or usage remains held and blocks another project launch. A lease proven never to have started may be canceled; a started lease without an ID cannot be assumed unused.

Cloudflare's keep-alive timeout is an idle timeout, not a hard session lifetime. The user accepted application timeout, forced close, holds and watchdog with the existing analytics limitations. These controls do not establish an absolute provider billing cap or guaranteed termination during a provider outage.

Browser analytics use the account-wide browser-time dataset over a conservative rolling 31 days, not only sessions created by this Worker. Concurrency admission uses a deliberately conservative daily-presence bound: twice the represented session count, plus total duration rounded up to days, plus 28 units per active or newly proposed session, against 168 units (6 × 28). This can reject work far earlier than the browser-hours allowance. Sampled data, reporting delay, event-time attribution and simultaneous outside-account work remain limitations. Local completed-session anchors avoid adding the same measured work to reservations again; unknown holds remain charged.

The existing ledger settles conservative Worker CPU reservations rather than measuring per-invocation CPU. A minute cron would charge 89.28 million ms over 31 days, exceeding the 18 million ms operating allocation. An hourly watchdog charges 1.488 million ms; hourly snapshot cleanup has a separate reservation. The 62-minute browser hold covers the next hourly cleanup attempt, not a guaranteed provider lifetime.
