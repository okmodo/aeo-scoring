---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#capture-and-assessment"
---


# Capture and assessment — Browser product retrieval

[[03 Implementation/Browser product retrieval|Browser product retrieval]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-product-retrieval.md#capture-and-assessment)

The public Worker requires `AUDIT_BROWSER` and private `AUDIT_SNAPSHOTS`. It has no HTTP product-page fallback. Submission reserves account usage and one project browser lease before launch. Capture runs in deferred work; a subsequent status poll atomically claims assessment of the retained input. Polling twice does not launch two browsers or run assessment twice. The pending audit lease is 120 seconds; an abandoned report is not silently restarted.

A fresh Cloudflare Playwright context downloads the product once. Redirect headers are intercepted and validated before a separate navigation to the destination. A redirect that sets cookies fails closed because an aborted redirect cannot install those cookies in Chromium; this remains a compatibility limitation. The final document response supplies initial HTML and source observations. Rendered DOM supplies product observations after bounded stabilization and selective native details expansion. Selected configuration is preserved, and recommendation regions are excluded. Unsupported controls, extraction limits and unstable content retain incomplete coverage; a browser cannot guarantee every merchant will yield a complete report.

Every HTTP(S) browser request passes through the strictly public Worker transport. No route continues directly to the browser network. Redirect responses are never fulfilled to Chromium, because later requests in a redirect chain can bypass Playwright routing. Service workers, WebSockets, frame navigation, downloads and non-GET requests are blocked. Only browser-scoped Cookie, Accept and Accept-Language headers are forwarded; authorization and auditor credentials are excluded. No credentials supplied by an auditor are sent to a merchant. Supporting-resource observations remain optional evidence, including robots.txt: they never block the product audit on robots permissions.

Private R2 stores the bounded original HTML, rendered HTML, original and rendered extraction, final URL/time, selected configuration and coverage. Existing manifests bind sizes and hashes. Reads expire exactly 24 hours after capture; physical cleanup uses the existing one-day lifecycle and bounded hourly deletion. Reports expire 24 hours after submission. R2 is temporary evidence storage; D1 stores assessment/work state and reservations.

S1 source-delivery and S2 structured-data checks consume original-response observations. Content checks consume scoped visible rendered product excerpts; full HTML remains context and cannot independently ground content credit. Consistency comparisons can additionally use initial Product data after technical association. Unhandled visible text makes coverage incomplete. source-specific evidence retains raw provenance. Identical original/rendered observations preserve all score fractions, totals and fixes. Browser rendering does not alter grade thresholds or turn unknown checks into zero-credit checks.
