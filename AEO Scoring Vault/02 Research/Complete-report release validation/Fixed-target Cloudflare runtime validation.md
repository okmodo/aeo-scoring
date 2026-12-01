---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#fixed-target-cloudflare-runtime-validation"
---


# Fixed-target Cloudflare runtime validation — Complete-report release validation

[[02 Research/Complete-report release validation|Complete-report release validation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#fixed-target-cloudflare-runtime-validation)

After CI and independent review, a temporary project-owned Worker may enable content assessment internally for the frozen queryless Kokatat URL only. It uses the reviewed ordinary service entry, the existing project D1 database and allowance ledger, the pinned AI model, a 1,000 ms CPU limit and disabled logs/traces. Its operator refreshes the real account receipt before the run. It receives no billing token, has no scheduled jobs, and uses its own generated rate-key secret. Request-body fields cannot enable calibration. Other submission URLs fail before retrieval. A fixed unique `AUDIT_VALIDATION_RUN_ID` identifies the run in deployment metadata; after authentication and target validation, its durable allowance reservation is single-use even if the audit fails or returns a cached result. A duplicate or failed reservation prevents service execution. The operator records `AUDIT_VALIDATION_REQUEST_SHA256` as the SHA-256 of the pre-reviewed primary request’s canonical `JSON.stringify` bytes; the runtime prepares and compares the input immediately after retrieval, before the model allowance reservation, and blocks a missing, invalid or changed hash. The primary model invocation repeats the comparison as a backstop. A focused second call is permitted only after the primary input passes this gate. Delete this temporary Worker after the bounded test and record the result and sampled runtime metrics.

This validates the real inference, persistence and report path before enabling the public default. Its calibrated cache namespace matches the later public activation, allowing verification of the same report without another inference reservation. The frontend and unrelated services are untouched. A real-page or model access failure remains a cohort failure and cannot establish calibration. Source changes after the experiment require renewed source-bound verification. The account's 60% limits and original assessment reservations remain the admission boundary.
