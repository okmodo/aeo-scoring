---
type: rule
status: current
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/contracts/v1/README.md"
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/contracts/report-contract.mjs"
---

# AEO Incomplete Assessments and Earned Points

Coverage and points answer different questions. If a supported product was retrieved but some applicable components remain unresolved, the audit can end with `incomplete`. A v3 report using `scoreBasis: "earned_points"` may show the verified score with incomplete coverage, including a measured zero. A report with zero measured components has a null score. Unmeasured and excluded components contribute no points to the fixed 40 and 60 pillar totals. Legacy and other score bases retain their own validation rules.

When retrieval fails terminally, the audit status is `unable_to_assess` with an error and no report or numerical score. The polling request can still succeed at the HTTP level. A truncated capture cannot establish absence without whatever further inspection a check requires.

[Wire contract](../../contracts/v1/README.md) · [Report validator](../../contracts/report-contract.mjs) · [Component publication test](../../backend/component-publication.test.mjs) · [[06 GitHub/Pull Requests/PR 73|PR #73]]

[[Start Here]]
