---
title: "Operators that repeatedly launch orbital payloads on reused first stages"
id: "reusable-launch-competition"
period: "2026-11-28/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-30"
lifecycle: "active"
---

# Operators that repeatedly launch orbital payloads on reused first stages

An operator that launches its own constellation can fly frequently while outsiders still struggle to book a slot. This worldwide forecast tracks who can repeatedly deliver to orbit with previously flown hardware, a possible input to commercial satellite, civil science and lunar schedules. The user supplied the 25-year horizon. We chose the flight thresholds and assigned subjective probabilities. [Common baseline](./index.md) · [European civil connectivity](./sovereign-orbital-connectivity.md) · [Commercial services and buyers](./commercial-space-services.md)

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term)

## Tree overview

The subjective estimate for at least two operators in 2031 is **70%**. Weighting early success and delay gives 70% × 70% + 30% × 30% = **58%** for three or more operators in 2036. Histories with the same 2036 result retain the same 2051 weights. For the stricter two-year test the estimate is 58% × 80% + 42% × 55% = **69.5%**.

With the remaining weights held fixed, a 50–90% range for the first gate yields 50–66% for 2036 and 67.5–71.5% for 2051. The distant estimate owes much to the assumed 55% chance of catching up in fifteen years following a 2036 miss.

If constellation work sustains only one operator or a rival loses a launch site, assign 60% to the 2031 gate and 65%/25% to the two 2036 paths. Their sum gives 49% for three operators in 2036. At 75%/45% for sustained cadence conditional on meeting/missing 2036, the 2051 estimate falls to 59.7%. This stress case allows mergers, exit and grounding in a scoring year despite earlier flight experience. The central 69.5% still has support from multiple US and Chinese teams recovering hardware, with potential orders from both national and constellation buyers. Track the second and third operators’ actual payload deliveries. [Reflight and payload records](../wiki/tech/orbital-launch-stage-reuse.md)

```text
2026 baseline (index)
├── 2031 · Two or more operators deliver six reflights each: two-operators (70% | path 70%) [pending]
│   ├── 2036 · Three or more operators deliver six reflights each: three-early (70% | path 49%) [pending]
│   │   ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-three-early (80% | path 39.2%) [pending] *
│   │   └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-three-early (20% | path 9.8%) [pending] *
│   └── 2036 · Fewer than three operators deliver six each: fewer-early (30% | path 21%) [pending]
│       ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-fewer-early (55% | path 11.55%) [pending] *
│       └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-fewer-early (45% | path 9.45%) [pending] *
└── 2031 · Fewer than two operators deliver six each: fewer-than-two (30% | path 30%) [pending]
    ├── 2036 · Three or more operators deliver six reflights each: three-late (30% | path 9%) [pending]
    │   ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-three-late (80% | path 7.2%) [pending] *
    │   └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-three-late (20% | path 1.8%) [pending] *
    └── 2036 · Fewer than three operators deliver six each: fewer-late (70% | path 21%) [pending]
        ├── 2051 · The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051: sustained-fewer-late (55% | path 11.55%) [pending] *
        └── 2051 · Fewer than three operators reach the two-year cadence: below-cadence-fewer-late (45% | path 9.45%) [pending] *
```

The group of operators can change between 2031, 2036 and 2050. If A, B and C meet the flight count in 2050, then A, B and D meet it in 2051, only A and B have sustained the cadence. That history goes on the below-threshold branch even though each year had three busy fleets.

## Flight evidence through November 2026

The [stage identities and payload delivery records](../wiki/tech/orbital-launch-stage-reuse.md) distinguish a recovery, a reflight and delivery to the required orbit.

