---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md"
---


# Shared prepared data and a single model timeout

This records a prior investigation, release, or implementation. Follow [[Start Here]] for current behavior and operating rules.

The active prepared assessment uses one application-level model response timeout: 30,000 ms per request. It does not shorten that wait with a separate 25-second or 35-second processing deadline. The account-wide 60% allowance checks, request/output limits, one new model call per checkpoint invocation, 128-step bound and 1,000 ms CPU cap remain in force.

The prepared job lease controls ownership and permission to save a result. It is not a timer that cancels the model. A timeout leaves the model checkpoint uncertain and its conservative usage hold in place; no automatic second inference is authorized.

The ownership lease is 45 seconds. It may still expire on unusually slow storage I/O, in which case the existing fencing checks reject stale writes. It does not impose a shorter AI response wait.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/prepared-independent-scoring.md)

## Why deterministic results were missing

[[03 Implementation/Shared prepared data and a single model timeout/Why deterministic results were missing|Open note]]

## Runtime ownership

[[03 Implementation/Shared prepared data and a single model timeout/Runtime ownership|Open note]]

## Verification boundaries

[[03 Implementation/Shared prepared data and a single model timeout/Verification boundaries|Open note]]
