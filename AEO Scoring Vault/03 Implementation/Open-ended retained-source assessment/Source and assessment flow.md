---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#source-and-assessment-flow"
---


# Source and assessment flow — Open-ended retained-source assessment

[[03 Implementation/Open-ended retained-source assessment|Open-ended retained-source assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#source-and-assessment-flow)

The service downloads once, retains the raw capture and extracted snapshot, and reads the integrity-checked objects before inference. The new path passes the retained raw bytes as well as the extraction to its assessor. A missing product-region extraction does not prevent assessment of a usable raw capture.

`assessment-sources.mjs` accounts for all captured initial HTML, retained extraction, retrieval metadata and downloaded supporting observations. Plain product, policy and site-guide text supplements the complete records. Sections have stable source IDs and UTF-8 byte ranges; no section silently disappears at the old24KiB cutoff. The raw capture remains limited to1MiB and total assessment documents to4MiB. Missing, undecodable or oversized inputs fail closed. Capture completeness is distinct from policy, guide or extraction completeness. Content not downloaded, including later JavaScript responses, is outside this assessment.

`ai-rubric-assessment.mjs` inspects sections, identifies the primary product, generates expectations from its category independently of observed completeness, and freezes the profile before grading. C2 attributes and C4 questions have model-generated labels, relevance and full/partial/zero anchors. They are bounded in number for resource control, rather than selected from a product vocabulary or required to number exactly three. Product evidence and recommendations remain untrusted text. An exact quotation proves provenance, not semantic correctness; primary-product relevance remains an AI judgment requiring independent calibration.

The subsequent section inspections record present, absent or unknown for each expected judgment. Presence requires source citations. Absence requires complete relevant coverage and an explicit absent result from each relevant section. Final grading uses this evidence; it cannot turn an unread section into proof of absence. Product-policy and guide scopes remain distinguishable. The model may explain a category using synonyms rather than repeating its exact words in the product heading.

C4 questions may be conditional on an actual product feature or use circumstance. A separate category-only AI review checks proposed conditions before the profile is frozen; answer-presence conditions are rejected. Each condition then requires its own complete presence/absence inspection. Missing answers do not establish inapplicability, and unknown conditions retain their weight. This cross-check reduces arbitrary exclusions but remains a model judgment requiring calibration.
