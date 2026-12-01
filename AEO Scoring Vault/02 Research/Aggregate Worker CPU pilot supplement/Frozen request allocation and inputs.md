---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-cpu-aggregate-pilot.md#frozen-request-allocation-and-inputs"
---


# Frozen request allocation and inputs — Aggregate Worker CPU pilot supplement

[[02 Research/Aggregate Worker CPU pilot supplement|Aggregate Worker CPU pilot supplement]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/phase-2-cpu-aggregate-pilot.md#frozen-request-allocation-and-inputs)

Before any benchmark request, freeze a maximum of 30 authenticated admitted requests: nine small, ten medium, ten large and one oversized-error request. Stop at the first observed CPU-limit exceedance, platform quota error or HTTP 5xx; record actual attempted and successful counts, including any unattempted cases. These are permit caps for admitted work, not a platform-enforced cap on unsolicited traffic or account-wide spending. Analytics access is currently rate-limited; wait for recovery instead of repeatedly querying, and report headroom as unknown unless measured.

The reviewed Worker bundle SHA-256 is `104b2dac12d02a2b4c45e144f85d9053daf90e3e17e453f6c279972d6299b5ef`; the static index SHA-256 is `6f8747a193ae48994995fca44958c4b2f962d0d8cb87e60f929661363a8d4e67`. The exact fixed workload input bytes and SHA-256 values are:

| Workload | Bytes | SHA-256 |
| --- | ---: | --- |
| small | 2,048 | `eb3a3d1dbb09eecccc671072069468918073dca1c979b9e7a964fec588a49cc8` |
| medium | 131,072 | `91cee44ec79a313be02d2a31e1db7aec540ef5937af8b77e4625292e998d9c63` |
| large | 1,048,576 | `cc88b3c03329ac50092b29e3450b77f206920521c12f82917f3e7955e459b3a9` |
| error | 1,048,577 | `154b8ed3c2383ce429058768595935faf7851b5c38db2b1732594be1d88bc05a` |
