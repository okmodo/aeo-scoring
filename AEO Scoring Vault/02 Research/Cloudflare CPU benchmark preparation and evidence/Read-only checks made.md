---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md#read-only-checks-made"
---


# Read-only checks made — Cloudflare CPU benchmark: preparation and evidence

[[02 Research/Cloudflare CPU benchmark preparation and evidence|Cloudflare CPU benchmark: preparation and evidence]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md#read-only-checks-made)

On 2026-11-05, an authenticated Cloudflare GraphQL schema introspection found `AccountPagesFunctionsInvocationsAdaptiveGroupsQuantiles.cpuTimeP50`, `cpuTimeP95`, and `cpuTimeP99`, described by Cloudflare as microseconds. The dataset also exposes `scriptName`, `status`, time dimensions, request and error sums, and `wallTime`; its filter supports `scriptName`, `status`, `datetime_geq`, and `datetime_lt`. An account query spanning 2026-11-04 through 2026-11-06 returned an empty array without GraphQL errors. This verifies access and query shape, not that a new deployment will populate data or that small samples are unsampled. An account Browser Run session-list GET returned an empty list, which does not establish daily remaining browser time or include all Quick Action usage.
