---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#assessment-stages-and-replay"
---


# Assessment stages and replay — Retained AI pipeline

[[03 Implementation/Retained AI pipeline|Retained AI pipeline]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/retained-ai-pipeline.md#assessment-stages-and-replay)

The Worker submits the stored extraction to the existing Workers AI model (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`). It first requests an open-ended category with exact product evidence, then requests three essential and three supporting attributes from the category label alone. This second request does not receive the page's observed attributes or completeness. The generated profile is validated, frozen, and saved privately before the fact extraction call starts. Recognized category labels retain the existing detailed attribute anchors. Open categories use three slots per attribute pool and four always-applicable decision-support questions, without changing the rubric's weights. Profiles cannot create certifications or exclude checks arbitrarily.

Open attribute grading is deliberately conservative: complete recognized fiber percentages, selected size codes, and measurements with appropriate units have full-credit anchors; useful but incomplete labelled values earn partial credit. Ambiguous values remain unmeasured. Model-selected category relevance and attribute relevance remain semantic judgments; spelling, evidence, structure and duplicate checks cannot prove every judgment correct. Live calibration of this new orchestration is outstanding. Never describe the older release's calibration as validating these new stages.

The shared background deadline is 25 seconds from the beginning of retrieval. AI stages check remaining time before issuing work. The deadline prevents starting later calls without time remaining; an AI call already issued cannot be cancelled through the binding, and its reservation remains if usage cannot be established. This is separate from the unchanged 1,000 ms CPU cap. A slow page/storage/model may still produce an incomplete report. This PR does not introduce a Queue or durable background job.

Successful fact extraction saves a private replay artifact containing the frozen profile and bounded model responses. `readAssessment(auditId)` verifies its manifest digest and expiry. `replayContentAssessment({snapshot,extracted,report,artifact})` reconstructs source observations, revalidates the profile and model evidence, and returns facts usable by `scoreAudit(..., {validatedFacts:facts,categoryProfile})` without another inference call. Replay requires the same engine revision and retained inputs; it is available for 24 hours, not permanent archival. The profile checkpoint can be inspected if facts fail. Automatic resumption and a public retry endpoint are not added.

All four private objects (`html`, `snapshot`, `profile`, `facts`) share the snapshot's original expiration. The raw capture is bounded to 1 MiB, extracted snapshot to 2 MiB, profile to 32 KiB, and replay facts to 256 KiB. An input that exceeds the capture or extraction limits remains incomplete. This work does not turn truncated inspection into evidence of absence.
