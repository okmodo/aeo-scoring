---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#proposed-additive-service-contract"
---


# Proposed additive service contract — Retained AI pipeline

[[03 Implementation/Retained AI pipeline|Retained AI pipeline]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#proposed-additive-service-contract)

Existing `/api/v1/audits` submission and status response fields and status meanings are preserved. Rubric remains `2.0.0`; engine becomes `2.1.0`. Cache identity includes the engine and `retained-ai-1` pipeline so older reports cannot masquerade as newly processed results. The backend owns these additions. Frontend presentation and shared `contracts/` modules remain owned by the frontend/integration chat and have not been edited.

`report.category` and `report.coverage.category` may contain an open identifier such as `open:hiking-shorts`. This is a generated label identifier, not a closed vocabulary or an industry certification. Optional `report.coverage.categoryAssessment` contains `version`, human-readable `label`, `profileId`, and exact source `evidence` references (`sourceId`, `quote`, `url`, `location`). Optional `report.coverage.pipeline` contains `version: "retained-ai-1"` and an ordered `stages` array. Each stage has `stage` (`retrieval`, `snapshot`, `category`, `content`, `scoring`), `status` (`running`, `completed`, `failed`, `skipped`), `code` (stable safe diagnostic code), and `at` (Unix milliseconds). It never contains provider exceptions, credentials, or full downloaded pages. It is also saved privately in D1, including when retrieval produces no report.

For example, an ambiguous product produces the following diagnostic fragment within an incomplete report. The report still contains its measured checks and evidence, with `score: null`:

```json
{
  "status": "incomplete",
  "score": null,
  "coverage": {
    "pipeline": {
      "version": "retained-ai-1",
      "stages": [
        {"stage":"retrieval","status":"completed","code":"downloaded","at":1794873600000},
        {"stage":"snapshot","status":"completed","code":"snapshot_retained","at":1794873600010},
        {"stage":"category","status":"failed","code":"classification_ambiguous_category","at":1794873601000},
        {"stage":"content","status":"skipped","code":"category_unavailable","at":1794873601000},
        {"stage":"scoring","status":"completed","code":"report_incomplete","at":1794873601001}
      ]
    }
  }
}
```

A storage failure following successful retrieval yields `incomplete`, a null score, and `snapshot_unavailable`; it does not claim the merchant could not be retrieved. Retrieval failures remain `unable_to_assess` with no report or numerical score. Category preparation, budget admission, model execution, response validation and deadline failures retain distinct safe stage codes. Applicable checks without supported evidence remain unmeasured. Cached responses retain their original stage history and set the existing `cache.hit` field rather than rerunning the pipeline.
