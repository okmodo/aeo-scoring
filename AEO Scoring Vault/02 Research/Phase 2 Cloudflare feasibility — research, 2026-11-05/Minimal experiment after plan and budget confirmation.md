---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#minimal-experiment-after-plan-and-budget-confirmation"
---


# Minimal experiment after plan and budget confirmation — Phase 2 Cloudflare feasibility — research, 2026-11-05

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05|Phase 2 Cloudflare feasibility — research, 2026-11-05]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md#minimal-experiment-after-plan-and-budget-confirmation)

1. Confirm Free subscription and sufficient capacity in both product dashboards; pause competing account activity or treat usage as uncertain. Capture aggregate pre-test usage only. Do not change plan or enable paid services.
2. Use two frozen, already permitted representative page/evidence fixtures with human-labeled expected judgments, including one ambiguous or missing-evidence case. First evaluate raw extraction locally, then make at most two sequential JSON-schema model calls total with the above strict limits, no retries, and compare model evidence citations and decisions with labels. Record response/error, tokens, and elapsed time without private content or credentials.
3. For only one selected page where raw extraction demonstrably misses required client-rendered evidence, issue at most one Browser Run `/markdown` request, with a bounded navigation timeout supported by its current API schema, no retries and no additional crawls. Record actual duration and compare rendered versus raw evidence. A client timeout is not proof a remote browser stopped; verify usage afterwards.
4. Check aggregate post-test usage, quantify observed extraction, agreement and browser duration, and separately measure Worker CPU in an authorized deployment/test setup before claiming free-tier feasibility. Stop on errors, uncertain budget, excess usage or unexpected account state. The sample tests integration, not statistical judge reliability.
