---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/crawler-policy.md#s5-scoring-and-observations"
---


# S5 scoring and observations — Crawler policy, version 1.0.0

[[03 Implementation/Crawler policy, version 1.0.0|Crawler policy, version 1.0.0]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/crawler-policy.md#s5-scoring-and-observations)

Evaluate the effective robots policy for the audited product URL and each scored user-agent, using the appropriate origin, group, path, and documented crawler-specific behavior. Googlebot and Bingbot each contribute 0.5 points; OAI-SearchBot, Claude-SearchBot, and PerplexityBot each contribute one third of a point. Allowed earns the allocation; explicitly disallowed earns zero. Keep thirds as exact fractions during calculation, rounding only for display. The published registry fixes the denominator; do not silently replace bots or redistribute their weights when evidence is missing.

Each scored bot needs an allowed, disallowed, or not-measured observation with its evidence. If any scored result is not measured, the S5 total is incomplete and is represented as null; do not award zero, assume access, or publish a complete total. Examples in the registry include all observations for scored bots; their numerical expectations describe the full two-point S5. `not_measured` also covers unresolved fetch errors or unclear effective rules. A confirmed restriction merits a prominent access warning without a second numerical penalty; ask whether it is intentional before recommending changes. A page that cannot be assessed is unable to assess, without an overall numerical score.

Training-related restrictions, including GPTBot and ClaudeBot, incur no S5 deduction. User-triggered fetchers are also outside the score and should be reported separately. OpenAI says [ChatGPT-User robots rules may not apply](https://developers.openai.com/api/docs/bots); Anthropic says [Claude-User respects its robots controls](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler); Perplexity says [Perplexity-User generally ignores robots rules](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). A rule for one does not establish another's behavior. OpenAI notes its search and training settings are independent, although one crawl may serve both when both are allowed.
