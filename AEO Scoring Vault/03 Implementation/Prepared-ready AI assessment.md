---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md"
---


# Prepared-ready AI assessment

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

The AI consumer begins at `retained_snapshots.prepared_state = 'ready'`. It does not download original HTML, invoke the parser, or wait for `inputs_state`. The existing preparation publisher owns that readiness flag; assessment jobs never change it.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-ai-consumer.md)

## Input and integrity

[[03 Implementation/Prepared-ready AI assessment/Input and integrity|Open note]]

## Dispatch and recovery

[[03 Implementation/Prepared-ready AI assessment/Dispatch and recovery|Open note]]

## Limits and results

[[03 Implementation/Prepared-ready AI assessment/Limits and results|Open note]]

## Rollout and verification

[[03 Implementation/Prepared-ready AI assessment/Rollout and verification|Open note]]
