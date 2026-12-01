---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#replaying-without-deployment"
---


# Replaying without deployment — Product extraction and scoring engine

[[03 Implementation/Product extraction and scoring engine|Product extraction and scoring engine]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#replaying-without-deployment)

After installing the root and backend locked dependencies, run:

```sh
node backend/replay-engine.mjs backend/fixtures/complete-engine/complete-shirt.html https://shop.example/products/everyday-tshirt --support backend/fixtures/complete-engine/support.json --judgments backend/fixtures/complete-engine/reviewed-judgments.json
```

Omit `--judgments` for deterministic evidence only. The command compiles a local-only worker, runs workerd and prints a bounded summary. `--output <path>` explicitly saves extracted test evidence and the report. It makes no merchant, model, database or deployment requests. A local loopback listener is required. This is a test harness, never a public API entry point.
