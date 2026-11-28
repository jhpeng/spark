---
title: "Lunar industrialization & factory scaling: 25-year roadmap (2031–2051)"
id: "lunar-industrial-mid-term"
period: "2026-11-24/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# Lunar industrialization & factory scaling: 25-year roadmap (2031–2051)

Baseline: [forecasts/index](./index.md) · 5-year near-term tree: [forecasts/lunar-outpost-near-term](./lunar-outpost-near-term.md) · 125-year long-term tree: [forecasts/lunar-expansion](./lunar-expansion.md)

This medium-term thematic tree covers the **5-year-step (`Y0+5` to `Y0+25`: `2031`, `2036`, `2041`, `2046`, `2051`)** tier of the rolling 125-year forecast grid. It bridges the government-led South Pole outpost buildup (`2027–2031`) into the actual **industrial factory transition**: testing whether an exogenous paying demand driver (such as `ai-industrial-expansion` → orbital computing, `earth-development-limits`, or sustained public industrial subsidies) appears by `2036`, whether "Factory #0" civil works and pilot ISRU work by `2041`, and whether humanity moves from pilot power to a MW-class nuclear/hybrid industrial park by `2046–2051` ([wiki/tech/lunar-south-pole-industrial-power](../wiki/tech/lunar-south-pole-industrial-power.md)).

### Why an outpost could persist without a factory

Our 2031 estimate for operating utilities **and** two funded customer programs falls from 60% to 40%. NASA's four lunar deliveries announced in June put cargo on several suppliers' manifests. They share a purchaser. ESA's planned relay has a different financing mechanism: NASA offers transport in exchange for access. Both make shared services plausible. Landing the equipment and renewing two independent user budgets are additional hurdles. The near-term tree follows one sequence through every annual milestone. Its on-schedule path is only one contribution to this broader 40% judgment. [Lunar cargo customers](../wiki/concepts/lunar-base-development.md) · [Relay access and public budgets](../wiki/society/state-funded-space-industry.md) · [NASA delivery awards](https://www.nasa.gov/news-release/nasa-awards-more-moon-base-science-previews-new-opportunities/) · [ESA relay agreement](https://www.esa.int/articles/about-us/directorates/human-and-robotic-exploration/moon/lunar-science-tech-demos/lunar-pathfinder)

Given 2031 success, we put 25% on three years of shared operations with a funded industrial pilot, 50% on shared operations without that funding, and 25% on falling short of three years of shared service. Current buyers pay for science, mobility and communications. An industrial customer must also fund an output, accept its quality and cover the cost of delivery. Conflict can protect independent access while splitting the customer base. A fiscal compromise can save the landing and defer the tender for the second flight. Under a sensitivity test that changes only the chance of 2031 success from 40% to 20% or 60%, the 2036 shared-service estimate moves from 51% to 43% or 59%. These are subjective scenarios. [Public funding](../wiki/society/state-funded-space-industry.md) · [Alternative geopolitical paths](../wiki/concepts/geopolitical-drivers-of-space-expansion.md)

## Tree overview

Percentages show conditional and cumulative path probability at the 2026-11-28 cutoff. The 11 leaves sum to 100% using exact products. The estimate for shared services across 2034–2036 is **51%**. On-time utilities with a funded industrial pilot contribute 10 percentage points, on-time utilities without that funding contribute 20, and recovery after a 2031 miss contributes 21. The recovery fork leaves industrial demand unclassified.

