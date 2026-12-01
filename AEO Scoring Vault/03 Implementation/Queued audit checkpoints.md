---
type: index
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-queue.md"
---


# Queued audit checkpoints

Queue mode moves capture, preparation and scoring out of the HTTP response lifecycle. The public API still returns a pending assessment and reads report status from D1. It confirms the first queue write before returning `202`. Cached reports require no new message. The 1,000 ms Worker CPU cap, per-model timeout, 24-hour audit data lifetime, and existing usage ceilings remain in effect. Each delivery processes at most one provider call, while Queue consumers can wait up to 15 minutes of wall time. [Queue limits](https://developers.cloudflare.com/queues/platform/limits/)

A message contains an audit UUID and sequence. D1 owns the phase, deadline, and lease. A completed phase commits its successor state before sending. The predecessor is acknowledged after the successor send and its D1 confirmation. An interruption during that handoff leaves a recoverable dispatching row. Redelivery can dispatch that successor, while the D1 sequence and claim prevent simultaneous work or repeated completed provider calls. An interrupted model request with uncertain usage keeps its hold and is not replayed. [At-least-once delivery](https://developers.cloudflare.com/queues/reference/delivery-guarantees/)

After the configured delivery retries, a dead-letter delivery attempts terminal publication without calling Browser or Granite. A verified capture enables an incomplete report. Existing verified rubric facts can contribute points and evidence. Where no verified capture is available, the audit reports a retrieval or assessment failure. The audit status endpoint shows a terminal timeout at the 20-minute queue deadline if the database cannot publish a terminal report sooner. It never advances work. Hourly maintenance still only cleans up and does not discover or start audits.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/audit-queue.md)

## Activation checklist

[[03 Implementation/Queued audit checkpoints/Activation checklist|Open note]]

## Verification

[[03 Implementation/Queued audit checkpoints/Verification|Open note]]
