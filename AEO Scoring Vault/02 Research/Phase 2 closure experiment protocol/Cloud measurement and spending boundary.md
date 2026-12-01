---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-closure-protocol.md#cloud-measurement-and-spending-boundary"
---


# Cloud measurement and spending boundary — Phase 2 closure experiment protocol

[[02 Research/Phase 2 closure experiment protocol|Phase 2 closure experiment protocol]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-closure-protocol.md#cloud-measurement-and-spending-boundary)

No deployment, model or browser calls before the account owner confirms an isolated free-tier budget and an independent reviewer checks the benchmark and plan. Never modify resources predating this project, enable a Workers subdomain, use paid services, or put cloud calls in CI. Any new benchmark must be isolated, protected, time-limited and accept only a fixed small set of built-in synthetic workloads; no arbitrary fetching or input, secrets, merchant data, or app UI changes. Coordinate resource creation, cleanup and request caps with the owner. Capture initial and final account-wide free-tier usage if available; unknown headroom is unknown. Establish exact run count and request caps before the run.

Measure actual Cloudflare-reported Worker CPU for cold and warm requests over small, median and near-limit synthetic snapshots, including error cases; record method, deployment identity, request count, response status, account-wide quota and timestamps. Report per-class median, p95, max, errors and sampling limitations. Do not infer Worker CPU from wall time or local Node CPU. A free-tier gate requires at least 30 successful measured requests per workload class, zero exceeded CPU limits, observed p95 CPU at most half the applicable free per-invocation CPU limit, no paid usage, and documented account-wide daily headroom sufficient for the proposed workload including competing usage and a 2x safety margin. Any missing metric, unavailable quota, unapproved resource, or insufficient sample is inconclusive. Browser and model quotas must be budgeted independently; Worker CPU alone is not end-to-end feasibility.
