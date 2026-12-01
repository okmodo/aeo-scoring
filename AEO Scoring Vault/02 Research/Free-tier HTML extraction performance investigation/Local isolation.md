---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/free-tier-parser-performance.md#local-isolation"
---


# Local isolation — Free-tier HTML extraction performance investigation

[[02 Research/Free-tier HTML extraction performance investigation|Free-tier HTML extraction performance investigation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/free-tier-parser-performance.md#local-isolation)

On the same captured 364 KiB product page, a local Miniflare experiment measured elapsed time around a request, HTML transformation, and response. Each range below is ten warm samples. These numbers are **not Cloudflare CPU measurements** and include local runtime, transport, and timing noise. They isolate where to investigate; they cannot prove eligibility for Free.

| Local operation | Elapsed range | Callback counts |
| --- | ---: | --- |
| Request and response baseline | 1.9–4.5 ms | None |
| Bare HTMLRewriter transform, no handlers | 2.3–2.8 ms | None |
| No-op wildcard element handler | 10.6–14.3 ms | 1,257 elements |
| No-op document text handler | 32.6–37.7 ms | 4,694 text chunks |
| Both no-op handlers | 37.0–42.6 ms | 1,257 elements, 4,694 text chunks |
| Approximate legacy selector set with no-op element and text handlers | 23.0–26.5 ms | 331 elements, 3,102 text chunks |

The native parser with no handlers was close to the request baseline; crossing into JavaScript callbacks accounted for a substantial part of the local cost. The approximate selector experiment is not the production implementation and does not establish equivalent extraction. Earlier local stage isolation observed full product extraction at about 57–78 ms elapsed; removing the product accumulator entirely lowered that to about 23–38 ms, but removed product evidence and is not an acceptable optimization. A trial that removed non-JSON-LD script and style elements produced no measurable local improvement on this case. A trial that replaced ancestor scans with inherited state and tracked active text collectors produced identical DTOs for sampled fixtures but no measurable local improvement; it was reverted.
