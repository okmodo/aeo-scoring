---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#assessment-rules"
---


# Assessment rules — Product extraction and scoring engine

[[03 Implementation/Product extraction and scoring engine|Product extraction and scoring engine]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#assessment-rules)

The content-judge details below document the earlier, disabled approach. The current experimental source-bound fact path and its unresolved validation are described in [Source-bound content facts and runtime validation](../Source-bound%20content%20facts%20and%20runtime%20validation.md).

The configured rubric remains Structure /40 and Content /60. All 40 check IDs have an assessment path. `config/categories.v1.2.json` retains the three existing templates and adds explicit editorial templates for handbags and personal flotation devices. Category inference requires a recognizable product heading. Unsupported categories remain incomplete.

Initial source HTML and supported JSON-LD provide deterministic observations. A completed parse does not prove that every unfamiliar sentence is irrelevant. Unrecognized semantic representations remain unknown instead of becoming zero-point deductions. The content judge receives the full and partial anchors, category attributes and questions, product context, parsed price roles and selected controls, and bounded source excerpts. It returns individual judgments rather than scores. C2 and C4 averages and all numerical points are calculated by application code.

The proposed semantic model is `@cf/openai/gpt-oss-120b`, pinned rather than automatically substituted. The request uses the Responses API with low reasoning and structured output, at most 3,072 output tokens, no streaming and no retries. Evidence input is capped at 24 KiB and the complete request is bounded. The transport asks for canonical observation IDs instead of generated quotations, then maps those IDs back to original text and source locations. Complete-scope exclusions record a derived absence inspection rather than pretending absence is a quoted sentence. Exact source IDs and passages, policy scope, category conditions, full-price currency/context and comparable consistency quotations are checked before findings can reach scoring. Those checks establish provenance and structural constraints. Model interpretation still requires calibration; they do not prove semantic truth or independently verify merchant claims.

The live calibration record is in `evals/changes/complete-scoring-engine/calibration-review.md`. Semantic scoring is disabled by `SEMANTIC_CALIBRATION_APPROVED = false` until an independent review establishes an acceptable calibration. An AI binding alone cannot enable it. The release status must follow the actual calibration outcome. A failed or unavailable judge leaves unresolved checks unmeasured. It must never manufacture a numerical final score.
