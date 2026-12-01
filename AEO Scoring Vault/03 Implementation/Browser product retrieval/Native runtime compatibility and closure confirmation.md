---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#native-runtime-compatibility-and-closure-confirmation"
---


# Native runtime compatibility and closure confirmation — Browser product retrieval

[[03 Implementation/Browser product retrieval|Browser product retrieval]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#native-runtime-compatibility-and-closure-confirmation)

With compatibility date `2026-11-05`, enable `new_module_registry` alongside `nodejs_compat`: the pinned browser SDK initializes Node `createRequire(import.meta.url)`. The legacy registry supplies no module URL. Native staging verified that enabling the documented registry flag loads the SDK and permits read-only sessions/history operations. Preserve the existing public Worker configuration and bindings when applying this flag.

A browser close acknowledgement can precede visibility of its completed session record. Closure confirmation therefore samples the observation clock after the history response, and retries only a missing record within one three-second deadline. Malformed, duplicate or future records fail closed. Settlement validates against a fresh post-verification clock and records the verified observation time. The 20-second capture deadline and two-second close wait remain; unknown usage stays held. Cleanup failure preserves the original capture exception internally with an allowlisted cleanup code, while public responses retain their safe existing messages.

Blocked non-GET side effects are classified without forwarding them. Navigation attempts fail closed; beacons are aborted without invalidating the captured product; other non-navigation non-GET requests make coverage incomplete because they may carry product data. Only aggregate method, resource type and counts are retained. A completed session record whose end time is ahead of the Worker clock can be rechecked within the same three-second deadline; it is never accepted while its timestamp remains in the future.
