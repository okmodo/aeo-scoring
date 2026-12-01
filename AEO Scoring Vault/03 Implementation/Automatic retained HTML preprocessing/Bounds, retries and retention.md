---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#bounds-retries-and-retention"
---


# Bounds, retries and retention — Automatic retained HTML preprocessing

[[03 Implementation/Automatic retained HTML preprocessing|Automatic retained HTML preprocessing]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#bounds-retries-and-retention)

Input is at most 8 MiB with strict UTF-8. Cleaned output is at most 4 MiB minus 64 KiB to leave assessment-source headroom. Prepared JSON is capped at 8 MiB; unusually escape-heavy HTML can fail that bound even when its HTML fits. Limits fail explicitly without truncation. Native serialization can expand small documents, so source size and output size are independently verified.

A completed prepared artifact is reused; parsing inputs resumes from its durable readback. A concurrent pending publisher is not treated as ready. If it finishes, a retry can reuse it. An interrupted pending write is not automatically reset or overwritten: it remains unavailable until expiry/cleanup. This is not a new automatic job-resumption system.

Raw, prepared and assessment artifacts share the original 24-hour expiry; preparation never extends it. Existing cleanup deletes the prepared object too, including indexed partial writes. A successful capture followed by preparation/readback failure returns `Assessment incomplete`, no numerical score and no AI call. Retrieval failure remains `Unable to assess`.