```text
2026 baseline (index)
├── 2031 · Initial South Pole utility & 2032–2036 service contracts locked in: outpost-utilities-2031 (40% | path 40.0%) [pending]
│   ├── 2036 · Shared lunar services operating + industrial demand funded: services-and-demand-2036 (25% | path 10.0%) [pending]
│   │   ├── 2041 · Factory #0 pads, ≥40 kWe power & ≥1 t/yr pilot ISRU: pilot-factory-2041 (60% | path 6.0%) [pending]
│   │   │   ├── 2046 · At least 0.5 MWe and ten tonnes of accepted annual output: mw-industrial-park-2046 (35% | path 2.1%) [pending]
│   │   │   │   ├── 2051 · At least 2 MWe with external deliveries or construction at a mare site: scaled-lunar-industry-2051 (40% | path 0.84%) [pending] *
│   │   │   │   └── 2051 · Industrial power or external expansion misses the combined threshold: local-supply-cap-2051 (60% | path 1.26%) [pending] *
│   │   │   └── 2046 · Power or accepted annual output below threshold: sub-mw-plateau-2046 (65% | path 3.9%) [pending] *
│   │   └── 2041 · Site works, operating power or pilot output below threshold: pilot-delayed-2041 (40% | path 4.0%) [pending]
│   │       ├── 2046 · Pilot ISRU & Factory #0 recovered by 2046 (5-yr slip): late-pilot-2046 (55% | path 2.2%) [pending] *
│   │       └── 2046 · Pilot still misses one or more operating criteria: isru-economics-fail-2046 (45% | path 1.8%) [pending] *
│   ├── 2036 · Shared services operating without a funded industrial pilot: services-science-only-2036 (50% | path 20.0%) [pending]
│   │   ├── 2046 · An industrial buyer funds the qualifying pilot and it operates: late-industrial-pivot-2046 (35% | path 7.0%) [pending] *
│   │   └── 2046 · No qualifying pilot factory by 2046: permanent-science-outpost-2046 (65% | path 13.0%) [pending] *
│   └── 2036 · Early utilities stall before 3-year shared services: services-stalled-2036 (25% | path 10.0%) [pending] *
└── 2031 · No initial South Pole utility or shared commitment by 2031: no-outpost-utilities-2031 (60% | path 60.0%) [pending]
    ├── 2036 · Late recovery achieves shared lunar services by 2036: delayed-services-2036 (35% | path 21.0%) [pending] *
    └── 2036 · Still no shared lunar services by 2036: no-services-2036 (65% | path 39.0%) [pending]
        ├── 2051 · Shared lunar services operate in 2049–2051 after both misses: shared-services-after-two-misses-2051 (45% | path 17.55%) [pending] *
        └── 2051 · Shared services still miss the 2049–2051 test: no-shared-services-after-two-misses-2051 (55% | path 21.45%) [pending] *
```

## Observable milestones

```spark-visual
{
  "type": "phase-progression",
  "id": "lunar-mid-term-progression",
  "title": "Lunar Base to MW-Class Factory Milestones (2031–2051)",
  "scale_mode": "schematic",
  "caption": "Schematic (not to scale): Five 5-year checkpoints spanning 2031 to 2051. Transitioning from a shared science outpost (2036) to a MW-class factory (2046–2051) requires an explicit paying industrial demand driver.",
  "params": {
    "stages": [
      {
        "code": "2031",
        "label": "Initial Utilities & Contracts",
        "metric": "≥1 utility · 2032–2036 funded",
        "summary": "Initial kW-class South Pole power/comms/mobility is deployed and multi-year budgets commit ≥2 programs to shared operations."
      },
      {
        "code": "2036",
        "label": "Shared Services + Demand",
        "metric": "≥2 programs (3 yr) + buyer",
        "summary": "Shared South Pole services operate for 3 consecutive years AND an explicit paying industrial demand driver funds pilot production."
      },
      {
        "code": "2041",
        "label": "Factory #0 & Pilot ISRU",
        "metric": "≥40 kWe · ≥1 t/yr products",
        "summary": "The pilot uses stabilized pads, berms and ≥40 kWe of power and produces ≥1 tonne/year of verified lunar water, oxygen or sintered parts."
      },
      {
        "code": "2046",
        "label": "MW Industrial Park",
        "metric": "≥0.5 MWe · ≥10 t/yr output",
        "summary": "A MW-class South Pole nuclear/hybrid power park (plus optional PSR laser/HVDC feed) supports ≥10 tonnes/year of lunar consumables or structures."
      },
      {
        "code": "2051",
        "label": "Scaled Cislunar Industry",
        "metric": "Multi-MW · orbital/Mare scale",
        "summary": "Lunar factories scale past local base needs into recurring cislunar/orbital supply or initiate a flat high-titanium mare heavy-industry annex."
      }
    ]
  }
}
```

