---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md#runtime-ownership"
---


# Runtime ownership — Shared prepared data and a single model timeout

[[03 Implementation/Shared prepared data and a single model timeout|Shared prepared data and a single model timeout]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md#runtime-ownership)

The private RPC assessment method keeps its result promise active and registers that work with `waitUntil()`. This allows checkpoint persistence to continue when its caller ends. The existing preparation notification remains asynchronous and the eight-hop continuation bound remains unchanged. No public execution route, new service or paid product is added.

Cloudflare documents a 30-second post-response extension and cancellation when an RPC caller's execution context ends. Those platform rules are separate from the application model timeout. References: [Worker limits](https://developers.cloudflare.com/workers/platform/limits/), [RPC lifecycle](https://developers.cloudflare.com/workers/runtime-apis/rpc/lifecycle/).
