---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#published-free-limits-and-constraints"
---


# Published free limits and constraints — Phase 2 Cloudflare feasibility — research, 2026-11-05

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05|Phase 2 Cloudflare feasibility — research, 2026-11-05]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#published-free-limits-and-constraints)

- Workers Free: 100,000 requests/day and 10 ms CPU per HTTP invocation; CPU excludes waiting for network requests. This is not a measurement of the scorer's parsing CPU, which must be measured. Free subrequests are limited to 50 external and 1,000 Cloudflare service subrequests per invocation. [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [subrequest clarification](https://developers.cloudflare.com/changelog/post/2026-02-11-subrequests-limit/).
- Workflows Free: 3,000 steps/day, 1 GB-month storage, 10 ms CPU per invocation, and requests shared with Workers. Check current billing details before use. [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/).
- Browser Run Free: 10 browser-minutes/day, three concurrent browsers; on Paid, excess duration can incur charges. REST `/markdown` is a plausible targeted fallback when raw HTTP extraction fails, not a default for every page. [Browser Run pricing](https://developers.cloudflare.com/browser-run/pricing/), [markdown endpoint](https://developers.cloudflare.com/browser-run/quick-actions/markdown-endpoint/).
- Workers AI Free: 10,000 neurons/day shared account-wide, reset 00:00 UTC; free plan operations fail when allowance is exhausted. Paid plan receives the same free allocation, then incurs charges. [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/).
