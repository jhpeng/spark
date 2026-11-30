---
date: 2026-11-30
topic: Which earlier events belong on a forecast path?
---

# Which earlier events belong on a forecast path?

## Ideas discussed

The user asked for a correction to the substance of the forecast paths. The choice of dependencies to remove, the decision to carry forward the 28 November evidence cutoff, and the following interpretations are agent judgments. The review used the existing milestone definitions, observation windows and cited evidence. It introduced no new observation or calibration sample.

## Decisions

Four topics contained a forecast attached to a different mission, customer base or century of activity. The revised trees keep the previous overall estimates to their stated precision. Their new roots make no joint forecast with the removed parent. The old outcomes, IDs, conditional estimates and dated criteria remain in the [previous forecast edition](https://github.com/jhpeng/spark/tree/e42351cb7c9ab65a72ad278aefd61ecd2b8c9cf2/forecasts).

| Topic | Why the parent changed | What carries forward |
|---|---|---|
| [Apophis and Europa](../forecasts/robotic-flyby-science.md) | Returning an Apophis image changes neither Clipper’s trajectory nor the landing-site information available at Europa. | The old Clipper estimate was 85% on both Ramses outcomes. With and without timely Europa science, the surface-return weights remain 20% and 10%. Their contributions are 17% and 1.5%. The former 55.25% for both early missions was a joint estimate under the old equal-conditionals assumption. |
| [Commercial services](../forecasts/commercial-space-services.md) | Observing who pays for station services in 2051 does not identify who buys a planetary survey a century later. | The four former positive deep-space paths contributed 7.8%, 6.825%, 2.1% and 4.4625%. The standalone estimate is 21% after rounding, with an explicit complementary 79%. The 24.75% station revenue result is unchanged. |
| [International exploration](../forecasts/international-space-exploration.md) | Two robotic programmes can keep flying while crew transport goes unfunded. The active Mars outcomes use crew arrivals, handovers and gaps. The smaller association between robotic lunar and planetary science remains a judgment about shared funding and tracking. | Applying the former 30/45/25 and 15/40/45 splits to the 78.75% and 21.25% planetary histories gives 26.8125%, 43.9375% and 29.25%. The stand-alone Mars weights are 27%, 44% and 29%. |
| [Orbital computing](../forecasts/orbital-computing-market.md) | An agency buying faster sensor products and a private customer sending inputs up from Earth solve different problems. The former purchase need not involve the future cloud operator. | The old early-sale contributions sum to 44% + 8% = 52%. For the late megawatt milestone, 52% × 20% + 48% × 5% = 12.8%. The alternative high-launch-cost scenario still gives about 7.9%. |

The [Mars sample tree](../forecasts/mars-sample-return.md) illustrates a necessary dependency. Among histories missing the 2036 deadline, half still deliver material by 2051. Of those late deliveries, 40% receive a qualifying foreign instrument measurement before the same deadline. The late-access path contributes 40% × 50% × 40% = 8% from baseline. Adding the early contribution gives 47%. A lab’s permission to see digital data does not reach this branch.

## Entries changed

Both language editions of all thirteen forecast topics and their indexes were updated. The remaining topics keep their estimates and inherited histories.

- [Lunar outposts, industry and settlement](../forecasts/lunar-expansion.md) distinguishes a missing survey from equipment failure, and separates operating hardware, funded users and the ten-year residence threshold.
- [Crewed exploration](../forecasts/crewed-exploration-to-mars.md) distinguishes single-flight cargo from access to supplies at the crew’s landing site. The Earth-return deadline still applies to a late first landing.
- [Coastal spaceports](../forecasts/coastal-spaceports.md) allows work to be underway at a missed completion deadline and allows shoreline protection on a history without a civil flight.
- [Launch competition](../forecasts/reusable-launch-competition.md) specifies operator turnover and the same-operator test spanning both final years.
- [Security launch and civil science](../forecasts/security-launch-and-planetary-science.md) resets both deliveries at the start of each decade’s window. Earlier suppliers can leave and later operators can qualify.
- [Settlement government](../forecasts/settlement-government.md) distinguishes a resident’s primary home from an extended crew tour and a public council from a company exercising delegated authority.
- [Debris removal](../forecasts/orbital-debris-removal.md) confines the 7.55% cost-sharing estimate to histories that also meet the specified repeat-order and end-payer tests.
- [European connectivity](../forecasts/sovereign-orbital-connectivity.md) distinguishes EU procurement from foreign use and a quiet operating period from a failed emergency allocation.

The [index](../forecasts/index.md) now lists 21 trees across the same 13 topics. The review compared parentage, sibling totals, exact path products, displayed rounding and terminal sums against the fork records in both languages. The resulting 107 forks have 146 leaves across the 21 separately normalized trees.

## Open questions

The review adds no new physical premise. The existing [question register](../open-questions.md) tracks the outstanding empirical checks. Joint probabilities for the separated events would require evidence about shared exposure or an explicit scenario assumption.
