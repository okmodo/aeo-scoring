---
type: index
status: current
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/AGENTS.md"
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/contracts/v1/README.md"
---

# Start Here

AEO Scoring audits public product pages and publishes scored checks, evidence, coverage, and fixes. Start by checking the branch and commit you are working from, then read the [repository policy](../AGENTS.md) and [repository handoff](04%20Operations/Repository%20handoff.md). The [[AEO Scoring Project Specification|project specification]] records the original product decisions. Use the versioned source and tests below for current behavior and the deployment record for the last recorded release.

## Find the right starting point

| Task | Where to start |
| --- | --- |
| Product scope, rubric intent, or report experience | [Project specification](AEO%20Scoring%20Project%20Specification.md) and [current 24-check rubric](01%20Specification/AEO%20Scoring%20Rubric%20-%2024%20Checks.md) |
| Scoring, assessment, or calibration | [Implementation index](03%20Implementation/Implementation.md), [scoring engine](../backend/scoring.mjs), [current rubric](../config/rubric.v3.mjs), and [research index](02%20Research/Research.md) |
| API, frontend report, or audit status | [Audit API and examples](../contracts/v1/README.md), [shared validator](../contracts/report-contract.mjs), and [frontend report model](../src/live-report/model.ts) |
| Retrieval, queue progress, or result publication | [Browser product retrieval](03%20Implementation/Browser%20product%20retrieval.md), [queued audit checkpoints](03%20Implementation/Queued%20audit%20checkpoints.md), and [component publication tests](../backend/component-publication.test.mjs) |
| Authorization, usage limits, or release | [Operations index](04%20Operations/Operations.md), [included-allowance policy](04%20Operations/Included-allowance%20operating%20policy.md), [production release runbook](04%20Operations/Production%20releases%20from%20main.md), and [recorded deployment metadata](../config/deployed-releases.json) |
| A decision, PR, or evaluation record | [GitHub snapshot](06%20GitHub/GitHub%20Snapshot.md), [open decisions](05%20Decisions/AEO%20Open%20Decisions.md), [evaluation process](../evals/PROCESS.md), and the relevant change directory under [committed evaluation records](../evals/changes) |

## Scoring and report status

The current code selects rubric 3.0.0. Its report groups 24 checks and uses fixed maxima of 100 overall, 40 for Structure, and 60 for Content. Versioned catalogs support older reports. The [report-contract tests](../test/report-contract.test.mjs) verify frozen v3 totals, unresolved checks, and rejection of inconsistent wire values. The [component publication tests](../backend/component-publication.test.mjs) verify persistence and earned points with local SQLite. See [[03 Implementation/Shared audit report contract|Shared audit report contract]].

The local queued review can explicitly select rubric 4.0.0. The review runs with a frozen product page and simulated model responses. [Rubric changes and review entry point](../contracts/v1/README.md#rubric-400)

- `incomplete` is terminal and has a report with unresolved checks and coverage. A v3 report with `scoreBasis: "earned_points"` includes a score when at least one component was measured, including a measured zero. With no measured components, the score is null. Older incomplete reports without that basis have a null score.
- Failed retrieval can return terminal `unable_to_assess` with a safe error and a null report. `pending` has neither a report nor an error. Polling HTTP 200 means the assessment resource was retrieved. Read its status to determine the audit outcome. [Audit API contract](../contracts/v1/README.md) · [Service behavior](../backend/service.mjs)

## Cloudflare authorization

Workers Paid authorization covers the $5 monthly subscription and included usage. Apply the shared-account 60% operating limits in the policy, the 1,000 ms CPU cap, and conservative reservations before audit work. The November 11 decision permits sampled and delayed account analytics estimates for admission. Collection failure or exhausted allocation denies admission. Paid integrations, add-ons, prepaid credits, and overages require separate authorization. The configured 50,000-neuron daily ceiling would exceed the documented 10,000 included neurons per UTC day. It remains a proposal and needs explicit rollout and billing authorization. Check the source, bindings, and live deployment records before an authorized release. [[04 Operations/Included-allowance operating policy|Included-allowance operating policy]] · [Enforced allowance policy](../backend/allowance-policy.mjs) · [Proposed AI ceiling](../config/workers-ai-allowance.json)

## PR evidence

Follow the committed-plan, evaluation, handoff, and independent review process for every PR. The change directory under `evals/changes/<id>/` holds the plan, source-bound `run.json`, `trace.jsonl`, and `handoff.json`, plus `exit-result.json` when required. Local command outputs are under `reports/`. On GitHub, open the relevant PR’s **Checks** tab and follow **PR evaluation** to the workflow run and its logs. The run’s **Artifacts** section holds the hosted evaluation bundle for seven days. The PR description also has fields for the change ID, evidence, and hosted artifact. Verify GitHub’s check result for the PR contents under review. [Evaluation process](../evals/PROCESS.md) · [Workflow](../.github/workflows/pr-evaluation.yml) · [PR template](../.github/pull_request_template.md)

## Keep project context current

Update the affected atomic note in the same PR as a behavior, policy, or architecture change. Record its status, sources, and last verified date. Link older guidance to its replacement. Check GitHub for live status. Use the [[06 GitHub/GitHub Snapshot|GitHub snapshot]] to locate historical runs and [[03 Implementation/AEO Repository References|repository references]] to find canonical source documents and evaluation evidence.
