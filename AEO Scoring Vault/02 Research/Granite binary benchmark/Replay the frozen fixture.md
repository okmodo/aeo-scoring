---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md#replay-the-frozen-fixture"
---


# Replay the frozen fixture — Granite binary benchmark

[[02 Research/Granite binary benchmark|Granite binary benchmark]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md#replay-the-frozen-fixture)

```sh
npm run test:granite-binary
node scripts/granite-binary-benchmark.mjs offline evals/fixtures/granite-binary-harness.json /tmp/granite-binary-fixture-result.json
```

Use a new output path. The CLI creates the file with owner-only permissions and declines to overwrite an existing result. The synthetic fixture covers grounded passes, unsupported stock status, and a zero supported by a complete shipping-policy inspection.
