---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#build-review-and-rollout"
---


# Build, review and rollout — Browser product retrieval

[[03 Implementation/Browser product retrieval|Browser product retrieval]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#build-review-and-rollout)

`npm run test:browser-build` installs backend-only pinned dependencies, bundles the real Worker with `@cloudflare/playwright` 1.3.6 and runs offline browser regressions. It makes no native browser or model calls. Root frontend dependencies and shared contracts are unchanged. Existing API statuses remain pending, complete, incomplete and unable_to_assess; browser retrieval failure has no numerical score.

Before activation: review and merge the PR; apply migrations 0006 and 0007 to the dedicated project D1 only; bind the existing private project R2 bucket and project browser; preserve the currently deployed secrets, frontend assets, observability and CPU limit; verify account usage and reserve a measured native validation budget. Validate binding session/history shapes, session closure visibility, browser egress behavior, retained replay, real product extraction and per-invocation CPU before enabling production browser traffic. No production rollout or native runtime validation is claimed by offline tests.

Primary references: [pricing](https://developers.cloudflare.com/browser-run/pricing/), [limits](https://developers.cloudflare.com/browser-run/limits/), [browser binding](https://developers.cloudflare.com/browser-run/reference/browser-binding-api/), [Playwright routing](https://playwright.dev/docs/network).
