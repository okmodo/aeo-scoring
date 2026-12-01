---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#evidence-pipeline"
---


# Evidence pipeline — Product extraction and scoring engine

[[03 Implementation/Product extraction and scoring engine|Product extraction and scoring engine]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/complete-scoring-engine.md#evidence-pipeline)

The isolated public Worker uses its existing public-only egress and validates every product redirect. Retrieval shares an eight-second deadline. Product HTML streams through Cloudflare's native HTMLRewriter with a 1 MiB input limit. The accumulator selects a main or explicit product region and excludes hidden ancestors, script state, navigation, related products and templates. It retains bounded paragraphs, leaf text, headings, images, links, selected controls and explicitly marked current/previous prices. CSS-dependent visibility remains unknown. Neither a stylesheet nor an executable script alone makes otherwise readable HTML unusable.

The native accumulator retains at most 300 observations per collection, 8,192 characters per retained text item, 262,144 retained text characters, 30,000 elements and depth 200. Reaching a relevant bound withholds absence findings. JSON-LD has separate 131,072-character per-script and 262,144-character aggregate allowances, up to 100 retained scripts. Malformed JSON is never repaired into evidence. Supported product microdata can contribute structured records; unsupported or incomplete structured representations prevent an absence conclusion.

Robots is optional evidence and discovery input, never permission to audit. Its request is capped at 64 KiB and 500 ms. Sitemap inspection uses at most two same-origin requests, 32 KiB each, within 750 ms. Three fixed guide probes share 500 ms and 8 KiB per file. At most two same-origin linked shipping/returns pages share 750 ms and 1 MiB per response. Supporting requests do not follow redirects or execute instructions. Missing default files, failed requests, unfinished sitemap indexes and verified listings remain distinct observations.
