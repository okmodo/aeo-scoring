---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md#stored-attempts-and-incomplete-results"
---


# Stored attempts and incomplete results — Granite binary benchmark

[[02 Research/Granite binary benchmark|Granite binary benchmark]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/granite-binary-harness.md#stored-attempts-and-incomplete-results)

Migration `backend/migrations/0014-model-attempts.sql` adds `model_attempts` and `model_question_results`. The live CLI needs these tables in its existing project database before it can send an inference. The harness leaves deployment and migration rollout to a separate operation.

Each attempt stores the response bytes as base64 before scoring, with the model, stage, expected question IDs, capture hash, timing, and reported neurons. A timeout without a response stores a null body. Oversized or interrupted bodies retain the bytes received up to the existing 64 KiB limit with a truncation flag. The raw record preserves unexpected or invalid answers. Every expected question gets a normalized row. A missing, duplicate, or invalid answer has null points and an explicit validation status. Valid findings count independently, and the benchmark score remains null when the report is incomplete.

The attempt ID makes write retries idempotent. Attempts expire after 24 hours, and the CLI prunes one expired attempt with its questions at each admitted live run or offline replay. The live CLI keeps a private `.capture.json` fallback if D1 fails to save the result. Keep that file private and remove it after recovery. An interruption before response capture can leave a pending attempt.

Replay a previous result without contacting Cloudflare or Granite. Install the locked backend development dependencies to use its local D1 runtime.

```sh
npm --prefix backend ci --ignore-scripts --no-audit --no-fund
node scripts/granite-binary-benchmark.mjs replay /private/path/prepared-fixture.json /private/path/new-report.json /private/path/saved-result.json /private/path/local-d1
```

The local database distinguishes a saved model JSON object from a captured HTTP envelope. The replay reader accepts older array-shaped outputs and newer keyed outputs. Recorded request bytes take precedence over the reconstructed prompt size. Replay IDs include the normalizer’s request shape, so a schema upgrade can create a new replay record. With the same harness version, fixture, saved file, and local database, repeating the replay gives the same attempt and question rows.
