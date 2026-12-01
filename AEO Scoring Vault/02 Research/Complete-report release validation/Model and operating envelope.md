---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#model-and-operating-envelope"
---


# Model and operating envelope — Complete-report release validation

[[02 Research/Complete-report release validation|Complete-report release validation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#model-and-operating-envelope)

Use the existing pinned Cloudflare Workers AI model and source-facts schema with temperature zero. Models propose source IDs and fact roles. Server code assigns credit. Record prompt/request hashes, model, settings, attempts, output validity, usage and elapsed time. Maximum ten initial calls, one per eligible frozen case, and no automatic retries. Any prompt/schema revision needs a new protocol revision recorded before affected calls, with all failures retained.

Before each live call reserve conservative neurons through the existing account allowance ledger against the actual current UTC day and available analytics estimates. Total local reservations and observed account usage must remain below 6,000 neurons daily. Request and CPU reservations, D1 limits and stock limits also apply. Failed calls keep their reservations. Stop when admission fails. The Worker retains its 1,000 ms CPU setting, and model waits use the existing timeout and background lifecycle.
