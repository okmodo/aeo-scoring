---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#verification-and-release-boundaries"
---


# Verification and release boundaries — Product extraction and scoring engine

[[03 Implementation/Product extraction and scoring engine|Product extraction and scoring engine]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#verification-and-release-boundaries)

Frozen synthetic HTML, extracted evidence and response cases live in `backend/fixtures/complete-engine`. Native-runtime replay uses `backend/engine-runtime-worker.mjs` as a local-only entry point. It has no deployment configuration and no production bindings. The Kokatat replay uses a captured public HTML document stored outside the repository; full merchant HTML and embedded session data are not committed.

Local workerd replay verifies native callbacks and the real product extraction. It does not measure production CPU time. A production-like Free CPU measurement remains a release check; source-only architecture and smaller parser overhead are not proof of the 10 ms request CPU ceiling. No Cloudflare service is deployed by these tests or ordinary CI.

References: [HTMLRewriter](https://developers.cloudflare.com/workers/runtime-apis/html-rewriter/), [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/), [JSON mode](https://developers.cloudflare.com/workers-ai/features/json-mode/), [structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).
