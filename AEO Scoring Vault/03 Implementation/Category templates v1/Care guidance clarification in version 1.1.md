---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#care-guidance-clarification-in-version-11"
---


# Care guidance clarification in version 1.1 — Category templates v1

[[03 Implementation/Category templates v1|Category templates v1]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/category-templates.md#care-guidance-clarification-in-version-11)

The user clarified during the phase 2 pilot that **specific applicable care is sufficient**. The separately versioned [`categories.v1.1.json`](../../../config/categories.v1.1.json) implements that decision for the basic T-shirt care full-credit anchor: specific applicable washing guidance alone can qualify, and washing plus drying is not a universal checklist. Partial remains for useful information with materially incomplete required scope or selected-variant association; zero remains for absent, generic or independently unusable information. The weights and all other category rules are unchanged.

The original [`categories.v1.json`](../../../config/categories.v1.json), its consumers and frozen expectations remain unchanged. Version 1.1 is an explicit opt-in policy artifact; this clarification does not silently switch the existing reference harness or preview, or retroactively change past scores. The original blind pilot's wash-and-dry prompt and its disagreement are preserved in the [human pilot record](../../02%20Research/Blind%20human%20pilot%20three%20judgments.md). Those results cannot be reinterpreted as agreement under the later clarified wording.
