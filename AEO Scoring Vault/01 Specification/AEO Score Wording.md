---
type: reference
status: current
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/contracts/catalog.v3.json"
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/src/live-report/LiveReport.tsx"
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/src/live-report/test-copy.ts"
---

# AEO Score Wording

The versioned catalog defines customer-facing check names and descriptions. The [report UI](../../src/live-report/LiveReport.tsx) selects the headline label and the [test copy helper](../../src/live-report/test-copy.ts) interprets verified row outcomes.

| Label | Meaning |
| --- | --- |
| Earned score | Verified points under earned-points scoring. Coverage can still be incomplete. |
| Total score | Overall score for a complete report using a final score basis. |
| Points so far | The verified subtotal while a headline score is unavailable. |
| Overall | The combined structure and content points. |
| Website Structure / Product Content | Pillar totals out of 40 and 60. |
| Pass / Fail | A measured full-credit result passes. A measured result below full credit fails and can have partial points. |
| Not completed / Not applicable | The audit lacked enough evidence or verified that the check was excluded, respectively. |

The local wording review supplied plain-language full-credit guidance for all 24 tests. The adopted descriptions in the [[01 Specification/AEO Scoring Rubric - 24 Checks|group notes]] come from the [catalog](../../contracts/catalog.v3.json). The draft used a slightly different `llms.txt` description. Use the catalog wording for exact customer copy.

Related · [[01 Specification/AEO Incomplete Assessments and Earned Points]] · [[06 GitHub/Pull Requests/PR 69|PR #69]]

[[Start Here]]