All outcomes follow the shared resolution policy in [forecasts/index](./index.md); missing evidence leaves a fork `unresolved`.

| Year | Milestone | Criterion |
|---|---|---|
| **2031** | **Initial utilities & shared contracts** | At least one dedicated kW-class South Pole utility (power, comms, or mobility) is operating AND funded multi-year contracts commit ≥2 independent programs to shared 2032–2036 operations (or recover within 2031). |
| **2036** | **Shared services + funded industrial demand** | Shared lunar services meet the 3-year threshold (≥2 independent programs, ≥2 utility types across 2034–2036) AND at least one paying industrial buyer or public industrial program funds a ≥1 tonne/year lunar pilot plant (distinguishing industrial pull from science-only outposts). |
| **2041** | **Factory #0 & pilot ISRU operating** | Sintered/stabilized landing pads and blast berms support recurring heavy landings, a ≥40 kWe continuous nuclear/hybrid power node operates ≥180 days/year, AND pilot ISRU produces ≥1 tonne/year of verified lunar oxygen, water, or sintered structural parts. |
| **2046** | **MW-class industrial park operating** | A ≥0.5 MWe continuous surface nuclear/hybrid power park operates at the lunar South Pole (with optional ELFO laser beaming or HVDC feed to PSRs) AND local production reaches ≥10 tonnes/year of accepted consumables or bulk materials. |
| **2051** | **Scaled multi-MW industry & external supply** | Lunar industrial capacity reaches ≥2 MWe continuous AND either delivers recurring propellant/structural mass to cislunar/orbital customers (e.g., orbital computing or depots) OR initiates a second automated heavy-industry annex on a flat high-titanium mare plain. |

For 2041 and its recovery or later-pivot tests, count one tonne of verified product in the twelve months ending on the assessment date and at least 180 days of qualifying power in those same months. For 2046, use ten tonnes accepted during the final twelve months and operating continuous power at the deadline. For 2051, use documented continuous electrical capacity in service at year-end plus either at least two separately manifested and accepted deliveries to cislunar or orbital customers, or the start of physical construction at a second high-titanium mare site. An order or site announcement alone leaves the corresponding gate open.

## Forks

### 2031 — Initial South Pole utilities and 2032–2036 contracts locked in

- **Inherited path**: `index` (2026 baseline; all histories, including routes left open by the 5-year tree [forecasts/lunar-outpost-near-term](./lunar-outpost-near-term.md))
- **Question**: Are initial South Pole utilities deployed and multi-year 2032–2036 shared commitments locked in by `2031-12-31`?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `outpost-utilities-2031` | Initial South Pole utility & 2032–2036 service contracts locked in | 40% | 40.0% | `low` | `pending` | `active` |
| `no-outpost-utilities-2031` | No initial South Pole utility or shared commitment by 2031 | 60% | 60.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`outpost-utilities-2031` (40%)**: Captures both on-time and minor-slip 2027–2031 histories where NASA (CLPS 2 / Artemis lunar infrastructure) and/or CNSA (ILRS basic elements) put initial kW-class utilities on the ground and fund 2032–2036 operations.
  - **`no-outpost-utilities-2031` (60%)**: Captures heavy-lander delays (Starship/Blue Moon), chronic landing failures, or post-landing political fatigue reverting to flags-and-footprints visits.
- **Validation & revision signals**: Verify operating hardware, independently renewable budgets and agreements to use the service. Follow the 2031 procurement outcomes on near-term branches that currently stop at recovered landings. [Five-year tree](./lunar-outpost-near-term.md)

---

### 2036 (Recovery fork) — Shared lunar services after missing 2031