| Programme | What the record establishes |
|---|---|
| US operators | SpaceX's June 2026 prospectus reports 159 launches with previously flown boosters in 2025. On 25 August 2026, one Falcon first stage flew its 37th mission as the vehicle launched 29 Starlink satellites to low Earth orbit. Blue Origin's NG-2 landed a first stage after delivering NASA's ESCAPADE spacecraft in November 2025. That stage flew again on NG-3 in April 2026, but the upper stage placed BlueBird 7 too low for sustained operations according to the payload owner. A booster reflight can coincide with a failed payload delivery. [SpaceX prospectus](https://content.spacex.com/cms-assets/FINAL_Documents%20and%20Updates/SpaceX%20-%20EU%20Prospectus%20%28Approved%20by%20Bafin%29%20-%20June%205%2C%202026.pdf) · [Falcon flight record](https://www.spacex.com/launches/sl-10-49) · [Blue Origin NG-2](https://www.blueorigin.com/news/new-glenn-launches-nasa-escapade-lands-fully-reusable-booster) · [Blue Origin NG-3 mission webcast](https://www.blueorigin.com/missions/ng-3) · [AST SpaceMobile's April filing](https://www.sec.gov/Archives/edgar/data/1780312/000149315226018012/ex99-1.htm) |
| Chinese operators | CASC reported orbital delivery and first-stage recovery at sea on the inaugural Long March 10B flight on 10 July 2026. LandSpace reported orbital delivery and first-stage landing on land on Zhuque-3 Y2 on 19 August. By 20 November inspections and ground acceptance tests of its nine recovered engines were reported. Evidence for commercial cadence would identify the previously flown stage on each subsequent payload delivery. [CASC flight report](https://www.spacechina.com/n25/n2014789/n2014804/c4646845/content.html) · [LandSpace flight report](https://www.landspace.com/news-detail.html?itemid=76) · [November visit to the engine team](https://tv.cctv.com/2026/11/20/VIDERvRFVySq9qlHaKReCem1261120.shtml) |
| European operators | In January 2026 Eutelsat signed a multi-launch agreement with MaiaSpace. On 29 October ESA's Prometheus programme completed engine firings on the P5 test bench. The first record identifies a customer and the second an engineering milestone. Flight dates and recoveries must still be checked against mission records. [Customer agreement](https://www.eutelsat.com/media-press/media-centre/news/eutelsat-signs-launch-agreement-maiaspace-future-leo-satellite) · [ESA test report](https://www.esa.int/media/about-us/directorates/space-transportation/space-transportation-strategy/first-prometheus-hot-fire-at-p5) |

SpaceX also recovered the Starship upper stage at its launch tower on 14 November 2026. The first stage from that flight diverted to an offshore splashdown. This is evidence about a different stage and comes from the same operator as Falcon. [SpaceX Flight 15 webcast](https://www.spacex.com/launches/starship-flight-15) · [Upper-stage catch](https://x.com/SpaceX/status/2121715216597827756) · [Booster diversion](https://x.com/SpaceX/status/2121376372576915909)

After a New Glenn ground-test accident on 28 May 2026, Blue Origin described a pad rebuild. On 10 November it reported qualification of a modified valve. The repair supports a return to flight, but losing one pad delays multiple payloads together. The two Chinese programmes have recovered hardware and still face the jump to six successful deliveries on flown stages in one calendar year. These common bottlenecks lower our 2031 estimate by ten points. [Stage and pad availability](../wiki/tech/orbital-launch-stage-reuse.md) · [Blue Origin pad recovery](https://www.blueorigin.com/news/new-glenn-return-to-flight) · [November test update](https://www.blueorigin.com/news/gs1-3-hotfire-updates)

## Observable milestones

Count one launch when a payload reaches its intended orbit or agreed injection trajectory and the launch vehicle used a main first-stage core recovered from an earlier orbital launch attempt. A replaced engine can be part of a reused core. A standalone engine, side booster alone, fairing, capsule, ground firing or suborbital hop cannot establish main-stage reflight. Each qualifying mission counts once, irrespective of how many payloads fly. Include publicly documented government, commercial and operator-owned payloads around the world.

An operator controls the launch manifest and the decision to return stages to flight. Consolidate vehicles, licence holders and subsidiaries under the same controlling launch organisation. Separately managed fleets in one country can count where those decisions are demonstrably independent. An independent customer may still lack permission or the payload interfaces to use both. Confirm identity from operator flight histories, agency or customer delivery reports and control disclosures. Incomplete flight or ownership records leave a fork `unresolved` when they could change the result.

**2031 and 2036** count operators with six or more qualifying flights in that calendar year. The first gate needs two operators and the second needs three. **2050 and 2051** require the same three or more operators each to deliver at least twelve such flights in each year. This requires at least 72 deliveries in the combined window. Neither regular spacing nor twelve flights of the same individual booster is required.

## Near term

### 2031 — Two operators deliver six reflights each

- **Inherited path**: `index`
- **Question**: Will two separately controlled operators each deliver six qualifying flights in calendar 2031?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `two-operators` | Two or more operators deliver six reflights each | 70% | 70% | `low` | `pending` | `active` |
| `fewer-than-two` | Fewer than two operators deliver six each | 30% | 30% | `low` | `pending` | `active` |

- **`two-operators`**: Falcon demonstrates the cadence. New Glenn has reflown hardware and two Chinese programmes have recovered stages. A national constellation can underwrite a second fleet.
- **`fewer-than-two`**: Pad repairs, inspection costs or insufficient payloads can keep a second fleet below six successful flights that year.
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

## Medium term

### 2036 — A third operator after two established fleets

- **Inherited path**: `two-operators`
- **Question**: Will three operators each deliver six qualifying flights in calendar 2036?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `three-early` | Three or more operators deliver six reflights each | 70% | 49% | `low` | `pending` | `active` |
| `fewer-early` | Fewer than three operators deliver six each | 30% | 21% | `low` | `pending` | `active` |

- **`three-early`**: Multiple constellation buyers and national procurement can sustain parallel production lines.
- **`fewer-early`**: An established pair can absorb most payloads. A third operator may continue flying new stages at low volume.
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2036 — A third operator after a slow start

- **Inherited path**: `fewer-than-two`
- **Question**: Will three operators each deliver six qualifying flights in calendar 2036?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `three-late` | Three or more operators deliver six reflights each | 30% | 9% | `low` | `pending` | `active` |
| `fewer-late` | Fewer than three operators deliver six each | 70% | 21% | `low` | `pending` | `active` |

- **`three-late`**: A delayed group of programmes can mature together if their domestic customers take delivery.
- **`fewer-late`**: Reaching three providers within five years is difficult when even two missed the earlier service target.
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2051 — Sustained cadence after early competition and a third fleet

- **Inherited path**: `three-early`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-three-early` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 80% | 39.2% | `very-low` | `pending` | `active` |
| `below-cadence-three-early` | Fewer than three operators reach the two-year cadence | 20% | 9.8% | `very-low` | `pending` | `active` |

- **`sustained-three-early`**: Existing production and contracted replacement launches make sustained higher rates plausible.
- **`below-cadence-three-early`**: Consolidation, a major customer exit or a lengthy grounding can still reduce the operator count.
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2051 — Sustained cadence after early competition and a slower third fleet

- **Inherited path**: `fewer-early`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-fewer-early` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 55% | 11.55% | `very-low` | `pending` | `active` |
| `below-cadence-fewer-early` | Fewer than three operators reach the two-year cadence | 45% | 9.45% | `very-low` | `pending` | `active` |

- **`sustained-fewer-early`**: More than a decade before the start of the test leaves room for later entrants and new domestic demand.
- **`below-cadence-fewer-early`**: A few fleets can gain scale while rivals struggle to finance refurbishment and repeat customers.
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2051 — Sustained cadence after three fleets catch up

- **Inherited path**: `three-late`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-three-late` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 80% | 7.2% | `very-low` | `pending` | `active` |
| `below-cadence-three-late` | Fewer than three operators reach the two-year cadence | 20% | 1.8% | `very-low` | `pending` | `active` |

- **`sustained-three-late`**: Existing production and contracted replacement launches make sustained higher rates plausible.
- **`below-cadence-three-late`**: Consolidation, a major customer exit or a lengthy grounding can still reduce the operator count.
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

### 2051 — Sustained cadence after both early milestones are missed

- **Inherited path**: `fewer-late`
- **Question**: Will the same three operators each deliver twelve qualifying flights in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sustained-fewer-late` | The same three or more operators each make at least 12 reflight deliveries in both 2050 and 2051 | 55% | 11.55% | `very-low` | `pending` | `active` |
| `below-cadence-fewer-late` | Fewer than three operators reach the two-year cadence | 45% | 9.45% | `very-low` | `pending` | `active` |

- **`sustained-fewer-late`**: More than a decade before the start of the test leaves room for later entrants and new domestic demand.
- **`below-cadence-fewer-late`**: A few fleets can gain scale while rivals struggle to finance refurbishment and repeat customers.
- **Validation & revision signals**: Check dated deliveries, stage identities and control over launch schedules.

## What a launch customer can infer

One constellation or national programme can buy enough flights to preserve an additional operator. An independent satellite buyer gains bargaining power only when the competing operators can serve its orbit, interfaces and schedule and are allowed to take its order. Even if six deliveries spread a pad's annual fixed costs, they also require six usable upper stages or a functioning upper-stage reuse system. The first stage alone cannot resolve that bottleneck.

A simple cost check illustrates why the ticket price stays open. For fixed annual costs of 100 illustrative units, six launches allocate 16.7 units per launch and twelve allocate 8.3. Then add upper-stage production or refurbishment, recovery, inspection, integration and insurance, and divide by **mass actually delivered to the specified orbit**. Capacity advertised for a completely full vehicle can overstate a buyer's saving. NASA's 2018 cargo audit records in-kind accommodations on one mission using a flown booster and the possibility of a small discount under a later contract. Price depends on what a particular buyer secures. Track comparable bookings, accepted mass and access to alternative launch slots in 2041 and 2046. [Cost per delivered kilogram and contract terms](../wiki/tech/orbital-launch-stage-reuse.md) · [NASA Inspector General, pp. 29–30](https://oig.nasa.gov/wp-content/uploads/2024/02/ig-18-016.pdf?emrc=67c3d2b2710c5) · [Open questions on cost and buyers](../open-questions.md)

In April 2025 US Space Systems Command projected 28, 19 and seven missions for SpaceX, ULA and Blue Origin respectively in one procurement. These 54 assignments span the ordering period and can use new hardware. They do not imply six reflights per supplier in any calendar year. A government buying assured access can keep a third supplier in business on a few orders while a civil science team still lacks a suitable flight. In 2041 look for two eligible quotations for the same unaffiliated civil payload. By 2046 check whether both suppliers have delivered comparable orders. Defence purchases and an operator’s own constellation can support the fleet while leaving civil prices and spare slots unobserved. [Projected orders and actual assignments](../wiki/society/launch-service-procurement.md) · [Space Systems Command’s 2025 award](https://www.spaceforce.mil/News/Article-Display/Article/4146459/space-systems-command-awards-national-security-space-launch-phase-3-lane-2-cont/)

## Revision history

- `2026-11-30` Specified fleet turnover and the requirement for the same operators in the final two years. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- **2026-11-28** Initial forecast of repeated first-stage use across separately controlled operators. [Session record](../sessions/2026-11-28-space-events-to-2051.md)
- **2026-11-28** Reduced the 2031 estimate from 80% to 70% for correlated pad downtime and the transition from recovery to repeated delivery. The subsequent conditional weights are retained. The 2036 and 2051 marginals move from 62% and 70.5% to 58% and 69.5%. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)
- **2026-11-28** Stress-tested all seven forks against concentrated orders and pad interruptions. The 2051 result under those assumptions is 59.7%. [Cross-check](../sessions/2026-11-28-space-exploration-stress-test.md)
