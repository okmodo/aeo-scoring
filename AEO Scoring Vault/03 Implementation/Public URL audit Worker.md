---
type: index
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/public-url-egress.md"
---


# Public URL audit Worker

The v1 audit API accepts public HTTP and HTTPS DNS names on standard ports. It rejects IP literals, local and reserved names, credentials and malformed destinations before retrieval. Each redirect is handled manually and its destination is checked before fetching the page. Outbound requests use fixed crawler headers and carry no client cookies or credentials. The existing timeout, byte caps, quotas and assessment statuses apply. Robots.txt is optional evidence for scoring and sitemap discovery. Its rules and availability do not gate product or supporting retrieval. Unsupported policy interpretations remain unmeasured.

The network boundary is Cloudflare global fetch with `global_fetch_strictly_public`. Cloudflare documents that its egress proxy excludes internal services and that the flag routes through public ingress even for the Worker's own zone. The dedicated workers.dev-only configuration adds no custom routes, VPC, private or service bindings. Use that configuration for this transport. The application does not pin DNS addresses. Controlled live probes and deterministic tests cover specific cases, and do not certify every provider-level DNS or address behavior.

Public servers can block crawlers or require JavaScript. Retrieval is HTML-only. A successfully retrieved page can yield an incomplete assessment with no final score because the backend currently measures two structured-data checks.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/public-url-egress.md)

## Separate deployment

[[03 Implementation/Public URL audit Worker/Separate deployment|Open note]]