- **Inherited path**: `index` → `no-outpost-utilities-2031`
- **Question**: After missing the 2031 utility gate, do delayed programs still achieve 3-year shared lunar services by `2036-12-31`?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-services-2036` | Late recovery achieves shared lunar services by 2036 | 35% | 21.0% | `low` | `pending` | `active` |
| `no-services-2036` | Still no shared lunar services by 2036 | 65% | 39.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-services-2036` (35%)**: A rapid 2032–2033 deployment wave (e.g., ILRS 2035 basic station or recovered NASA Moon Base infrastructure) still meets the 2034–2036 shared-service window.
  - **`no-services-2036` (65%)**: Missing 2031 leaves only 2 years to build and start a 3-year operating record by 2034, making a 2036 miss likely.
- **Validation & revision signals**: Track 2032–2034 utility deployments and multi-program access contracts.

---

### 2036 — Shared lunar services AND external industrial demand signal

- **Inherited path**: `index` → `outpost-utilities-2031`
- **Question**: By `2036-12-31`, are shared lunar services operating with a funded industrial pilot demand driver, operating without a funded industrial pilot, or below the shared-service threshold?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `services-and-demand-2036` | Shared lunar services operating + industrial demand funded | 25% | 10.0% | `low` | `pending` | `active` |
| `services-science-only-2036` | Shared services operating without a funded industrial pilot | 50% | 20.0% | `low` | `pending` | `active` |
| `services-stalled-2036` | Early utilities stall before 3-year shared services | 25% | 10.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`services-and-demand-2036` (25%)**: The critical **motive gate** — either `ai-industrial-expansion` (e.g., commercially viable orbital compute placing cislunar supply/propellant orders), `earth-development-limits`, or sustained `state-funded-expansion` strategic logistics funds a real ≥1 t/yr pilot factory.
  - **`services-science-only-2036` (50%)**: Science, communications and transport users can sustain the hub while industrial buyers continue to import, lack a budget, or fund only smaller experiments.
  - **`services-stalled-2036` (25%)**: Budget reversals, hardware attrition, or geopolitical fragmentation prevent a 3-year continuous shared-service record.
- **Validation & revision signals**: Track commercial orbital-compute economics ([wiki/tech/orbital-data-centers](../wiki/tech/orbital-data-centers.md)), AI energy/supply trends ([wiki/concepts/ai-driven-industrial-demand](../wiki/concepts/ai-driven-industrial-demand.md)), and binding ISRU off-take contracts.

---

### 2046 (Demand-pivot fork) — Late industrial investment at an outpost without a funded pilot

- **Inherited path**: `index` → `outpost-utilities-2031` → `services-science-only-2036`
- **Question**: If the 2036 outpost lacks funded industrial production at the threshold, does a funded industrial pilot meet the 2041 operating criteria by `2046-12-31`?
- **Deadline**: `2046-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-industrial-pivot-2046` | An industrial buyer funds the qualifying pilot and it operates | 35% | 7.0% | `very-low` | `pending` | `active` |
| `permanent-science-outpost-2046` | No qualifying pilot factory by 2046 | 65% | 13.0% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`late-industrial-pivot-2046` (35%)**: A public logistics program, a commercial flight operator or demand from orbital industry could fund a pilot that meets the 2041 site, power and production criteria by 2046. Award, launch and commissioning records distinguish these steps.
  - **`permanent-science-outpost-2046` (65%)**: Cheaper Earth manufacturing and transport could sustain a small scientific outpost. The residual also covers a subsequent closure.
- **Validation & revision signals**: Monitor Earth-to-orbit launch cost vs. cislunar propellant demand in the 2040s.

---

### 2041 — Factory #0 civil works, ≥40 kWe power, and ≥1 t/yr pilot ISRU

