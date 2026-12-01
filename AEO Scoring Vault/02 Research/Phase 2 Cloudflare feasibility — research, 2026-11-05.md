---
type: index
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md"
---


# Phase 2 Cloudflare feasibility — research, 2026-11-05

This records a prior investigation, release, or implementation. For current guidance, see [[04 Operations/Included-allowance operating policy|the current allowance policy]].

**Decision: partial go for basic integration; no-go for an automatic judge or a CPU feasibility claim.** The user confirmed Workers Free. Two bounded synthetic model calls and one inline synthetic browser call have since been run; see [live experiment](Cloudflare%20bounded%20synthetic%20experiment%20%E2%80%94%202026-11-05.md). One model result followed an injected instruction and failed the expected judgment. Account-wide remaining capacity and Worker CPU remain unknown. The intended application must assess evidence on representative pages and compare judgments with human scores; the numbers below are service allowances, not observed application performance.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-feasibility.md)

## Account checks and gaps

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05/Account checks and gaps|Open note]]

## Published free limits and constraints

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05/Published free limits and constraints|Open note]]

## Candidate judge and bounds

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05/Candidate judge and bounds|Open note]]

## Minimal experiment after plan and budget confirmation

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05/Minimal experiment after plan and budget confirmation|Open note]]

## API discovery

[[02 Research/Phase 2 Cloudflare feasibility — research, 2026-11-05/API discovery|Open note]]
