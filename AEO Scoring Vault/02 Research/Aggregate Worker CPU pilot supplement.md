---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-cpu-aggregate-pilot.md"
---


# Aggregate Worker CPU pilot supplement

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

Frozen before CPU outcomes. The separate [full protocol](Phase%202%20closure%20experiment%20protocol.md) is unchanged: its per-request and maximum gate remains unmet if only aggregate quantiles are available. This supplement allows a bounded diagnostic observation for the constrained architecture pilot; it is not a production feasibility pass.

After independent review and explicit owner authorization, use only a newly isolated Pages benchmark with fixed synthetic small, medium and near-limit workloads and an error case. Authenticate with a secret, enforce a fixed expiry and an atomic global maximum of 30 permits through a new isolated D1 database. Do not modify any pre-existing Cloudflare resource or enable a Workers subdomain. No arbitrary input, network fetching or paid resources. Verify free plan and available headroom as far as possible; if unavailable, report unknown. Delete only newly created pilot resources after capturing measurements and owner coordination. No cloud calls in CI.

Use at most 30 total requests across the fixed classes, in separately identified time windows per class where practical. Query Cloudflare Analytics for script/time-window CPU quantiles (median, p95 and p99 in microseconds), request counts and errors, preserving the exact query, windows, identifiers and accounting limitations. If per-request data or maximum is unavailable, say so. Aggregate quantiles may reflect other traffic, delayed sampling or window overlap; prevent or report those limitations. Ten or fewer observations in a class do not support a reliable p95, and the reported quantile is diagnostic only. Retain failures and missing analytics, never infer per-request maxima from a p99 or substitute elapsed time for CPU. Report actual resource counts, calls and measured usage without inventing costs.

A successful pilot may inform constrained design but does not satisfy the unchanged 30 successful requests per workload, per-invocation maximum, or full free-tier headroom gates. Those remain inconclusive without the required evidence.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-cpu-aggregate-pilot.md)

## Frozen request allocation and inputs

[[02 Research/Aggregate Worker CPU pilot supplement/Frozen request allocation and inputs|Open note]]
