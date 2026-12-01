---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#input-and-integrity"
---


# Input and integrity — Prepared-ready AI assessment

[[03 Implementation/Prepared-ready AI assessment|Prepared-ready AI assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md#input-and-integrity)

`createSnapshotStore().readPrepared(auditId)` reads only the private `/prepared` artifact and `/snapshot` retrieval metadata. It validates D1 state, object sizes and hashes, format, preprocessing provenance and original 24-hour expiry. Source references are checked against D1's original hash/size without loading `/html`. The consumer always supplies the same minimal extraction envelope. Optional `/inputs` publication cannot change an assessment's checkpoint inputs.

The prepared artifact contains cleaned rendered HTML, not the original response. Its content is supplied to the existing cleaned-evidence source builder without original HTML, duplicate extraction JSON, or repeated per-element excerpts. This is one canonical evidence representation, not a promise of one model transmission: independent extraction, category, inspection, support and judgment stages can inspect the same prepared sources in separate, individually reserved requests. Exact source quotations are validated; cleaned/rendered content does not establish computed visibility or initial-response S1/S2 evidence. Missing applicable evidence remains unmeasured.