- **Inherited path**: `index` → `outpost-utilities-2031` → `services-and-demand-2036`
- **Question**: Are sintered landing pads/berms, ≥40 kWe continuous nuclear/hybrid power, and ≥1 tonne/year verified lunar ISRU operating by `2041-12-31`?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `pilot-factory-2041` | Factory #0 pads, ≥40 kWe power & ≥1 t/yr pilot ISRU | 60% | 6.0% | `very-low` | `pending` | `active` |
| `pilot-delayed-2041` | Site works, operating power or pilot output below threshold | 40% | 4.0% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`pilot-factory-2041` (60%)**: If the industrial sponsor finances additional generation and repeated deliveries, five years could suffice to commission pilot-scale power, stabilize the landing site and verify tonne-scale production ([wiki/tech/lunar-resource-utilization](../wiki/tech/lunar-resource-utilization.md)).
  - **`pilot-delayed-2041` (40%)**: Nuclear launch-safety bottlenecks, abrasive dust jamming excavation, or high-temperature crucible/electrode failures delay pilot output past 2041.
- **Validation & revision signals**: NASA solicited a 20 kWe LR-1 on 2026-11-23, with a goal of launch readiness in 2030. Track delivered power, uptime, supplementary generation, and whether pads and the pilot plant remain serviceable after heavy landings. [Polar power procurement](../wiki/tech/lunar-south-pole-industrial-power.md) · [NASA solicitation](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/)

---

### 2046 (Recovery fork) — Consequences of missing 2041 pilot ISRU

- **Inherited path**: `index` → `outpost-utilities-2031` → `services-and-demand-2036` → `pilot-delayed-2041`
- **Question**: After missing 2041, is pilot ISRU recovered by `2046-12-31`, using the same site, power and output thresholds?
- **Deadline**: `2046-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-pilot-2046` | Pilot ISRU & Factory #0 recovered by 2046 (5-yr slip) | 55% | 2.2% | `very-low` | `pending` | `active` |
| `isru-economics-fail-2046` | Pilot still misses one or more operating criteria | 45% | 1.8% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`late-pilot-2046` (55%)**: Engineering redesigns overcome early dust and crucible wear, keeping the long-term `local-consumables-2076` path alive.
  - **`isru-economics-fail-2046` (45%)**: Procurement delays, loss of a delivery or withdrawn funding can hold the pilot below threshold even if production would have been cheaper than imports. Compare spares and accepted product costs only for facilities with measured operations.
- **Validation & revision signals**: Measure full imported-spares ratio and delivered $/kg of lunar O₂ vs. Earth-launched LOX.

---

### 2046 — MW-class South Pole nuclear/hybrid industrial park operating

