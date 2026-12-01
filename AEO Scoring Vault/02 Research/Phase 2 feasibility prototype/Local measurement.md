---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-feasibility.md#local-measurement"
---


# Local measurement — Phase 2 feasibility prototype

[[02 Research/Phase 2 feasibility prototype|Phase 2 feasibility prototype]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-feasibility.md#local-measurement)

On 2026-11-05, `node scripts/feasibility-benchmark.mjs` on macOS arm64 Apple M4, Node v25.9.0: 100 warmups and 1,000 inspections of four 26–177 byte synthetic pages yielded median/p95/max elapsed 0.010/0.029/0.334 ms and process CPU 0.010/0.130/1.571 ms. This tiny, warm local run is not representative of full pages, rendering, network, cold starts or Cloudflare's accounting; Node 25 also differs from the project's Node 24 CI runtime. Repeat the command for a new observation, not a fixed threshold.

The synthetic expected outcomes were written independently as fixture assertions and are not representative accuracy estimates. Three indexed-source examples provide limited rubric anchors, not extractor inputs or ground truth; robots checks did not establish permission to fetch those pages. Before advancing, obtain permitted representative raw/rendered snapshots, independent human labels, reliable agreement measures, and bounded live Cloudflare CPU/browser/model measurements on an account confirmed free. Establish a go/no-go against actual workloads and quota contention; discuss scope if limits cannot support it.
