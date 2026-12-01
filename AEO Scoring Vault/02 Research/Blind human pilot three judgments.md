---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-human-pilot.md"
---


# Blind human pilot: three judgments

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

One human respondent answered three items after viewing the source excerpts below, without seeing agent expectations or AI outputs. The coordinator supplied the exact prompts and answers. The source is the [captured Under Armour Wordmark T-shirt](https://www.underarmour.com/en-us/p/ua_wordmark_mens_short_sleeve/1385068.html); raw capture SHA-256 `479358893165201b39f8d46968d85934f7a4e9d402121f189b65f04a0a9fee10`, captured 2026-11-05 21:23:23 UTC. The excerpts are short source quotations; the full page is not committed. Each item offered “Full credit”, “Partial credit”, and “Zero credit”. These are isolated judgments, not scores for the whole page.

1. **Prompt:** Human review 1/3 — For the captured Under Armour Wordmark T-shirt, the evidence says “60% Cotton/40% Polyester.” Grade composition evidence: Full = material and percentages complete; Partial = useful but incomplete; Zero = unsupported or incorrect. Assess this excerpt only, not the whole page.
   **Human:** Full credit. **Hidden agent expectation:** Full credit. **Agreement:** yes.
2. **Prompt:** Human review 2/3 — The selected care excerpt says only “Machine wash cold with like colors.” Grade this excerpt: Full requires washing and drying guidance; Partial means specific but incomplete care guidance; Zero means none or incorrect. Other parts of the page are outside this item.
   **Human:** Full credit. **Hidden agent expectation:** Partial credit. **Agreement:** no; disagreement is retained and unadjudicated.
3. **Prompt:** Human review 3/3 — The captured T-shirt’s selected fit is “Regular,” but an extraction proposes “Fitted” using a generic fit guide. Grade that proposed product-fit finding: Full = supported; Partial = ambiguous or incomplete; Zero = incorrect or unsupported.
   **Human:** Zero credit. **Hidden agent expectation:** Zero credit. **Agreement:** yes.

The human and agent matched on **2 of 3** judgments. This is one respondent and three selected items, not inter-rater reliability, a representative sample, or evidence of broad scoring accuracy. No adjudication has occurred. The third item judges support for a proposed finding, not the page's C2 score; the scoring contract assesses a confirmed material contradiction separately under C5.

The care prompt expressly required both washing and drying for full credit. The configured basic T-shirt anchor instead says “Specific regular washing and drying or other care instructions are given.” Its “or other care” wording can be read more broadly than the pilot's requirement. Thus this pilot prompt may be stricter than the actual anchor, and the disagreement cannot cleanly measure agreement on that anchor. No category rule or human answer has been changed. A future calibration should resolve the wording before blind labeling and preserve both individual judgments and adjudication.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-human-pilot.md)
