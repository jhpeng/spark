---
date: 2026-12-10
topic: iris2-civil-service
---

# Session: Bringing IRIS² into civil service

Adrian iteration 003 examined how the timing of first civil use changes the likelihood that a new public order delivers service in 2037–2041. The [European public satellite connectivity forecast](../forecasts/sovereign-orbital-connectivity.md) uses evidence through 10 December 2026. After a miss in 2031, the forecast assigns a 70% chance of a qualifying order and delivery if service begins by 2036 and 25% if the delay continues.

## Ideas discussed

- **What proves first use (observations and agent extrapolation).** Cyprus received Greek satellite capacity through the GOVSATCOM Hub. That receipt establishes use of the pool while leaving IRIS² carriage unproven. The agents proposed the same test for both first-use windows. Match an EU member state’s civil authority, date, duty and operational IRIS² capacity to one delivery. Incomplete records leave the result unresolved. [Commissioning evidence](../wiki/tech/governmental-satellite-service-commissioning.md)
- **Recovery after a miss (agent extrapolation, arithmetic verified).** The estimate for first use by 2031 stayed at 60%. Among genuine misses, the agents assigned equal weight to cases with and without commissioned capacity, with respective recovery chances of 80% and 40%. That gives 60% recovery conditional on a miss and 84% first use by 2036 across all histories. The two observed customers shared relay infrastructure, so their experience alone cannot establish a recovery frequency. [Purchasing and delivery precedents](../wiki/society/pooled-satellite-connectivity.md)
- **Who pays for another delivery (agent extrapolation, arithmetic verified).** The agents judged a public buyer more likely to renew after staff had used the service. Early use, recovery and continued delay carry 60%, 24% and 16% of the total probability. Applying purchase and delivery estimates of 80%, 70% and 25% gives 48 + 16.8 + 4 = 68.8% overall, up from 68%. Among 2031 misses the estimate rose from 50% to 52%. [Calculation and sensitivity](../forecasts/sovereign-orbital-connectivity.md#what-changes-after-a-delay)
- **Who uses the service in 2050 and 2051 (agent extrapolation, assumption tested).** Applying the same access rates to histories with the same funding result gives 59.08% recurring cross-border use and 21.994% recurring cross-border use with a qualifying crisis draw. The [timeline](../forecasts/index.md) follows early use, a funded delivery, recurring cross-border use and no qualifying draw. That particular path has 20.16% probability. Holding the funded group’s totals and the selected cross-border rate fixed allows a 14–57.3% draw rate on the selected history, enough to reverse the final choice.

## Decisions

- **Topic pick.** The user chose first civil use of IRIS² with `B`. The agents supplied the criteria and estimates. No canon claim changed.
- **Result review.** The user replied `approve` without sector scores. R3–R5 passed. Two evidence requirements failed at first scoring and remain open in the [topic improvements](../adrian/improve/iris2-civil-service.md).
  - **R1 → I2.** Two of three scorers failed the commissioning dates. SES and the Commission gave 6 and 7 August 2026 for signature. The fifth ticket repaired an Airbus link, but the ESA and Airbus accounts still imply 175 and 176 days from the relay test to service.
  - **R2 → I1.** All three scorers rejected the claim that the March signatures established Norwegian and Icelandic eligibility. The review found that Article 20 required mutual notification. The registers showed EU notification on 30 October and left the partner and effective dates blank.
- **Validation.** Independent checks reproduced the 40 outcomes and 100% terminal probability in both editions. The repository checks passed across 113 forks and 116 pages. The iteration added 40 [prediction snapshots](../adrian/predictions.tsv), bringing the total to 115. No resolved outcome had a pre-deadline snapshot for a Brier score.
- **Retrospective and closure.** On 12 December the user approved the retrospective and rejected every proposed skill change. Adrian’s instructions stayed unchanged.

> I want to first finish this iter. Don't apply any proposals. Mark  step 6 done. And start working on step 7.

| Proposal | Title | Final status |
| --- | --- | --- |
| P1 | Reconcile conflicting source records before closing the build | rejected |
| P2 | Verify inherited eligibility before planning | rejected |
| P3 | Challenge the estimate most exposed to contrary evidence | rejected |
| P4 | Test where adjacent outcome definitions diverge | rejected |

## Entries created or changed

| Pages | Scope |
| --- | --- |
| [Commissioning a government satellite service](../wiki/tech/governmental-satellite-service-commissioning.md) · [Taiwan Traditional Chinese](../wiki-tw/tech/governmental-satellite-service-commissioning.md) | New technology draft, established grounding. Distinguishes deployment, access, testing and operational civil use. |
| [Pooling and allocating satellite bandwidth](../wiki/society/pooled-satellite-connectivity.md) · [Taiwan Traditional Chinese](../wiki-tw/society/pooled-satellite-connectivity.md) | Updated society draft, established grounding. Traces public orders through delivery and documents the first pool term’s reserve limits. |
| [European public satellite connectivity](../forecasts/sovereign-orbital-connectivity.md) · [Taiwan Traditional Chinese](../forecasts-tw/sovereign-orbital-connectivity.md) | Updated the active tree with recovery in 2032–2036 and separate later orders, access and crisis outcomes for the two delayed histories. |
| [Forecast index](../forecasts/index.md) · [Taiwan Traditional Chinese](../forecasts-tw/index.md) | Updated the selected history through 2051 and distinguished its probability from the totals over all histories. |
| [Open questions](../open-questions.md) · [Taiwan Traditional Chinese](../open-questions-tw.md) | Added questions on fleet attribution, proof of a miss and new funding matched to accepted service. |

The [iteration ledger](../adrian/ledger.tsv) counts each language pair once. Identifying forks by parent and deadline gives 11 additions and five retirements, taking the tree from 11 to 17 forks. The 38 changed outcome rows comprise 26 new IDs and 12 retirements. All 14 retained IDs kept their numerical weights. Two gained clearer first-use criteria. The tree grew from 26 to 40 active outcomes.

## Open questions raised

- Which dated receipts identify the civil user and operating fleet together? What complete accounting could establish a miss by 2031 or 2036?
- Which later orders incurred a fresh obligation beyond the concession and delivered accepted service in 2037–2041? Would a successor-only delivery settle the purchase while leaving original-fleet first use open?
- Which records resolve the conflicting dates and establish when each partner became eligible? How would a broader comparison including stalled or cancelled programmes change recovery and renewal estimates? How would late delivery and abandonment affect partner access differently? [Outstanding evidence and sensitivity tests](../adrian/improve/iris2-civil-service.md)
