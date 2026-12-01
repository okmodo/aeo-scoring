---
type: decision
status: accepted
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/pull/83"
  - "https://github.com/okmodo/aeo-scoring/pull/84"
  - "https://github.com/okmodo/aeo-scoring/pull/85"
  - "https://github.com/okmodo/aeo-scoring/pull/86"
---

# AEO Main Is the Canonical Source

Develop and review application changes against GitHub `main`. Record production provenance independently for Pages and the Worker. Their live source commits, deployment IDs and settings can differ from each other and from `main`.

The November reconciliation brought reviewed application history into main. The separate release workflow verifies the successful evaluation job for the exact PR, head SHA and pre-merge base, then evaluates the actual merge commit before selecting affected services. The credential rehearsal stages separate non-live artifacts and verifies active versions did not move.

[[04 Operations/Repository handoff]] · [[04 Operations/Production releases from main]] · [Recorded deployment manifest](../../config/deployed-releases.json) · [[06 GitHub/Pull Requests/PR 83|PR #83]] · [[06 GitHub/Pull Requests/PR 85|PR #85]] · [[06 GitHub/Pull Requests/PR 86|PR #86]]

[[Start Here]]
