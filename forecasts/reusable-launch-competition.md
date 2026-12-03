---
title: "Operators that repeatedly launch orbital payloads on reused first stages"
id: "reusable-launch-competition"
period: "2026-11-28/2051-12-31"
evidence_cutoff: "2026-12-02"
updated: "2026-12-03"
lifecycle: "active"
---

# Operators that repeatedly launch orbital payloads on reused first stages

An operator that launches its own constellation can fly frequently while outsiders still struggle to book a slot. This worldwide forecast tracks who can repeatedly deliver to orbit with previously flown hardware, a possible input to commercial satellite, civil science and lunar schedules. The user supplied the 25-year horizon. We chose the flight thresholds and assigned subjective probabilities. [Common baseline](./index.md) · [European civil connectivity](./sovereign-orbital-connectivity.md) · [Commercial services and buyers](./commercial-space-services.md)

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term)

## Tree overview

The estimate for at least two operators in 2031 is **65%**. Three operators in 2036 have a **60%** chance after a 2031 success and a **25%** chance after a miss. Weighting both histories gives 65% × 60% + 35% × 25% = **47.75%** in 2036. The 2051 two-year test has an overall estimate of 47.75% × 80% + 52.25% × 55% = **66.9375%**, about **67%**.

The most likely next step along the selected history is a success at each checkpoint. That path runs through `two-operators` and `three-early` to `sustained-three-early`, with a **31.2%** path probability. The three-operator milestone in 2036 can therefore lead the selected history even though its combined probability across all histories is below half.

