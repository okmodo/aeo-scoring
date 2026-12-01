---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#candidate-judge-and-bounds"
---


# Candidate judge and bounds — Phase 2 Cloudflare feasibility — research, 2026-11-05

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05|Phase 2 Cloudflare feasibility — research, 2026-11-05]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#candidate-judge-and-bounds)

`@cf/meta/llama-3.3-70b-instruct-fp8-fast` is a reasonable evaluation candidate, not an established best judge. Cloudflare documents a 24,000-token context and lists the model as supporting JSON Schema mode. Rates are 26,668 neurons/million input tokens and 204,805 neurons/million output tokens. The illustrative maximum of 2,000 total input tokens (including instructions and schema) and 512 output tokens yields 53.336 + 104.86016 = **158.19616 neurons** for one request, subject to actual billed token accounting. Two such calls would be about 316.4 neurons; this is an estimate, not an observed charge or account reservation. [Model](https://developers.cloudflare.com/workers-ai/models/llama-3.3-70b-instruct-fp8-fast/), [pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/).

Use a tokenizer or conservative verified bound for all prompt, message framing, and schema tokens before sending, and set `max_tokens: 512` after verifying current model request schema; skip the request if the 2,000 input-token limit cannot be established. Set a total two-request limit with no automatic retries, a 316.4-neuron estimated experiment ceiling plus explicit overhead margin, and independently record actual usage. These application bounds control this experiment only; they do not prevent other account usage or establish a platform-wide hard spending cap. JSON mode does not guarantee compliance; Cloudflare documents a possible `JSON Mode couldn't be met` error. Validate parsed data, allowed enum values, and every evidence reference locally; fail closed rather than using malformed or unsupported results. [JSON mode](https://developers.cloudflare.com/workers-ai/features/json-mode/).
