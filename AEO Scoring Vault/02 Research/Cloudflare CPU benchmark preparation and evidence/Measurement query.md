---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md#measurement-query"
---


# Measurement query — Cloudflare CPU benchmark: preparation and evidence

[[02 Research/Cloudflare CPU benchmark preparation and evidence|Cloudflare CPU benchmark: preparation and evidence]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md#measurement-query)

Use `POST https://api.cloudflare.com/client/v4/graphql` with an authenticated request and the exact account, returned script identity, and UTC window. Example query, after substituting values through GraphQL variables:

```graphql
query Cpu($account: string!, $script: string!, $start: Time!, $end: Time!) {
  viewer {
    accounts(filter: {accountTag: $account}) {
      pagesFunctionsInvocationsAdaptiveGroups(
        limit: 100
        filter: {scriptName: $script, datetime_geq: $start, datetime_lt: $end}
      ) {
        dimensions { scriptName status }
        sum { requests errors wallTime }
        quantiles { cpuTimeP50 cpuTimeP95 cpuTimeP99 }
      }
    }
  }
}
```

Validate variables and script identity with a read-only query before interpreting results. Grouping does not expose a workload or request-path dimension; use nonoverlapping recorded windows for each workload, and verify aggregation and data arrival rather than mixing classes. A sparse adaptive dataset and its quantiles cannot establish individual request values, maxima, cold/warm identity, or a 30-request success count without corroboration. Report missing, delayed, sampled, ambiguous or unmatched data as inconclusive. Record response status and client wall time separately; wall time includes waiting and is not CPU time. Do not infer remaining shared quotas from an empty dataset or a single user's locally tracked usage.

The pilot requires per-request Cloudflare CPU, which the aggregate query cannot provide. Cloudflare documents CPU time in Workers invocation logs, but Pages Functions documentation describes streaming logs that are not stored. Verify before deployment whether the specific Pages runtime yields per-invocation CPU in an accessible Free-plan log stream; otherwise the pilot's CPU evidence is unavailable. Tail Workers require a Paid or Enterprise plan and are outside this project's boundary. See [CPU in invocation logs](https://developers.cloudflare.com/changelog/post/2025-04-09-workers-timing/), [Pages Functions logging](https://developers.cloudflare.com/pages/functions/debugging-and-logging/), and [Tail Workers eligibility](https://developers.cloudflare.com/workers/observability/logs/tail-workers/).

Cloudflare references: [Pages deployment API](https://developers.cloudflare.com/api/resources/pages/subresources/projects/subresources/deployments/methods/create/), [GraphQL Workers metrics](https://developers.cloudflare.com/analytics/graphql-api/tutorials/querying-workers-metrics/), [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), and [Browser Run session API](https://developers.cloudflare.com/api/resources/browser_rendering/subresources/devtools/subresources/session/).

For this pilot, Cloudflare rejected two initial new Pages project creation attempts because `fail_open` differed between production and preview (HTTP 400, code 8000066). A new isolated project was accepted only after both environments specified `fail_open: false`. Do not change any pre-existing project to address this requirement. The original deployed benchmark then returned 404 on its first small request; see the [runtime correction protocol](../CPU%20benchmark%20runtime%20correction%20protocol%20%E2%80%94%202026-11-05.md) before any separately reviewed corrected run. The original attempt remains within the 30-request coordinator cap.
