---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#reduction-and-preservation"
---


# Reduction and preservation — Automatic retained HTML preprocessing

[[03 Implementation/Automatic retained HTML preprocessing|Automatic retained HTML preprocessing]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#reduction-and-preservation)

The cleaner removes non-JSON scripts, style elements, stylesheet links, comments, ordinary presentation attributes, recognized event handlers and SVG geometry/plain paint. It preserves JSON-LD and other JSON script bodies, text/headings/tables, links, form values and selection state, image descriptions, accessibility labels, IDs and references. It retains common hidden/context class or style markers and URL references. It does not execute JavaScript, follow links, determine computed visibility or invent product categories/attributes. No 300-item limit determines cleaned-source coverage.

Cleaning does remove some contextual class/style information; class-based context preservation is heuristic. The complete original capture remains available. PR #47's `visibility=unknown`, `absenceComplete=false`, initial-document isolation and exact-quotation validation still apply. Cleaned content cannot establish exhaustive absence, conditional exclusions or complete claim inventories merely because its bytes were fully inspected.
