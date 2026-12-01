---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#revision-6-before-the-remaining-real-revalidation"
---


# Revision 6 before the remaining real revalidation — Complete-report release validation

[[02 Research/Complete-report release validation|Complete-report release validation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/report-release-validation.md#revision-6-before-the-remaining-real-revalidation)

The revision 5 grader leaves a referral-only care attribute unknown, but the decoder can still accept the same referral as a plausible proposed care fact. A navigation heading, “Shipping & Returns NEED HELP?”, can also be accepted as a literal returns fact without supplying policy terms. Reject care referrals and headings alone as proposed care facts, and reject policy headings and referrals alone for both proposed and literal policy facts, while preserving actual instructions and policy terms alongside them. Clarify the extraction instruction that attribute facts require actual values or instructions and policy facts require actual terms; a guide or care referral or heading alone does not qualify. This clarifies the existing source-support gate and does not change category expectations or scoring weights. Bump the release ID and cache namespace; rerun the frozen source-bound evaluations and review the new exact real input and request before the remaining call.

Retain all nine previous actual invocations and the ten-call ceiling. The original historical reservations and outcomes remain recorded. Under the approved reconciliation policy, completed calls settle against verified provider usage; missing or unverifiable usage remains subject to the existing conservative admission rules. A current account receipt and ordinary ledger admission remain required before another call. The release gates and unsupported-proposal threshold remain unchanged.
