---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-feasibility.md"
---


# Phase 2 feasibility prototype

This records a prior investigation, release, or implementation. For current guidance, see [[05 Decisions/Phase 2 closure decision|the Phase 2 closure decision]].

Decision: **not yet ready for a production scorer or a free-tier feasibility commitment**. The offline prototype demonstrates bounded extraction on small synthetic inputs. Two live synthetic model judgments yielded one correct result and one prompt-injection failure; a single synthetic browser render succeeded. See the [live experiment](Cloudflare%20bounded%20synthetic%20experiment%20%E2%80%94%202026-11-05.md). Real-page extraction accuracy, representative raw/rendered differences, human scoring agreement, Cloudflare CPU and end-to-end budget remain unmeasured. See [calibration observations](../../evals/fixtures/feasibility/calibration/observations.md) and [Cloudflare limits and experiment](Phase%202%20Cloudflare%20feasibility%20%E2%80%94%20research%2C%202026-11-05.md).

Run `npm run test:feasibility`. `scripts/feasibility.mjs` accepts caller-supplied HTML and records source URL, raw/rendered label, observation time and offsets into that snapshot. It does not fetch or execute pages. It emits bounded text plus inline JSON-LD Product or ProductGroup name, description, material and Offer price/currency, and bounded descendant text in visible h1 or itemprop description/price/currency. Observations retain their origins and are not reconciled into truth. Conflicting values remain visible; multiple products, variants, linked offers and currencies require contextual judgment. ProductGroup and at most 20 nested Product variants carry group or variant-index context; selected variant is unknown. JSON-LD evidence offsets cover the entire script, not individual properties. It does not validate schema or fetch remote JSON-LD contexts. Invalid or unsupported markup is unmeasured, never evidence of absence. It does not measure C1–C5 or S1–S8 and emits no score.

Extraction is restricted to 1 MiB (increased for the permitted 815,720-byte pilot input; cloud runtime feasibility remains unproven), 30,000 visited nodes, 100 text findings and 100 fields; individual text/field values are bounded. Truncation marks coverage incomplete; hitting the text finding cap no longer prevents later field inspection, but does not restore complete coverage. Parser input size is bounded, but the parser constructs a tree before the node limit is applied. Hidden detection is deliberately incomplete: it handles common attributes and inline styles, not stylesheets, inherited CSS, JavaScript, shadow DOM or visual layout. The raw/rendered pair is an invented fixture supplied to the same parser, not a browser experiment. Text findings prioritize explicit main content before other content and preserve source offsets; this is not proof of whole-page coverage. Explicit documents missing a body or visible body text are incomplete. A phrase found in text, including a negation, is only a lexical match; an unobserved phrase never establishes absence.

The content request builder and validator are **offline contract experiments**, not a Cloudflare API client or a claim of model safety. A byte limit is not a verified token limit. IDs show only that a model response references supplied excerpts; they do not prove that an excerpt entails its conclusion. Invalid fields, invented IDs, unsupported values and ungrounded substantive responses fail closed. Prompt injection can still influence a model: input and output remain untrusted and have no authority to call tools, change settings, invent facts or trigger actions. Semantic review is necessary. A model judgment is not an independently measured human score.

A future network service must independently enforce HTTP(S)-only public destinations; resolve and pin permitted public IPs at connection time, reject private, loopback, link-local, reserved and IPv4-mapped destinations, and repeat validation on every bounded redirect to prevent DNS rebinding and SSRF. Limit response bytes, decompression, total time and redirects; validate type/status; do not forward credentials or access internal resources. Respect applicable site access policies. Rendering requires isolated browsers without internal network access, with navigation, subresource, download and execution budgets. These controls are requirements for future work, not implemented by this offline prototype.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-feasibility.md)

## Local measurement

[[02 Research/Phase 2 feasibility prototype/Local measurement|Open note]]
