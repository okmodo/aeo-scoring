---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/free-tier-parser-performance.md"
---


# Free-tier HTML extraction performance investigation

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

The complete audit has not been shown to fit the Cloudflare Free CPU budget. A temporary Cloudflare probe previously reported 418 ms CPU on the captured product case; successful requests do not establish that the audit meets the Free limit. The probe was removed, and these measurements do not change deployed services. Synthetic cases also exceeded the target in that probe. See `content-facts-runtime.md` and the evaluation record for the probe's scope and limitations.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/free-tier-parser-performance.md)

## Local isolation

[[02 Research/Free-tier HTML extraction performance investigation/Local isolation|Open note]]

## Design implications

[[02 Research/Free-tier HTML extraction performance investigation/Design implications|Open note]]
