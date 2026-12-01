---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/crawler-policy.md#interpreting-evidence"
---


# Interpreting evidence — Crawler policy, version 1.0.0

[[03 Implementation/Crawler policy, version 1.0.0|Crawler policy, version 1.0.0]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/crawler-policy.md#interpreting-evidence)

A missing file is not automatically a failure. Google documents treating 4xx responses other than 429 as no robots file, and its handling of 5xx/network errors changes with time and cached rules: it initially stops crawling, then may use cached rules or other documented behavior. The registry's `defer` is only this initial behavior, not a complete error algorithm. See [Google's robots specification](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec). Other entries retain unknown missing/error policies where the cited vendor material does not establish them. General protocol defaults are not vendor-confirmed behavior. Unresolved errors and unparseable or inaccessible responses are not permission; preserve uncertainty rather than guessing. A documented opt-out makes the three retrieval bots eligible for this registry; it does not establish their every parsing, status, or caching rule. A future implementation must substantiate each interpretation and leave unsupported cases unmeasured.

Bing documents that a bot-specific group supersedes its generic group and that Bingbot honors Crawl-delay; Crawl-delay is a rate instruction, not Disallow. See [Bing's robots guidance](https://www.bing.com/webmasters/help/how-to-create-a-robots-txt-file-cb7c31ec) and [Bingbot guidance](https://www.bing.com/webmasters/help/how-to-report-an-issue-with-bingbot-25c19802). Avoid extrapolating this group behavior to every vendor.

`documented_js` means a vendor documents JavaScript rendering, not that a particular page or resource rendered successfully. Google documents a separate render queue and limitations for blocked resources in its [JavaScript guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics). `unknown` means the cited material does not establish rendering capability; it does not mean the bot cannot render. No fetch-only claim is inferred from a user-agent string.

Robots permission is distinct from actual retrieval, indexing, snippets, login, WAF or challenge barriers, and citation. A fetch using a spoofed user-agent shows only what that test received; it does not prove access for the real crawler. Where relevant, vendors publish IP-verification guidance in their linked sources. Record raw observations and uncertainty separately from policy conclusions. This registry is a dated snapshot: review official documentation and version the registry and dependent expectations when eligibility or behavior changes.
