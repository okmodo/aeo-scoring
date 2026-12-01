---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-api-content.md"
---


# Native Browser content capture

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

The product-page capture path makes one request through the existing Cloudflare Browser binding:

```js
const response = await env.AUDIT_BROWSER.quickAction('content', {
  url: publicProductUrl,
});
```

The request uses provider defaults without `gotoOptions`, `waitForSelector`, `waitForTimeout` or `actionTimeout` overrides. In the guarded Faherty comparison, the custom settings returned HTTP 422 / 6002; the default request returned HTTP 200 and rendered product HTML. This comparison does not isolate which custom setting caused the timeout. The existing 28-second application deadline still applies, including when provider defaults would wait longer.

Cloudflare handles navigation and page resources. The application does not intercept requests, set a custom browser identity, create Playwright sessions, proxy resources through the Worker, or fetch an HTTP fallback in this path. The native binding needs no additional API token. Historical session cleanup remains for previously recorded sessions.

The native response is a JSON envelope with `success`, rendered HTML in `result`, and `meta.finalUrl` / `meta.status`. The complete HTML result, up to 8 MiB of UTF-8, is stored in the existing private R2 bucket before HTML extraction or model work. The JSON transport envelope is independently limited to 16 MiB to bound Worker memory; unusually escaped JSON can hit that limit even when its decoded HTML would fit in 8 MiB. Responses outside either bound fail explicitly before persistence; HTML is never silently truncated. Public navigation targets and returned final URLs must pass the existing public-target validator. Non-success origin responses are retained as evidence but cannot be graded as product pages.

A later assessment invocation reads and verifies the R2 bytes, derives HTML observations, and saves immutable `inputs` alongside the retained snapshot. Assessment resumes from these inputs. No further browser request is needed. Objects retain the existing 24-hour expiry, hash verification and private access. The existing assessment-source budget is 4 MiB; retaining a larger capture does not imply that it can all be supplied to the model. Source-budget exhaustion remains explicit.

The content API supplies **rendered HTML**, not the initial HTTP response or proof of computed visibility. It must not satisfy a source-only S1/S2 subcheck. Such applicable checks remain unmeasured when the required source evidence is unavailable; an incomplete assessment has no final numerical score. Other scoring rules and weights are unchanged.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/browser-api-content.md)

## Usage accounting

[[03 Implementation/Native Browser content capture/Usage accounting|Open note]]

## Deployment

[[03 Implementation/Native Browser content capture/Deployment|Open note]]
