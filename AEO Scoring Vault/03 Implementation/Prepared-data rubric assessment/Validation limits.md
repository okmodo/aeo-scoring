---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md#validation-limits"
---


# Validation limits — Prepared-data rubric assessment

[[03 Implementation/Prepared-data rubric assessment|Prepared-data rubric assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/per-finding-evidence.md#validation-limits)

Frozen synthetic fixtures exercise mixed valid and invalid citations, category fallback, report persistence and checkpoint replay. They do not establish live-model accuracy or a complete result on every merchant page. Typed structured references work only for complete eligible JSON sources; this change does not parse a new structured product representation from HTML.

The existing multi-stage assessor still collects observations and inspections before its final rubric judgment. A large prepared page can require many separately reserved model calls. A provider timeout or exhausted allowance before that final call can still prevent a finished assessment; this change fixes evidence validation, not that scheduling limitation. Missing initial-document evidence and unknown visibility also remain genuine coverage limitations.

New submissions use `prepared-assessment-v2`. Older audits are left unchanged; no migration or reassessment is part of this work.
