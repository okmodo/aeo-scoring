---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#stored-data-and-execution-order"
---


# Stored data and execution order — Automatic retained HTML preprocessing

[[03 Implementation/Automatic retained HTML preprocessing|Automatic retained HTML preprocessing]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/automatic-html-preprocessing.md#stored-data-and-execution-order)

Capture stores the original browser response in the existing private `/html` and `/snapshot` objects. On the assessment invocation, the workflow reads and verifies that original, applies deterministic native HTMLRewriter preprocessing, saves one `/prepared` JSON artifact, then reads and verifies that artifact before extracting or retaining assessment inputs. It returns those cleaned bytes as both `rawHtml` and `browser.renderedHtml` to the AI path. The original objects and their hashes remain unchanged.

The artifact contains `version`, `html`, and `preprocessing` metadata. Metadata records preprocessing version `simplified-html-v1`, representation `cleaned_rendered_html`, original R2 object reference/hash/bytes, cleaned hash/bytes, preparation time, original expiry, operations and removal counts. The workflow binds these fields to the verified original and verifies cleaned bytes after readback. R2 writes/reads reserve existing included allowances before work; uncertain failed operations retain their holds. D1 tracks `prepared_state`, `prepared_size` and `prepared_hash`. Inputs use version 2 and are bound to the exact prepared metadata.

Workflow/cache identity is `browser-content-v3`. The original capture representation remains `browser-content-v2`; cleaning is recorded separately rather than relabeling the original response. Old inputs without prepared metadata are rejected instead of treated as cleaned. Migration `0010-prepared-html.sql` is required before an eventual authorized backend rollout; it is not applied remotely by this PR.
