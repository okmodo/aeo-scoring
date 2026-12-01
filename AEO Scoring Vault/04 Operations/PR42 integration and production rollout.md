---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/pr42-production-rollout.md"
---


# PR42 integration and production rollout

This records a prior investigation, release, or implementation. For current guidance, see [[04 Operations/Production releases from main|the current release runbook]].

PR42 is integrated with the already merged PR43 browser-retrieval backend, not deployed from its older7ab5ddb base. Category candidates remain strict product evidence; browser classification uses only scoped visible rendered product text. Later source/claim inspections still cover every retained section with origin-aware validation. Engine2.2.1 isolates changed candidate behavior.

The retained browser scoring oracle is unchanged. Its replay test explicitly advances only engineVersion from2.2.0 to2.2.1 while retaining complete deep equality for every score, finding, evidence reference and fix. This is metadata reconciliation, not a new grading oracle.

The current public Worker requires browser capture and has no HTTP product fallback. Production therefore needs the dedicated existing R2 bucket, project browser binding and browser tables/lease column from migrations0006/0007. Deployment must preserve active secrets, testing password, account limits, hourly maintenance, public-fetch protection and current monitoring. nodejs_compat is required by the pinned browser SDK. Frontend assets and unrelated services are outside the rollout.

The latest user instruction explicitly requests deploying the AI path after disclosure of the prior failed native calibration. Enable the matching AI/pipeline/content release settings for production testing, retaining strict evidence checks and incomplete/null-score behavior. Enabling a release is not proof of model calibration or complete reports. A guarded native browser capture must validate real binding/session shapes, closure/settlement, retained-source assessment and CPU before traffic moves. Its cost controls must read account-wide usage, reserve before launch and retain unknown outcomes. No live inference is needed for this code rollout.

Final source/bundle/deployment hashes, binding readback, allowance admission and protected request outcomes belong in the operational rollout record. Offline build/tests do not prove native browser behavior or complete product reports.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/pr42-production-rollout.md)
