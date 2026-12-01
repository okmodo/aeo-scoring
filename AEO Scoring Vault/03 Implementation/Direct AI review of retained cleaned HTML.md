---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cleaned-html-ai.md"
---


# Direct AI review of retained cleaned HTML

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

A capture tagged `preprocessing.version=simplified-html-v1` and `representation=cleaned_rendered_html` may use its full retained HTML as model evidence after output bytes/hash and declared original capture reference validate; the source builder does not itself fetch or prove the original transformation. Snapshot-store R2 integrity/expiry checks remain required. This changes cleaned-HTML evidence eligibility deliberately: complete retained source bytes are distinct from the parser's bounded excerpts.

For this path, the source bundle contains all cleaned HTML sections and retrieval/support metadata; it omits duplicate parser excerpts and extraction JSON. `coverage.parserComplete` remains truthful and `coverage.visibility=unknown`. Model quotations must occur exactly in a verified source. Model instructions distinguish primary-product facts from recommendations, reviews, store inventory, hidden content and unselected variants. HTML does not prove computed visibility.

Unprocessed captures retain existing behavior. Missing/invalid preprocessing provenance, actual capture truncation, invalid UTF-8, source size/count bounds, budgets and deadlines still fail closed. Cleaned-artifact coverage does not establish completeness of original page facts. Absence-based zero credit, conditional exclusions and complete C5 inventories remain unmeasured for this path (`absenceComplete=false`). Unknown or omitted inspections cannot prove absence or conditional exclusions. Exact quotations establish occurrence, not computed visibility or primary-product relevance; missing enclosing context must be unknown. Rendered-only captures do not establish original-document S1/S2 checks. Rubric weights, technical caps and weighted-point calculation are unchanged.

Live verification uses only a short-lived, authenticated, one-shot inactive Worker version with the existing D1/R2/AI bindings. It fixes the audit ID and expected cleaned hash, preserves CPU1000 and all 60% admission guards, reads R2 without altering the audit/report, and returns private results. No production deployment or frontend change is authorized. A live timeout or budget refusal is an incomplete assessment, never a passing score.

November 20 isolated live result: the integrity-checked 218,948-byte capture prepared 30 sections and reached the actual Workers AI binding. Its first provider call had not returned when the existing inference wait expired. The result is assessment incomplete with no score; 629 neurons remain reserved for uncertain usage. The test version was deleted, production traffic remained on the existing release, and no snapshot/report was written. This removes the parser gate but is not a completed scoring or calibration claim. Actual per-invocation CPU telemetry was unavailable; the 1,000 ms version limit was independently read back.

Process disclosure: the first planning attempt on `codex/cleaned-html-ai` used an evaluator-invalid standalone test command (4b9de44). Its replacement/deletion attempt (ca39c00, implementation f6eb72f, evidence 9bbbc44) failed the immutable-plan gate. That branch remains intact. This branch adopts the reviewed change under explicit reuse plan 43a5a85 and reruns evaluation; it does not claim a valid plan preceded the original implementation work. No evaluator or branch protection was weakened.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cleaned-html-ai.md)