The underlying judgments use coarse increments. Decimal places in products show the calculation. The 2051 estimate owes much to the 55% judgment after a 2036 miss and has very low confidence. The [worked estimates and stress case](#judgments-about-fleet-readiness) show how the early outcomes drive the calculation.

```text
2026 baseline (index)
├── 2031 · Two or more operators deliver six reflights each: two-operators (65% | path 65%) [pending]
│   ├── 2036 · Three or more operators deliver six reflights each: three-early (60% | path 39%) [pending]
│   │   ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-three-early (80% | path 31.2%) [pending] *
│   │   └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-three-early (20% | path 7.8%) [pending] *
│   └── 2036 · Fewer than three operators deliver six each: fewer-early (40% | path 26%) [pending]
│       ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-fewer-early (55% | path 14.3%) [pending] *
│       └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-fewer-early (45% | path 11.7%) [pending] *
└── 2031 · Fewer than two operators deliver six each: fewer-than-two (35% | path 35%) [pending]
    ├── 2036 · Three or more operators deliver six reflights each: three-late (25% | path 8.75%) [pending]
    │   ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-three-late (80% | path 7%) [pending] *
    │   └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-three-late (20% | path 1.75%) [pending] *
    └── 2036 · Fewer than three operators deliver six each: fewer-late (75% | path 26.25%) [pending]
        ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-fewer-late (55% | path 14.4375%) [pending] *
        └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-fewer-late (45% | path 11.8125%) [pending] *
```

The group of operators can change between 2031, 2036 and 2050. If A, B and C meet the flight count in 2050, then A, B and D meet it in 2051, only A and B have sustained the cadence. That history goes on the below-threshold branch even though each year had three busy fleets.

## Flight evidence through 2 December 2026

Falcon 9 reached its first verified delivery on a recovered core 465 days after the programme's first recovery. Six matched civil and commercial deliveries show it reached the calendar-year threshold by 7 August 2018, within 495 days of its first qualifying delivery. In 2025 SpaceX reported 157 Falcon 9 launches with flown boosters. These are launch counts. For the 29 November 2026 CRS-25 mission, SpaceX records the first stage's ninth flight and NASA confirms delivery of cargo to the ISS. [Falcon 9 records](../wiki/tech/orbital-launch-stage-reuse.md#falcon-9) · [Observed ramp times](../wiki/concepts/booster-reflight-cadence.md#observed-milestones)

New Glenn flew its recovered core again after 157 days, and the customer confirmed that NG-3 left BlueBird 7 below the planned orbit. Work to restore launch capacity followed a shared-pad accident. EnduroSat reserved two launches, with the first planned for 2029. Long March 10B and Zhuque-3 have documented recoveries. Same-core delivery remains unverified for all three programmes in the records reviewed. [New Glenn flights, interruption and orders](../wiki/tech/orbital-launch-stage-reuse.md#new-glenn) · [Long March and Zhuque records](../wiki/tech/orbital-launch-stage-reuse.md#long-march-10b-and-zhuque-3)

The four programmes give a timing comparison with unequal follow-up and one verified six-delivery fleet. The timing helps judge what a ramp can require. The worldwide thresholds also allow qualifying operators outside this comparison. [Comparison limits](../wiki/concepts/booster-reflight-cadence.md#observed-milestones) · [Other stage and demand records](../wiki/tech/orbital-launch-stage-reuse.md#other-stage-and-demand-milestones)

## Judgments about fleet readiness

The scenario weights below are forecast judgments. Falcon's observed ramp fits within the remaining time to 2031, and its mature flight record and own constellation demand support continuity. The three named challengers are New Glenn, Long March 10B and Zhuque-3. Their recoveries and demand signals make a second fleet plausible. The open delivery milestones, the need for ready upper stages and sites, and the chance that several jobs depend on one buyer leave substantial room for a miss. Each row counts operators under the worldwide control rule. [Flight and demand records](../wiki/tech/orbital-launch-stage-reuse.md) · [Capacity and buyer constraints](../wiki/concepts/booster-reflight-cadence.md)

| Calendar 2031 history | Weight |
|---|---:|
| At least two qualify, including Falcon and at least one of the three named challengers. A challenger lines up the hardware, site and payloads for six delivered flights. | 55% |
| At least two qualify through another combination, such as Falcon and a later entrant, or two rivals during a Falcon interruption. | 10% |
| Fewer than two qualify and Falcon meets the threshold. Rivals lose calendar-year opportunities as hardware, site readiness or payloads slip. | 25% |
| Fewer than two qualify and Falcon misses the threshold. | 10% |

The first two rows give **65%**. The direct route gets just over half the weight because it requires one challenger to clear the observed gap within five years while the mature fleet maintains service. The alternative success route gets 10% because replacing a mature fleet or advancing a less documented entrant adds another uncertain step. For 2036 use the scenario weights conditional on the 2031 outcome. Early success makes it easier to retain at least two established operators and have capacity from a third. After an early miss, a reversible disruption leaves time for several operators to catch up, but broad delays in hardware and ready demand can persist. Alternate pathways retain room for turnover or new entrants. These weights apply to whole scenarios and allow common causes to affect several fleets or flights. [Ramp timing and shared constraints](../wiki/concepts/booster-reflight-cadence.md)

| 2031 outcome | Calendar 2036 history | Conditional weight |
|---|---|---:|
| At least two qualify | At least three qualify, including at least two of the 2031 qualifiers. A third fleet has sufficient hardware, site time and payload demand. | 50% |
| At least two qualify | At least three qualify with fewer than two of the 2031 qualifiers. Replacement fleets make up the difference. | 10% |
| At least two qualify | Fewer than three qualify. Delays or turnover limit available fleets. | 40% |
| Fewer than two qualify | At least three qualify, including Falcon and at least one named challenger. Temporary disruption clears or previously slow fleets accelerate. | 15% |
| Fewer than two qualify | At least three qualify through another combination, including potential replacement of a Falcon shortfall. | 10% |
| Fewer than two qualify | Fewer than three qualify. The slow ramp or limited demand persists across enough fleets. | 75% |

For a stress case, suppose a lost site or concentrated buyer withdrawal puts some near-threshold fleets below six. The capacity check illustrates how a ceiling of seven can become five after losing three site slots or four after losing three compatible payloads, with the other opportunities held fixed. Move 10 points from the first 2031 row to the Falcon-only row. After a 2031 success, move 15 points from the first 2036 row to a 2036 miss. After a 2031 miss, move 10 points from the first success row in that history to a 2036 miss. The resulting estimates are **55%** for 2031, **45%** and **15%** for 2036 conditional on early success and miss, and 55% × 45% + 45% × 15% = **31.5%** for 2036 overall. Propagating that result with the same distant weights gives 31.5% × 80% + 68.5% × 55% = **62.875%** for 2051. The transfers quantify sensitivity to a shared bottleneck. [Capacity stress examples](../wiki/concepts/booster-reflight-cadence.md#validation)

The observed ramp concerns an initial six-flight year. Evidence for keeping three independently controlled operators at or above twelve deliveries in each of two later years is sparse. The forecast carries forward **80%** after a 2036 success and **55%** after a miss in both central and stress calculations. Those judgments reflect a longer window for catch-up and the risk of consolidation or interruptions. [Ramp evidence and limits](../wiki/concepts/booster-reflight-cadence.md) · [Buyer concentration and access](../wiki/tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)

## Observable milestones

Count one launch when a payload reaches its intended orbit or agreed injection trajectory and the launch vehicle used a main first-stage core recovered from an earlier orbital launch attempt. A replaced engine can be part of a reused core. A standalone engine, side booster alone, fairing, capsule, ground firing or suborbital hop cannot establish main-stage reflight. Each qualifying mission counts once, irrespective of how many payloads fly. Include publicly documented government, commercial and operator-owned payloads around the world.

An operator controls the launch manifest and the decision to return stages to flight. Consolidate vehicles, licence holders and subsidiaries under the same controlling launch organisation. Separately managed fleets in one country can count where those decisions are demonstrably independent. An independent customer may still lack permission or the payload interfaces to use both. Confirm identity from operator flight histories, agency or customer delivery reports and control disclosures. Incomplete flight or ownership records leave a fork `unresolved` when they could change the result.

Match the launch date and flown core's identity to its earlier recovery. Then match the planned orbit or agreed trajectory to the customer's or agency's delivery confirmation, or to orbital evidence. Count CRS-25 once because the stage history and the confirmed cargo delivery refer to the same launch. NG-3 missed the agreed orbit and falls short of the delivery criterion. Orders, recoveries and ground tests establish earlier milestones. Apply the same verification to worldwide civil, commercial, public and captive payloads. [How flight records were matched](../wiki/tech/orbital-launch-stage-reuse.md#validation) · [Cadence milestones](../wiki/concepts/booster-reflight-cadence.md#observed-milestones)

**2031 and 2036** count operators with six or more qualifying flights in that calendar year. The first gate needs two operators and the second needs three. **2050 and 2051** require the same three or more operators each to deliver at least twelve such flights in each year. This requires at least 72 deliveries in the combined window. Neither regular spacing nor twelve flights of the same individual booster is required.

## Near term

### 2031 — Two operators deliver six reflights each

- **Inherited path**: `index`
- **Question**: Will two separately controlled operators each deliver six qualifying flights in calendar 2031?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-12-02`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `two-operators` | Two or more operators deliver six reflights each | 65% | 65% | `low` | `pending` | `active` |
| `fewer-than-two` | Fewer than two operators deliver six each | 35% | 35% | `low` | `pending` | `active` |

- **`two-operators`**: The 55% Falcon-plus-challenger scenario and the 10% alternative route both reach the threshold. Repeat purchases or captive demand can fill a second manifest where a fleet has demonstrated delivery. [Flight and booking records](../wiki/tech/orbital-launch-stage-reuse.md) · [Ramp timing](../wiki/concepts/booster-reflight-cadence.md)
- **`fewer-than-two`**: The 25% Falcon-only scenario and 10% with Falcon short of six allow upper-stage, site, payload and control constraints to keep the tally below two. [Capacity constraints](../wiki/concepts/booster-reflight-cadence.md#validation) · [Delivery and control evidence](../wiki/tech/orbital-launch-stage-reuse.md)
- **Validation & revision signals**: Check first intended-orbit deliveries on recovered cores, manifested replacement payloads and the number of slot and upper-stage opportunities available together. Verify who controls both schedules and return-to-flight decisions.

## Medium term

### 2036 — A third operator after two established fleets

- **Inherited path**: `two-operators`
- **Question**: Will three operators each deliver six qualifying flights in calendar 2036?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-12-02`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `three-early` | Three or more operators deliver six reflights each | 60% | 39% | `low` | `pending` | `active` |
| `fewer-early` | Fewer than three operators deliver six each | 40% | 26% | `low` | `pending` | `active` |

- **`three-early`**: Retention of at least two qualifiers with an additional fleet contributes 50%, and turnover with enough replacement capacity contributes 10%. Captive demand or repeat sales and usable upper stages can support independently controlled manifests. [Cadence constraints](../wiki/concepts/booster-reflight-cadence.md) · [Programme and buyer records](../wiki/tech/orbital-launch-stage-reuse.md)
- **`fewer-early`**: In 40% of early-success histories, replacement opportunities and compatible demand remain insufficient for three in the same year. [Capacity and buyer concentration](../wiki/concepts/booster-reflight-cadence.md) · [Buying access](../wiki/tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)
- **Validation & revision signals**: Look for a third independent manifest with repeat accepted deliveries and for outside customers' ability to switch away from a grounded fleet.

### 2036 — A third operator after a slow start

- **Inherited path**: `fewer-than-two`
- **Question**: Will three operators each deliver six qualifying flights in calendar 2036?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-12-02`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `three-late` | Three or more operators deliver six reflights each | 25% | 8.75% | `low` | `pending` | `active` |
| `fewer-late` | Fewer than three operators deliver six each | 75% | 26.25% | `low` | `pending` | `active` |

- **`three-late`**: A 15% catch-up route includes Falcon and at least one named challenger. Alternate combinations contribute 10%. Temporary disruption can clear while ready buyers fund repeat service. [Timing and shared interruptions](../wiki/concepts/booster-reflight-cadence.md) · [Flight and order milestones](../wiki/tech/orbital-launch-stage-reuse.md)
- **`fewer-late`**: The remaining 75% allows upper-stage, payload and site constraints to persist or return in several fleets, despite early recoveries. [Capacity check](../wiki/concepts/booster-reflight-cadence.md#validation) · [Recoveries and delivery status](../wiki/tech/orbital-launch-stage-reuse.md)
- **Validation & revision signals**: Check whether delays end in matched deliveries and confirmed independent schedules or recur across ground, hardware and payload readiness.

### 2051 — Sustained cadence after early competition and a third fleet

- **Inherited path**: `three-early`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-02`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-three-early` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 80% | 31.2% | `very-low` | `pending` | `active` |
| `below-cadence-three-early` | Fewer than three operators reach the two-year cadence | 20% | 7.8% | `very-low` | `pending` | `active` |

- **`sustained-three-early`**: Early three-fleet operation leaves time for multiple buyers to fund replacement launches. The early-ramp evidence concerns a lower threshold, so the inherited 80% remains a very-low-confidence judgment. [Observed milestones and buyer constraints](../wiki/concepts/booster-reflight-cadence.md) · [Buyer access](../wiki/tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)
- **`below-cadence-three-early`**: Consolidation, a major customer exit or a lengthy grounding can still reduce the count in one year. [Repeat-delivery constraints](../wiki/concepts/booster-reflight-cadence.md)
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2051 — Sustained cadence after early competition and a slower third fleet

- **Inherited path**: `fewer-early`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-02`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-fewer-early` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 55% | 14.3% | `very-low` | `pending` | `active` |
| `below-cadence-fewer-early` | Fewer than three operators reach the two-year cadence | 45% | 11.7% | `very-low` | `pending` | `active` |

- **`sustained-fewer-early`**: Early competition survived through 2031 and later entrants have more than a decade after the 2036 miss. The initial-ramp record gives limited evidence for the two-year test, so this branch carries forward the 55% judgment. [Ramp evidence](../wiki/concepts/booster-reflight-cadence.md) · [Demand and buying access](../wiki/tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)
- **`below-cadence-fewer-early`**: A few fleets can gain scale while rivals still lack funded flights and simultaneous capacity. [Annual capacity and concentrated demand](../wiki/concepts/booster-reflight-cadence.md)
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2051 — Sustained cadence after three fleets catch up

- **Inherited path**: `three-late`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-02`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-three-late` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 80% | 7% | `very-low` | `pending` | `active` |
| `below-cadence-three-late` | Fewer than three operators reach the two-year cadence | 20% | 1.75% | `very-low` | `pending` | `active` |

- **`sustained-three-late`**: The 2036 recovery brings several operating fleets into the longer window. The observed initial ramp gives limited evidence on lasting effects of the 2031 miss, so this branch carries forward 80% as in the other 2036 success history. [Ramp evidence and limits](../wiki/concepts/booster-reflight-cadence.md) · [Repeat demand](../wiki/tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)
- **`below-cadence-three-late`**: A grounding, lost buyer or merger can interrupt the original or replacement fleets. [Shared capacity constraints](../wiki/concepts/booster-reflight-cadence.md)
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2051 — Sustained cadence after both early milestones are missed

- **Inherited path**: `fewer-late`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-02`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-fewer-late` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 55% | 14.4375% | `very-low` | `pending` | `active` |
| `below-cadence-fewer-late` | Fewer than three operators reach the two-year cadence | 45% | 11.8125% | `very-low` | `pending` | `active` |

- **`sustained-fewer-late`**: New funded buyers and operators still have time to emerge after both misses. The initial-ramp evidence gives limited guidance on the later persistence test, so this branch carries forward the same 55% judgment as the other 2036 miss history. [Milestone evidence](../wiki/concepts/booster-reflight-cadence.md) · [Fleet demand evidence](../wiki/tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)
- **`below-cadence-fewer-late`**: Persistent concentration in hardware, site opportunities or buying can leave too few independently controlled fleets. [Capacity and buyer constraints](../wiki/concepts/booster-reflight-cadence.md)
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

## What a launch customer can infer

One constellation or national programme can buy enough flights to preserve an additional operator. An independent satellite buyer gains bargaining power only when the competing operators can serve its orbit, interfaces and schedule and are allowed to take its order. Even if six deliveries spread a pad's annual fixed costs, they also require six usable upper stages or a functioning upper-stage reuse system. The first stage alone cannot resolve that bottleneck.

A simple cost check illustrates why the ticket price stays open. For fixed annual costs of 100 illustrative units, six launches allocate 16.7 units per launch and twelve allocate 8.3. Then add upper-stage production or refurbishment, recovery, inspection, integration and insurance, and divide by **mass actually delivered to the specified orbit**. Capacity advertised for a completely full vehicle can overstate a buyer's saving. NASA's 2018 cargo audit records in-kind accommodations on one mission using a flown booster and the possibility of a small discount under a later contract. Price depends on what a particular buyer secures. Track comparable bookings, accepted mass and access to alternative launch slots in 2041 and 2046. [Cost per delivered kilogram and contract terms](../wiki/tech/orbital-launch-stage-reuse.md) · [NASA Inspector General, pp. 29–30](https://oig.nasa.gov/wp-content/uploads/2024/02/ig-18-016.pdf?emrc=67c3d2b2710c5) · [Open questions on cost and buyers](../open-questions.md)

In April 2025 US Space Systems Command projected 28, 19 and seven missions for SpaceX, ULA and Blue Origin respectively in one procurement. These 54 assignments span the ordering period and can use new hardware. They do not imply six reflights per supplier in any calendar year. A government buying assured access can keep a third supplier in business on a few orders while a civil science team still lacks a suitable flight. In 2041 look for two eligible quotations for the same unaffiliated civil payload. By 2046 check whether both suppliers have delivered comparable orders. Defence purchases and an operator’s own constellation can support the fleet while leaving civil prices and spare slots unobserved. [Projected orders and actual assignments](../wiki/society/launch-service-procurement.md) · [Space Systems Command’s 2025 award](https://www.spaceforce.mil/News/Article-Display/Article/4146459/space-systems-command-awards-national-security-space-launch-phase-3-lane-2-cont/)

## Revision history

- **2026-12-03** Corrected the CRS-25 example. Matching SpaceX's stage history to NASA's delivery record establishes one verified reflight delivery in 2026 for the established Falcon 9 fleet. [Session record](../sessions/2026-12-03-booster-reflight-cadence.md)

- **2026-12-03** Revised the 2031 success estimate from 70% to 65% and the two 2036 success conditionals from 70% and 30% to 60% and 25%. The dated recovery-to-delivery comparison puts more weight on incomplete delivery evidence and on the conjunction of capacity and funded demand. Updated the six early outcome probabilities and all eight 2051 path probabilities. The 2036 and 2051 marginals move from 58% and 69.5% to 47.75% and 66.9375%. The 2051 conditional inputs are carried forward. Evidence cutoff is 2 December 2026. [Session record](../sessions/2026-12-03-booster-reflight-cadence.md)

- `2026-11-30` Specified fleet turnover and the requirement for the same operators in the final two years. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- **2026-11-28** Initial forecast of repeated first-stage use across separately controlled operators. [Session record](../sessions/2026-11-28-space-events-to-2051.md)
- **2026-11-28** Reduced the 2031 estimate from 80% to 70% for correlated pad downtime and the transition from recovery to repeated delivery. The subsequent conditional weights are retained. The 2036 and 2051 marginals move from 62% and 70.5% to 58% and 69.5%. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)
- **2026-11-28** Stress-tested all seven forks against concentrated orders and pad interruptions. The 2051 result under those assumptions is 59.7%. [Cross-check](../sessions/2026-11-28-space-exploration-stress-test.md)
