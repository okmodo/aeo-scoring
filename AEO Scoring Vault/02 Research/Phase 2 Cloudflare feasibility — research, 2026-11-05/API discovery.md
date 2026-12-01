---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#api-discovery"
---


# API discovery — Phase 2 Cloudflare feasibility — research, 2026-11-05

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05|Phase 2 Cloudflare feasibility — research, 2026-11-05]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#api-discovery)

The connector exposes OpenAPI search and a JavaScript executor. Search found read-only `GET /accounts/{account_id}/workers/account-settings`, `GET /accounts/{account_id}/ai/models/search`, and `GET /accounts/{account_id}/ai/models/schema?model=...`. The documented inference endpoint is `POST /accounts/{account_id}/ai/run/@cf/meta/llama-3.3-70b-instruct-fp8-fast`; the Browser Run endpoint is `POST /accounts/{account_id}/browser-rendering/markdown`. These POST operations consume resources; they were invoked only in the subsequent bounded experiment described above. Dashboard usage is the verified monitoring path; no verified neuron-usage or browser-usage API endpoint was established in this investigation. Do not infer a safe remaining budget from account settings.
