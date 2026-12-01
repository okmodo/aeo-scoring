---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-cpu-runtime-correction.md"
---


# CPU benchmark runtime correction protocol — 2026-11-05

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

The first approved benchmark attempt used the reviewed bundle and stopped after one authenticated small request returned HTTP 404 “Not found” at 21:51:39.304 UTC (244 ms); the D1 permit balance remained 30. No later workload was attempted. The [original observation](../../evals/changes/phase-2-closure/cpu-initial-observation.json) is retained. The leading hypothesis is that the Cloudflare runtime supplies an empty `ReadableStream` for a bodyless POST while the original handler rejected any non-null body. This is not yet proven by a runtime trace; do not turn the failed attempt into a successful measurement.

Before any corrected run, amend the handler to authenticate first and accept only a body whose first read returns `done: true`; reject and cancel any non-empty stream without buffering it. Add a regression using an empty `ReadableStream` and a non-empty stream. Rebuild the exact corrected bundle, have an independent reviewer inspect the source and digest, and run fresh source-bound evaluation and hosted CI before deployment. No silent replay or automatic retry is authorized.

The original HTTP attempt counts against the 30-request total even though no D1 permit was consumed. A separately reviewed corrected run may attempt at most 29 further authenticated HTTP requests: eight small, ten medium, ten large and one oversized-error case, with the same stop-on-first CPU-limit, quota, non-success or 5xx rule. Record actual attempted counts, outcomes and all failures. Keep the original isolated database, its original expiry and remaining permits; do not extend, reset or replenish them. The total bounds coordinator requests, not unsolicited traffic or account-wide spend. If the unchanged expiry or review timing prevents the run, report it as unmeasured rather than changing the budget. No existing pre-project resources may be changed.

The full production feasibility protocol remains unchanged and cannot be passed by this diagnostic sample or aggregate metrics. Preserve initial and corrected observations separately, and report missing CPU and quota data as unknown.

The independently reviewed corrected Worker bundle SHA-256 is `eb7968d0474a1e84edfbf96cb91b000d650aa201d7ad7f8bba290da8c423169e`; the static index remains `6f8747a193ae48994995fca44958c4b2f962d0d8cb87e60f929661363a8d4e67`. This replaces the original bundle only for the separately reviewed corrected run. The platform controls first-read chunk size and stream timing; authentication precedes reading and the code does not accumulate body bytes.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-cpu-runtime-correction.md)
