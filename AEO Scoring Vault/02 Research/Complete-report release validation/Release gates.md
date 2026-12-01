---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#release-gates"
---


# Release gates — Complete-report release validation

[[02 Research/Complete-report release validation|Complete-report release validation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#release-gates)

All frozen synthetic cases must exercise valid source-cited facts and the expected score/evidence outcomes without changing the existing adjudicated shirt total of 78.125. Adversarial and ambiguity regressions must preserve unknowns, exclusions, negation, selected context and rejection of fabricated citations. Every accepted proposed fact and absence judgment in this bounded cohort needs independent source review; unsupported proposals are a release failure and require correction and recorded revalidation. Inaccessible inputs remain explicitly unavailable.

Production activation additionally requires a successful real-product fact assessment, independent final code/evidence review, all source-bound evaluations and hosted CI, native-runtime replay, and actual Cloudflare runtime observations. Verify submission, status, report, cache, admission failures and retrieval failures through existing entry points. A valid incomplete report must identify specific unmeasured evidence. API success alone does not establish complete scoring or CPU compliance. Record sampled telemetry and missing measurements honestly. All mutations are limited to the project Worker and its existing database. The frontend and unrelated services stay outside this release.
