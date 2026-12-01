---
type: index
status: current
owner: release operators
branch: main
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md"
---


# Production releases from main

The production workflow runs after a push to `main`. It verifies that the exact commit came from a merged PR with a successful PR evaluation for that PR's exact head and pre-merge base, then reruns checks on the actual merge commit. The release reads the PR number, target and base from the successful job's check step so GitHub's optional workflow-run PR links are not required. Keep GitHub's required `PR evaluation` protection on `main`. The reviewer approves the change in the PR. Production releases do not ask for a second approval.

The first successful release establishes main-based provenance for the existing Worker and Pages service. Later releases compare each service's live source commit to the main commit under test. Frontend changes release Pages, backend changes release the Worker, and shared contract changes may release both. Documentation-only changes usually leave the services on their existing builds. If rapid merges supersede a release, the newest verified run compares against both live source commits so earlier changes are still included.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md)

## Configuration

[[04 Operations/Production releases from main/Configuration|Open note]]

## Failure and recovery

[[04 Operations/Production releases from main/Failure and recovery|Open note]]

## Rehearse the deployment credentials

[[04 Operations/Production releases from main/Rehearse the deployment credentials|Open note]]
