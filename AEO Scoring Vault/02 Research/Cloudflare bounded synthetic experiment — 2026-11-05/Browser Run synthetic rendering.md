---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-live-experiment.md#browser-run-synthetic-rendering"
---


# Browser Run synthetic rendering — Cloudflare bounded synthetic experiment — 2026-11-05

[[02 Research/Cloudflare bounded synthetic experiment — 2026-11-05|Cloudflare bounded synthetic experiment — 2026-11-05]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-live-experiment.md#browser-run-synthetic-rendering)

OpenAPI documented inline `html`, navigation and action timeout settings. One `/browser-rendering/markdown` request used the following complete HTML, no URL or external resources, a reject pattern for HTTP(S), and 5,000 ms each for navigation, action, and selector timeout:

```html
<!doctype html><html><body><h1>Sample bottle</h1><div id="details"></div><script>document.getElementById("details").textContent="Dishwasher safe"</script></body></html>
```

Raw visible page markup has an empty `details` element; the inline script sets its text. The response succeeded and returned exactly:

```text
# Sample bottle

Dishwasher safe
```

Connector-observed elapsed time was 1,916 ms. The response supplied no browser usage duration, so billable browser time is unknown. This synthetic example establishes only that this one inline script rendered; it is not a merchant-page crawl or evidence of typical rendering needs.
