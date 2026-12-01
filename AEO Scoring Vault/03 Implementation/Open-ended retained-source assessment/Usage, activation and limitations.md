---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#usage-activation-and-limitations"
---


# Usage, activation and limitations — Open-ended retained-source assessment

[[03 Implementation/Open-ended retained-source assessment|Open-ended retained-source assessment]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/open-ai-scoring.md#usage-activation-and-limitations)

Each inference call reserves conservative usage through the existing60% allowance guard before invocation. Known completed provider usage may settle that reservation; uncertain requests remain held. Requests and responses, section counts, slot counts and execution waits are bounded. The CPU configuration remains1,000ms; no live configuration is changed here.

The existing25-second background deadline remains. Multiple section passes can exceed this deadline or the daily AI operating allowance on large captures. Such audits must remain incomplete rather than omit content or infer completion. This implementation is not evidence that every1MiB page can finish within those limits. A durable continuation design, a different calibrated model or more efficient evidence processing may be needed after measured runtime validation; no extra services or paid model integrations are enabled here.

The new release is separately selected by `AUDIT_RUBRIC_RELEASE=open-rubric-2026-11-17-v1`, with the existing content-calibration and retained-pipeline release prerequisites. Ordinary code deployment does not opt production into this release. The module's calibration default is false. Before activation, reserve a bounded live validation budget, measure native CPU and model usage, independently review real product evidence/judgments, and prove replay and failure behavior. Offline mocked responses establish orchestration and validation behavior, not model quality or native CPU cost.

The release ID and engine participate in cache identity, isolating older and disabled-path reports. When this release is selected but AI cannot finish, semantic scores are withheld rather than inherited from the older keyword grader. No merge or production rollout is part of this change.
