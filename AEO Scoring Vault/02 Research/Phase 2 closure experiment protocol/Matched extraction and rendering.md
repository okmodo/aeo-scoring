---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-closure-protocol.md#matched-extraction-and-rendering"
---


# Matched extraction and rendering — Phase 2 closure experiment protocol

[[02 Research/Phase 2 closure experiment protocol|Phase 2 closure experiment protocol]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-closure-protocol.md#matched-extraction-and-rendering)

Target at least 12 independently sourced, permitted product pages from at least six distinct merchant domains, with a mix of server-rendered and client-rendered pages, variants, structured data and missing/conflicting fields. Selection must precede extraction results; record exclusions, access failures and the denominator. Respect robots and site access restrictions, do not bypass challenges, and limit stored material to short public excerpts needed for each assertion. Do not commit full copyrighted HTML. Keep synthetic cases separate and never use controlled pages as evidence of merchant accuracy. For each eligible page record URL, time, retrieval method, permission/access basis, raw and rendered input identifiers/hashes, and short source excerpts with locations. The labels must refer to the actual same raw or rendered input the extractor receives, not search snippets or a different page version. If matching inputs cannot be retained, report that reproducibility limitation and do not count the case as a reproducible accuracy result.

Before seeing extractor outputs, two independent human raters label each input for visible product name, description, price and currency where observable within the documented supported scope, including ambiguity and inaccessible/unknown. Preserve individual labels, disagreements and evidence locations; adjudicate without deleting originals. Report agreement and confusion counts by field and method. A positive extraction must match an independently supported value and location; missing or incomplete inputs are unknown, not negatives. Report precision and recall with numerators and denominators, per-field breakdown, coverage failures and page-level cluster bootstrap 95% intervals if sample permits. The minimum gate is at least 12 pages, six domains, two independent raters, at least 90% positive precision and 85% recall overall and for each field with at least ten eligible positives, no unsupported extraction treated as truth, and no unresolved critical provenance or access violations. Smaller field samples are inconclusive, not a pass. This convenience sample cannot establish broad merchant accuracy.

For each same-page raw/rendered pair, report exact changes in independently observable fields and the number of unavailable or failed pairs. Rendering necessity or prevalence cannot be inferred from synthetic examples or selected pages alone.
