---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md"
---


# Granite binary benchmark

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

The benchmark runs outside the audit Worker. It sends one question per selected rubric subcheck and one Granite request through the configured `default` gateway. The response schema requires a `results` object with every requested question ID as a key. Each value contains a binary answer, a reason up to 300 characters, and eligible evidence IDs. The result covers only the selected subchecks and uses their rubric v2 weights.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md)

## Replay the frozen fixture

[[02 Research/Granite binary benchmark/Replay the frozen fixture|Open note]]

## Use a prepared capture

[[02 Research/Granite binary benchmark/Use a prepared capture|Open note]]

## Stored attempts and incomplete results

[[02 Research/Granite binary benchmark/Stored attempts and incomplete results|Open note]]

## Queued audits

[[02 Research/Granite binary benchmark/Queued audits|Open note]]
