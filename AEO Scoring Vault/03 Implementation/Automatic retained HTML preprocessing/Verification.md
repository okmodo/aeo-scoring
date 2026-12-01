---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#verification"
---


# Verification — Automatic retained HTML preprocessing

[[03 Implementation/Automatic retained HTML preprocessing|Automatic retained HTML preprocessing]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#verification)

Frozen native fixtures cover semantic/JSON preservation, SVG labels/references, hidden/context markers, custom attributes, malformed nesting, invalid UTF-8, more than 300 blocks, output overflow and control-character stress. Real SQLite/in-memory R2 integration tests cover durable-readback ordering, reuse, tampering, expired reads, rejected oversized JSON, concurrent publication and cleanup. The named browser-build check installs the backend runtime and runs the native preprocessing tests; they do not silently skip.

A fresh-agent exit test uses only exported synthetic retained state and clean task files at the prepared-ready / inputs-absent boundary. It must continue input preparation without retrieval or preprocessing, and reject tampered or expired artifacts. Exact observations and replay commands are recorded with the evaluation evidence.

The private saved Faherty capture replay yielded 428,593 bytes from 1,353,581 bytes. The 250.9 ms local wall-time observation included runtime startup and serialization; it is not a Cloudflare CPU or peak-memory measurement. New native tests use production's compatibility date 2026-11-05. No live AI/browser request or Cloudflare write is part of this change. Production remains on its existing release, with 60% ceilings and 1,000 ms CPU cap unchanged. The previously observed model response deadline remains a separate unresolved issue.

The private Faherty comparison matched all non-script/style document text, 99 headings, 55 image source/description pairs, 368 links, 72 input/select/option/textarea records, and all 16 retained JSON-script hashes before/after cleaning. This is one saved-capture preservation check, not evidence of universal merchant support.