- **Inherited path**: `index` → `outpost-utilities-2031` → `services-and-demand-2036` → `pilot-factory-2041`
- **Question**: Does a ≥0.5 MWe continuous nuclear/hybrid power park support ≥10 tonnes/year of lunar consumables or bulk materials by `2046-12-31`?
- **Deadline**: `2046-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `mw-industrial-park-2046` | At least 0.5 MWe and ten tonnes of accepted annual output | 35% | 2.1% | `very-low` | `pending` | `active` |
| `sub-mw-plateau-2046` | Power or accepted annual output below threshold | 65% | 3.9% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`mw-industrial-park-2046` (35%)**: Moving from one threshold to the next means 500/40 = 12.5 times as much electrical power and moving from one tonne of verified output to ten tonnes accepted per year. The 500 kWe target corresponds to 25 times the 20 kWe in NASA’s November 2026 LR-1 solicitation. Larger designs or hybrid generation could supply the load. A second plant needs its own financing and cargo capacity. These joint requirements lead to a 35% judgment over five years. [Reactor and hybrid power sizing](../wiki/tech/lunar-south-pole-industrial-power.md) · [NASA solicitation](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/)
  - **`sub-mw-plateau-2046` (65%)**: This includes an operating 500 kWe plant whose customers take less than ten tonnes in the year, a smaller pilot, a pause or closure. Check metered power, purchase receipts and replacement appropriations.
- **Validation & revision signals**: Track MW-class space fission development, HALEU launch clearances, and multi-tonne annual ISRU output records.

---

### 2051 — Multi-MW manufacturing, cislunar supply, or High-Ti Mare annex

- **Inherited path**: `index` → `outpost-utilities-2031` → `services-and-demand-2036` → `pilot-factory-2041` → `mw-industrial-park-2046`
- **Question**: By `2051-12-31`, does lunar industry reach ≥2 MWe and either deliver repeatedly to orbital customers or begin physical construction at a flat high-titanium mare site?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `scaled-lunar-industry-2051` | At least 2 MWe with external deliveries or construction at a mare site | 40% | 0.84% | `very-low` | `pending` | `active` |
| `local-supply-cap-2051` | Industrial power or external expansion misses the combined threshold | 60% | 1.26% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`scaled-lunar-industry-2051` (40%)**: At the 2046 floor, another fourfold increase in continuous power and a paying orbital customer or a second construction site are needed within five years. The 40% judgment allows an anchor government to pay for early deliveries or expansion. Raise it on repeat delivery orders or funded, delivered mare construction hardware.
  - **`local-supply-cap-2051` (60%)**: A base can save on imports yet find too few external buyers. The residual includes losing the original plant, a stalled annex or sufficient power serving only local users. Published operating accounts are needed to establish profitability.
- **Validation & revision signals**: Track cislunar propellant/structure deliveries, lunar-made PV/metal qualification, and site-selection commitments for mare plains ([wiki/tech/lunar-earth-cargo-system](../wiki/tech/lunar-earth-cargo-system.md)).

### 2051 — Shared services after missing both early deadlines

- **Inherited path**: `no-services-2036`
- **Question**: After missing the 2031 and 2036 gates, does any lunar-surface system meet the long-term tree’s 2049–2051 shared-service test and remain operating at year-end?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `shared-services-after-two-misses-2051` | Shared lunar services operate in 2049–2051 after both misses | 45% | 17.55% | `very-low` | `pending` | `active` |
| `no-shared-services-after-two-misses-2051` | Shared services still miss the 2049–2051 test | 55% | 21.45% | `very-low` | `pending` | `active` |

The same system must serve two independently funded customer programs with at least two types of service across the three-year window. A later science or transport appropriation could pay for infrastructure after a fifteen-year delay. We give recovery 45% because two earlier misses also point to persistent demand, transport or governance constraints. The residual covers separate national sites, short trials and services that close before year-end. Track payments, access agreements and service logs for each program. A qualifying site may be outside the South Pole. [2051 shared-service criterion](./lunar-expansion.md)

## Dependencies and unresolved validation

- **Core technical & economic dependencies**: [wiki/tech/lunar-south-pole-industrial-power](../wiki/tech/lunar-south-pole-industrial-power.md), [wiki/tech/lunar-resource-utilization](../wiki/tech/lunar-resource-utilization.md), [wiki/concepts/ai-driven-industrial-demand](../wiki/concepts/ai-driven-industrial-demand.md), and [wiki/concepts/earth-development-limits](../wiki/concepts/earth-development-limits.md).
- **Open checks**: HALEU launch approval, dust-wear MTBF, ELFO laser vs. HVDC crossover, and paying off-Earth demand remain tracked in [open-questions](../open-questions.md).

## Revision history

- `2026-11-28` Specified the previous ambiguous power ranges “≥40–100 kWe” and “≥0.5–1 MWe” as lower-end floors, and defined operating and external-delivery records. Revisiting power and product scale-up lowered the 2046 and 2051 conditional estimates from 55% each to 35% and 40%. The exact fast path fell from 1.815% to 0.84%. Added a 2051 recovery test under the former 39% leaf. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` Revised 2031 from 60/40 to 40/60. Conditional on a timely 2031 outpost, the 2036 split changed from 55/30/15 to 25/50/25 for shared services with a funded pilot, shared services without one, and a missed shared-service threshold. The separate 35% recovery estimate after a 2031 miss is retained. Applying these weights changes the 2036 shared-service total from 65% to 51%. The previous dated forecast and its descendants are preserved in Git. [Session record](../sessions/2026-11-28-lunar-development-outlook.md)

- `2026-11-24`: Created 25-year medium-term lunar industrialization tree (`2031–2051`, 5-year steps) bridging [forecasts/lunar-outpost-near-term](./lunar-outpost-near-term.md) (`2027–2031`) and [forecasts/lunar-expansion](./lunar-expansion.md) (`2051–2151`).
