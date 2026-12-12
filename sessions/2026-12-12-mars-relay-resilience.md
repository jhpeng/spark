---
date: 2026-12-12
topic: mars-relay-resilience
---

# Session: mars-relay-resilience

## Ideas discussed

- **User premise.** The user chose Mars relay resilience for Adrian 004 and supplied no probabilities or assumptions about future missions.
- **Observed operations.** Other orbiters took over traffic after MAVEN lost contact. Odyssey shut down on 7 December 2026. Perseverance’s November interruption involved its own radio. None of those records connects a particular lost booking to a substitute pass and the receipt of new science on Earth.
- **Agent extrapolation, timing check passed.** A partner can deliver an observation within 30 days. In the scheduled Mars Express demonstration, two Curiosity images took 57.66 and 57.52 hours from acquisition to the end of Earth reception, including light travel. Matching archive records placed both acquisitions on 3 October 2012 despite differing agency accounts. A direct link can preserve contact with little room for science. One 2005 plan left about 12.7 − 7 = 5.7 Mbit after engineering. Neither example supplies an outage recovery rate.
- **Agent extrapolation, reworked.** The November forecast combined losing a booked pass and a partner delivering new science. Separating those events distinguishes an untested backup from one that failed. A more reliable primary can reduce the number of rescues even as the chance of success after a loss rises. Robotic operation fits the shared baseline. No canon change was needed.

The forecast keeps the 75% / 25% weights for qualifying partner science in 2032–2036. The revised 2047–2051 estimates have **very low confidence**.

| Earlier partner science | Lost pass | Timely partner delivery given loss | Both events given the earlier history | Share of all histories with both events |
|---|---:|---:|---:|---:|
| Yes | 54% | 60% | 32.4% | 24.3% |
| No | 35% | 40% | 14% | 3.5% |

Across both histories, the chance of loss is **49.25%**. The chance of loss followed by timely delivery fell from **30% to 27.8%**. Among histories with a loss, including users without backups, the recovery estimate is 27.8% ÷ 49.25% ≈ **56.45%**. Choosing the likelier outcome at each fork gives the 24.3% path through early science, loss and recovery. Early science without a loss is the largest single ending at 34.5%.

## Decisions

The user selected the Mars topic.

> A

During the survey the user asked about access to their browser.

> How you do web search? Did you use my chrome?

Researchers used built-in search, separate temporary Chrome profiles for public pages, public downloads and PDF tools. They did not use the user’s browsing session.

Three of six requirements failed the first independent review. The user’s initial decision was superseded before the approval pass finished.

> approve

> `changes: fix R3, R4 and R6`

- **R3.** Count commitments by any regular orbiter, including a pass lost before 2047 when the interruption continues to affect the active user in 2047. Public service follows the operator and commercial service follows control of allocation. A different qualifying orbiter must take over during that interruption. Acquisition must start after onset and Earth must finish receiving that observation within 720 hours inclusive, both in 2047–2051 UTC. A confirmed loss can stand even if delivery remains unresolved.
- **R4.** Test costs alone do not establish who pays for operations. Domestic service and funded engineering cooperation can continue without early partner science. We raised assumed sustained use among active histories in that branch from 25% to 50%. Loss there rose from 28% to 35%, raising the December joint estimate across histories from 27.1% to 27.8%.
- **R6.** Both editions now allow engineering cooperation without early science. Six missing explanations per edition were restored in the forecast inspector.

All three scorers passed all six revised requirements. Checks covered 39 sources, 54 case histories, six terminal paths totaling 100% and 12 sensitivity scenarios. The user approved the revised forecast without supplying sector scores.

> approve

The user accepted all five changes to Adrian.

> apply all proposals.

| Proposal | Title | Final status |
|---|---|---|
| P1 | Score the last eligible revision on a tied date | applied |
| P2 | Compare the same cases across a forecast split | applied |
| P3 | Challenge the reason for a conditional estimate | applied |
| P4 | Check the rendered outcome inspector in both editions | applied |
| P5 | Give the improvement worker one completion rule | applied |

The user then approved the retrospective.

> approve

## Entries created or changed

- [Mars relay resilience](../wiki/tech/mars-relay-resilience.md) · [Taiwan edition](../wiki-tw/tech/mars-relay-resilience.md) — new technical draft covering failures, bookings, partner tests, data capacity and receipt records.
- [International space exploration](../forecasts/international-space-exploration.md#returning-science-through-another-programme’s-mars-orbiter) · [Taiwan edition](../forecasts-tw/international-space-exploration.md) — revised only the Mars relay tree. Two 2051 forks became four. Six outcomes were added, two success IDs retained with new parents and probabilities, and two former complements retired.
- [Integrated outlook](../forecasts/index.md) · [Taiwan edition](../forecasts-tw/index.md) — updated the relay sequence and the limits on carrying its probabilities across other mission histories.
- [Shared support question](../open-questions.md#can-separately-led-exploration-programs-keep-operating-when-shared-support-is-unavailable) · [Taiwan edition](../open-questions-tw.md) — separated the evidence needed for loss and delivery from tests of ground systems and crew support.

## Open questions raised

- Which schedules, cancellations and receipts can connect one lost booking to a specific substitute pass and observation? How often do missions have sustained bookings, including those without backup?
- How much tested capacity remains when missions compete for a slot or the busiest or only compatible orbiter fails? Can missions restore full traffic or continue through a shared ground failure? Should a future forecast separate an absence of active missions from uninterrupted service?
- Two [follow-ups](../adrian/improve/mars-relay-resilience.md) need context after the retrospective. P1 fixed same-day selection in I7 and passed all 24 orderings of a test with tied, older and late forecasts. The forecast text still cites the 134 snapshots before the final four additions brought the total to 138. No resolution was due and no real Brier score was available. I8 remains open for the inherited 2036 explanations and revision signals, which are absent from both inspectors despite visible shared prose.
