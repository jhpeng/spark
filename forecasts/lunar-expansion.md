---
title: "Lunar outposts, industry and settlement"
id: "lunar-expansion"
period: "2026-11-19/2151-12-31"
evidence_cutoff: "2026-12-03"
updated: "2026-12-03"
lifecycle: "active"
---

# Lunar outposts, industry and settlement

[Common baseline and resolution criteria](./index.md)

How does a lunar landing lead to shared utilities, paying industrial customers or a permanent home? The three trees start from the same 2026 baseline and track different outcomes. Each tree’s probabilities sum to 100% across its leaves. The 2031 and 2051 estimates across all histories also include paths left open by the earlier milestones.

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term) · [Every 25 years to year 125](#long-term)

[South Pole outposts](#south-pole-outposts) · [Lunar industry](#lunar-industry) · [Lunar settlement](#lunar-settlement)

## Tree overview

### South Pole outposts

The outpost tree follows the path from polar landings and reconnaissance to a utility shared by several programs. Governments already buy exploration and transport. The business case for sustained lunar production depends on what customers will actually use and what they would pay for Earth deliveries.

The 11 active leaves sum to 100% before rounding. Two distinct histories secure 2032–2036 contracts by the end of 2031. The all-on-time path contributes 7.2%, and recovery of polar access by 2029 followed by an operating utility and funded users contributes 20.5%. Together they account for about **27.7%** of all histories. Unexpanded paths can also secure contracts. The [Lunar industry](#lunar-industry) asks what happens across every history and requires an operating utility at the 2031 deadline.

```text
2026 baseline (index)
├── 2027 · At least two polar landings deliver 500 kg in total and a relay or navigation node operates: south-pole-access-2027 (31% | path 31.0%) [pending]
│   ├── 2028 · Crewed lunar return or polar recon mission launched: crewed-or-recon-2028 (92% | path 28.5%) [pending]
│   │   ├── 2029 · In-situ polar volatile survey & basic night survival: polar-survey-night-survival-2029 (65% | path 18.5%) [pending]
│   │   │   ├── 2030 · A South Pole utility serving multiple missions is deployed and operating: initial-utility-deployed-2030 (60% | path 11.1%) [pending]
│   │   │   │   ├── 2031 · Multi-year shared utility contracts locked in: shared-service-contracts-2031 (65% | path 7.2%) [pending] *
│   │   │   │   └── 2031 · No qualifying multi-year shared utility commitment: isolated-missions-only-2031 (35% | path 3.9%) [pending] *
│   │   │   └── 2030 · No initial surface utility deployed by 2030: no-initial-utility-2030 (40% | path 7.4%) [pending]
│   │   │       ├── 2031 · A South Pole utility serving multiple missions is deployed and operating: delayed-utility-2031 (60% | path 4.4%) [pending] *
│   │   │       └── 2031 · Multi-mission surface utility still absent at end of 2031: flags-and-footprints-only-2031 (40% | path 3.0%) [pending] *
│   │   └── 2029 · Polar volatile survey or night-survival demo missed: no-polar-survey-2029 (35% | path 10.0%) [pending]
│   │       ├── 2031 · Polar survey & night survival recovered by 2031: delayed-survey-2031 (60% | path 6.0%) [pending] *
│   │       └── 2031 · Polar survey data or a demonstration of operation after darkness is still missing: polar-ops-bottleneck-2031 (40% | path 4.0%) [pending] *
│   └── 2028 · Neither crewed landing nor polar recon launch achieved: no-crewed-or-recon-2028 (8% | path 2.5%) [pending]
│       ├── 2030 · Crewed return or polar recon recovered by 2030: delayed-crewed-or-recon-2030 (65% | path 1.6%) [pending] *
│       └── 2030 · Neither crewed landing nor polar recon launch by end of 2030: program-stretchout-2030 (35% | path 0.9%) [pending] *
└── 2027 · Polar landing, payload or relay threshold missed: no-south-pole-access-2027 (69% | path 69.0%) [pending]
    ├── 2029 · Polar landings, delivered mass and relay or navigation service reach the access threshold: delayed-access-recovery-2029 (66% | path 45.5%) [pending]
    │   ├── 2031 · Surface utility operating with two funded programs after delayed access: late-access-utility-buyers-2031 (45% | path 20.5%) [pending] *
    │   └── 2031 · Operating utility or two funded commitments missing: late-access-no-utility-buyers-2031 (55% | path 25.0%) [pending] *
    └── 2029 · Polar access threshold still missed by end of 2029: chronic-access-stall-2029 (34% | path 23.5%) [pending] *
```

### Lunar industry

Could a government-funded South Pole outpost attract a paying industrial customer? Orbital computing demand (`ai-industrial-expansion`), `earth-development-limits` or sustained public subsidies could fund a pilot. The tree tests for a buyer in 2036, site works and pilot resource production at Factory #0 in 2041, and a megawatt-class nuclear or hybrid industrial park in 2046–2051. [Lunar industrial power](../wiki/tech/lunar-south-pole-industrial-power.md)

Percentages show conditional and cumulative path probability at the 2026-11-28 cutoff. The 12 leaves sum to 100% using exact products. The estimate for shared services across 2034–2036 is **51%**. On-time utilities with a funded industrial pilot contribute 10 percentage points, on-time utilities without that funding contribute 20, and recovery after a 2031 miss contributes 21. The recovery fork leaves industrial demand unclassified.

```text
2026 baseline (index)
├── 2031 · A South Pole utility operates and at least two programs have funded commitments to use it: outpost-utilities-2031 (40% | path 40.0%) [pending]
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
│   └── 2036 · Shared use falls short in at least one of 2034–2036: services-stalled-2036 (25% | path 10.0%) [pending] *
└── 2031 · Operating South Pole utility or two funded user commitments still missing: no-outpost-utilities-2031 (60% | path 60.0%) [pending]
    ├── 2036 · Late recovery achieves shared lunar services by 2036: delayed-services-2036 (35% | path 21.0%) [pending] *
    └── 2036 · Still no shared lunar services by 2036: no-services-2036 (65% | path 39.0%) [pending]
        ├── 2051 · Shared lunar services operate in 2049–2051 after both misses: shared-services-after-two-misses-2051 (45% | path 17.55%) [pending] *
        └── 2051 · Shared services still miss the 2049–2051 test: no-shared-services-after-two-misses-2051 (55% | path 21.45%) [pending]
            ├── 2051 · Two governments maintain civil lunar sites without routine access to each other’s services: parallel-civil-sites-2051 (20% | path 4.29%) [pending] *
            └── 2051 · No pair of separately supported sites meets the operations and access tests: no-parallel-civil-sites-2051 (80% | path 17.16%) [pending] *
```

### Lunar settlement

This tree tracks five milestones from sustained shared lunar services (`2051`) through routine local water/oxygen (`2076`), a multi-site lunar industrial network (`2101`), sustained lunar household residence (`2126`), and multi-year resilient lunar society (`2151`). Its probabilities do not cover every future for humanity: Mars, orbital industry, and other routes can develop under any lunar outcome. Repository reasoning draws on [wiki/concepts/geopolitical-drivers-of-space-expansion](../wiki/concepts/geopolitical-drivers-of-space-expansion.md), [wiki/concepts/lunar-base-development](../wiki/concepts/lunar-base-development.md), [wiki/tech/lunar-south-pole-industrial-power](../wiki/tech/lunar-south-pole-industrial-power.md), and [wiki/concepts/space-expansion-motives](../wiki/concepts/space-expansion-motives.md).

Percentages show `(conditional probability | cumulative path probability)` under the 2026-11-28 evidence cutoff. The 11 active leaves (`*`) sum to **100.0%** using either exact products or the displayed values. Later developments beyond each leaf remain open.

```text
2026 baseline (index)
├── 2051 · Sustained shared lunar services operating: lunar-services-2051 (65% | path 65.0%) [pending]
│   ├── 2076 · Routine lunar water/O2 in use: local-consumables-2076 (55% | path 35.8%) [pending]
│   │   ├── 2101 · Multi-site lunar industrial network operating: multi-site-industry-2101 (55% | path 19.7%) [pending]
│   │   │   ├── 2126 · Lunar households established (industrial path): local-supply-households-2126 (45% | path 8.8%) [pending]
│   │   │   │   ├── 2151 · A thousand residents with local supply or five-year critical autonomy: resilient-lunar-society-2151 (40% | path 3.5%) [pending] *
│   │   │   │   └── 2151 · Neither population-and-supply nor critical autonomy threshold achieved: earth-dependent-households-2151 (60% | path 5.3%) [pending] *
│   │   │   └── 2126 · Household residence below threshold on the industrial path: local-supply-no-households-2126 (55% | path 10.8%) [pending] *
│   │   └── 2101 · Multi-site output below threshold or industry ceases: single-hub-industry-2101 (45% | path 16.1%) [pending] *
│   └── 2076 · No routine lunar water/O2: no-local-consumables-2076 (45% | path 29.3%) [pending]
│       ├── 2126 · Lunar households established (import/late path): import-path-households-2126 (15% | path 4.4%) [pending] *
│       └── 2126 · No site sustains 100 residents including ten households throughout 2117–2126: import-path-no-households-2126 (85% | path 24.9%) [pending] *
└── 2051 · No sustained shared lunar services by 2051: no-lunar-services-2051 (35% | path 35.0%) [pending]
    ├── 2076 · Delayed shared lunar services operating: delayed-lunar-services-2076 (45% | path 15.8%) [pending]
    │   ├── 2101 · Spacecraft regularly take delivery of lunar liquid oxygen: late-hub-oxygen-deliveries-2101 (40% | path 6.3%) [pending]
    │   │   ├── 2126 · Multiple buyers sustain liquid oxygen deliveries: late-hub-diverse-buyers-2126 (35% | path 2.2%) [pending] *
    │   │   └── 2126 · Deliveries fall short of the volume or buyer-diversity threshold: late-hub-no-diverse-buyers-2126 (65% | path 4.1%) [pending] *
    │   └── 2101 · Spacecraft deliveries fall short of the annual threshold: late-hub-no-oxygen-deliveries-2101 (60% | path 9.5%) [pending] *
    └── 2076 · Still no shared lunar services: still-no-lunar-services-2076 (55% | path 19.3%) [pending]
        ├── 2101 · Two national programs sustain sites without routine access to each other's services: separate-civil-outposts-2101 (25% | path 4.8%) [pending] *
        └── 2101 · No pair of sites meets both the operations and separate-access tests: no-separate-civil-outposts-2101 (75% | path 14.4%) [pending] *
```

## Observable milestones

### South Pole outpost milestones

```spark-visual
{
  "type": "phase-progression",
  "id": "lunar-outpost-near-term-progression",
  "title": "South Pole Outpost Buildup Annual Milestones (2027–2031)",
  "scale_mode": "schematic",
  "caption": "Schematic (not to scale): Realistic 2027–2031 exploration and initial-infrastructure milestones grounded in 2026 NASA/CNSA schedules. No commercial lunar factory is expected in this 5-year window.",
  "params": {
    "stages": [
      {
        "code": "2027",
        "label": "Uncrewed Access & Relay",
        "metric": "≥2 landings · ≥500 kg · ≥1 relay",
        "summary": "At least two successful uncrewed South Pole soft landings (≥500 kg cumulative in 2026–2027) plus an operational communications/navigation relay."
      },
      {
        "code": "2028",
        "label": "Crewed Return / Recon Launch",
        "metric": "Crewed landing OR polar recon launch",
        "summary": "A crewed lunar landing succeeds, or a dedicated polar prospecting or ISRU-demo rover or lander launches onto a translunar trajectory."
      },
      {
        "code": "2029",
        "label": "Volatile Survey & Night Survival",
        "metric": "In-situ data · ≥1 lunar night",
        "summary": "Direct in-situ South Pole regolith/volatile measurements are returned AND a surface asset resumes operation after a full lunar night or multi-day polar eclipse."
      },
      {
        "code": "2030",
        "label": "First Initial Surface Utility",
        "metric": "≥1 power/comms/mobility node",
        "summary": "At least one dedicated multi-mission surface utility element (small kW-class power, comms hub, or pressurized/cargo mobility) is deployed at the South Pole."
      },
      {
        "code": "2031",
        "label": "Shared Utility Contracts",
        "metric": "≥2 programs · funded 2032–2036",
        "summary": "Recurring multi-year contracts commit ≥2 independent programs to share South Pole power, comms, or cargo services, setting up the 2036 milestone."
      }
    ]
  }
}
```

All outcomes are evaluated against stated criteria and deadlines under the shared resolution policy in [forecasts/index](./index.md); missing or unverifiable records leave a sibling pair `unresolved`. Milestones apply to any national, international, or commercial actor operating at the lunar South Pole (NASA/Artemis, CNSA/ILRS, or private operators).

### Evidence for the 2027–2031 milestones, checked 2026-11-28

Across the three early CLPS award cohorts, none of eight orders delivered an operating original payload in its originally proposed year. Two early company-led HAKUTO-R attempts also missed their original landing years. These cases inform schedule risk for early-generation systems. A mature lander's repeated orders and the separate polar latitude, payload and relay conditions need their own evidence. [Award cohorts and comparability](../wiki/society/state-funded-space-industry.md)

| Program | Observed commitment or reported test | Forecast implication |
|---|---|---|
| NASA, SpaceX and Blue Origin | NASA's Nov 4 update targets an Artemis III rendezvous and docking test in low Earth orbit in 2027 and a crewed Artemis IV landing in 2028. [Crewed test sequence](../wiki/tech/lunar-landing-and-relay-missions.md) · [NASA architecture](https://www.nasa.gov/missions/artemis/nasa-shares-plans-to-accelerate-artemis-return-to-moon/) | Contractor tests can reduce risk for the crewed branch. The Earth-orbit flight contributes zero surface payload to the 2027 gate. |
| Lunar deliveries | On Nov 24 Voyager reported Griffin-1 environmental tests complete and a January 2027 launch target. NASA lists IM-3 at Reiner Gamma, with a separate relay deployment. [Lander sites and manifests](../wiki/tech/lunar-landing-and-relay-missions.md) · [Voyager test report](https://voyagertechnologies.com/insights/testing-like-we-fly/) · [NASA missions](https://www.nasa.gov/moonbase-phases/) | Griffin targets a site near Mons Mouton. [Site selection](https://voyagertechnologies.com/insights/how-voyager-chose-griffins-lunar-landing-site/) IM-3 can advance relay service, but its landing site falls outside 80°S. Count actual touchdown coordinates and accepted payload mass for each mission. |
| Chinese lunar program | On Aug 23 the China Manned Space Agency reported that Chang’e-7 missed its 2026 launch window. The notice gives no replacement date. CNSA selected Chang’e-8 cooperative payloads in April 2025 and targeted a launch around 2029. [Chinese polar mission status](../wiki/tech/lunar-landing-and-relay-missions.md) · [Chang’e-7 notice](https://www.cmse.gov.cn/xwzx/202608/t20260823_57750.html) · [Chang’e-8 selections](https://www.cnsa.gov.cn/n6758823/n6758838/c10663391/content.html) | A successful 2027 Chang’e-7 polar landing remains possible. The later probe could support resource surveys and test equipment for shared use, including a mobile charging station. |
| NASA cargo and power | On Nov 7 NASA named eight firms eligible for the ten-year, $10 billion CLPS 2 ceiling. It awarded Blue Origin a $94 million base contract for PROMISE delivery with a $140 million option and separately selected miniCAST component providers. [Funded rover and component deliveries](../wiki/tech/lunar-landing-and-relay-missions.md) · [NASA awards](https://www.nasa.gov/news-release/nasa-awards-moon-base-transportation-technology-science-projects/) | PROMISE targets a late-2028 launch. Follow option exercise, integration and actual deployment. Published award values do not establish a commercial freight tariff. |
| ESA, JAXA and ispace | ESA and ispace announced the signing for the MAGPIE polar rover on Sept 2. ESA supports the rover and the JAXA-supported ispace Mission 4 lander targets 2029. [Partner rover missions](../wiki/tech/lunar-landing-and-relay-missions.md) · [ESA signing](https://www.esa.int/ESA_Multimedia/Images/2026/09/MAGPIE_signing_ceremony) · [ispace mission scope](https://www.ispace-inc.com/2026/09/02/esa-and-ispace-europe-mark-official-signing-of-europes-first-lunar-polar-ice-exploration-rover-mission/) | This introduces another funded path to volatile measurements and another potential delay shared by the rover and its ride. |
| Industrial customers | Bluefors has announced a helium-3 supply agreement with Interlune, which has demonstrated separation from terrestrial helium. [Lunar customer and alternatives](../wiki/concepts/lunar-base-development.md) | A customer for high-value gas can support a prospecting payload while the economics of returning lunar gas remain open. |

| Year | Milestone | Why this year (evidence anchor) | Criterion |
|---|---|---|---|
| **2027** | **Uncrewed South Pole access & relay** | Griffin-1, Chang’e-7 and Blue Moon Mark 1 (targeting Shackleton Connecting Ridge) are candidate polar landings. An existing relay may qualify if operational at the deadline. | At least two successful uncrewed soft landings in the South Pole region (≥80°S) delivering ≥500 kg cumulative payload across 2026–2027, plus ≥1 operational lunar relay/navigation node. |
| **2028** | **Crewed return or polar recon launch** | Either the Artemis IV landing or a dedicated prospecting mission such as PROMISE could meet the criterion. | Either a crewed lunar surface landing is completed, OR a dedicated polar volatile-prospecting / ISRU-demo rover/lander launches successfully on a trans-lunar trajectory. |
| **2029** | **In-situ polar survey & night survival** | With a late-2028 launch, PROMISE could return data during its planned 18-month mission. A second asset could independently meet the survival test. | Direct surface measurements of South Pole regolith/volatile composition are returned, AND at least one surface asset survives and resumes operations after a full lunar night or multi-day polar eclipse. |
| **2030** | **First initial surface utility deployed** | NASA’s Phase Two spans 2029–2032. Its Nov 23 solicitation seeks a 20 kW electrical reactor ready for launch by 2030. The deployment test requires service on the surface. [Polar surface power](../wiki/tech/lunar-south-pole-industrial-power.md) · [NASA solicitation](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/) | At least one dedicated multi-mission surface utility element (small kW-class power station, surface comms hub, or shared mobility/cargo asset) is deployed and operating at the South Pole. |
| **2031** | **Shared utility contracts locked in** | Recurring public procurement could fund a shared surface service if two independently funded programs commit to using it. | Funded multi-year contracts or appropriations commit ≥2 independent programs to use shared South Pole power, comms, or cargo handling across 2032–2036. (Does **not** require a factory or ISRU plant.) |

### Polar access and recovery calculation

The mission roster checked through 3 December 2026 narrows the plausible windows. Griffin-1 completed environmental testing and targets January 2027. Chang’e-7 reached the pad before losing its 2026 window. NASA lists IM-4 for 2027 and the operator reports a performance period through August 2028. Endurance is an operator-funded demonstration with shared New Glenn launch risk. Later MK1 deliveries also depend on NASA orders and the VIPER delivery option. Firefly's polar Blue Ghost Mission 4 completed design review and targets no earlier than 2029. The model gives a completed test, a manifested payload, an exercised delivery option and an operating relay different roles. [Mission roster and relay records](../wiki/tech/lunar-landing-and-relay-missions.md#polar-landing-and-survey-roster)

The early CLPS awards delivered 0/8 operating original payloads in the originally targeted years. The two 2022–2023 awards have 0/2 operations observed at cutoff, with one terminated and the other still pending after a published schedule slip. The two company-led HAKUTO-R surface flights launched after their target years and neither soft-landed. The first two comparisons inform schedule and contract risk from award to operation. The third illustrates descent risk after launch. Griffin's readiness and Chang’e-7's pad transfer motivate higher early weights than the first-flight commercial cases. These historical counts cover destinations across the Moon. All date, landing, service, mass and operating inputs below are forecast judgments or sensitivities. The user chose the topic. [Award and company-led cohorts](../wiki/society/state-funded-space-industry.md) · [Reference class design](../wiki/concepts/reference-class-evidence.md)

#### Weighted landing and relay histories

Each group has mutually exclusive states. A state lists **by 2027 / additional in 2028–2029 / weight**. A dash gives no eligible touchdown in that interval, which covers failed descent, a date outside the window or an ineligible latitude. Multiply one state weight per row to get a history weight. Rows are independent in the central model. Dependencies within groups include Chang’e-8 following earlier reconnaissance, the shared MK1 family and MoonFall's single carrier. The central China states give Chang’e-8 an eligible touchdown only when Chang’e-7 also lands by 2029. The separate reconnaissance calculation scores successful launch onto a translunar trajectory by 2028, including possible launches that yield no eligible landing. [Mission readiness and dependencies](../wiki/tech/lunar-landing-and-relay-missions.md#polar-landing-and-survey-roster)

| Group | Eligible touchdown states in order |
| --- | --- |
| Griffin | Griffin / FLIP / — / 45% · — / Griffin / FLIP / 25% · — / — / 30% |
| Chang’e | Chang’e-7 / Chang’e-8 / 12% · Chang’e-7 / — / 40% · — / Chang’e-7 + Chang’e-8 / 5% · — / Chang’e-7 / 18% · — / — / 25% |
| Intuitive Machines | IM-4 / — / 20% · — / IM-4 / 45% · — / — / 35% |
| MK1 family | MK1 Endurance + VIPER / CLV-1 + Pegasus / 8% · MK1 Endurance / VIPER + CLV-1 + Pegasus / 12% · MK1 Endurance / CLV-1 / 15% · — / MK1 Endurance + CLV-1 + Pegasus / 12% · — / MK1 Endurance / 20% · — / — / 33% |
| LUPEX | — / LUPEX / 20% · — / — / 80% |
| Firefly polar lander | — / Blue Ghost Mission 4 / 25% · — / — / 75% |
| ispace / MAGPIE | — / ispace Mission 4 / MAGPIE / 15% · — / — / 85% |
| MoonFall | — / 2 MoonFall drones / 10% · — / 3 MoonFall drones / 13% · — / 4 MoonFall drones / 7% · — / — / 70% |

For the **December 2027 and December 2029** relay states, multiply by **76% both, 8% 2027 only, 11% 2029 only or 5% neither**. Queqiao-2 has completed in-orbit tests. Later Pathfinder, Altus, CAPSTONE 02 and Elytra routes add opportunities. A launch or contract still requires verification of actual service. The aggregate state approximates dependencies between individual missions and their own relays. Resolution requires a commissioned service, usable coverage and dated operations or customer contact records around the deadline. [Relay evidence tests](../wiki/tech/lunar-landing-and-relay-missions.md#relay-and-navigation-records)

| Flight or payload | Low kg | Central kg | High kg |
| --- | --- | --- | --- |
| Griffin / FLIP | 430 | 480 | 500 |
| Chang’e-7 | 120 | 200 | 300 |
| Chang’e-8 | 50 | 150 | 250 |
| IM-4 | 50 | 79 | 110 |
| MK1 Endurance | 10 | 35 | 100 |
| VIPER | 380 | 450 | 460 |
| CLV-1 | 100 | 200 | 350 |
| Pegasus | 100 | 200 | 350 |
| LUPEX | 300 | 350 | 420 |
| Blue Ghost Mission 4 | 30 | 100 | 180 |
| ispace Mission 4 / MAGPIE | 15 | 40 | 75 |
| MoonFall per drone | 5 | 10 | 20 |

The central Griffin case uses FLIP's 480 kg design and IM-4 uses NASA's planned 79 kg. The central and high LUPEX cases use different published JAXA designs. The other values explore uncertain manifests and accepted cargo, including small instruments on Endurance, whose general 3 t rating measures capacity. Chang’e-8's international allocation includes interface hardware and can differ from its combined manifested or accepted mass. Count each distinct payload once. PROMISE may share an already-counted terrain-vehicle delivery, so it adds no touchdown or kilograms in this model. Known nonpolar landings contribute zero payload. IM-3 still has a possible service contribution. IM-5 needs a qualifying site and manifest. [Mass and coordinates](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)

Each MoonFall drone contributes assumed instrument mass upon its first verified eligible touchdown. The central calculation excludes the descent vehicle, propellant and repeat hops. The alternate calculation treats the drone as cargo and assigns **180 kg arriving per verified drone** including instruments. The first touchdown count is identical and Elytra contributes zero touchdowns. The wet mass aboard Elytra cannot establish the mass arriving on the surface. [MoonFall transport and touchdown accounting](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)

#### Access results and sensitivity

**How can 559 kg fall short?** In this example from the 3 December 2026 forecast, assume the only qualifying cargo is FLIP on Griffin (480 kg by design) and NASA’s planned 79 kg on IM-4.

![Two polar landings delivering 559 kg in total pass only with relay or navigation service at year-end.](../assets/media/lunar-expansion/polar-access.svg)

**Schematic (not to scale)** · Count landings and cargo from 2026. After a 2027 miss, recheck service at the end of 2029.

**31 December 2027.** At least two successful uncrewed soft landings at or south of 80°S in 2026–2027 must deliver at least 500 kg in total. At least one lunar relay or navigation service must also operate at year-end.

- **Short on landings and mass.** Service works, but Griffin alone gives one landing and 480 kg.
- **On time.** Griffin and IM-4 land and deliver 480 + 79 = 559 kg. With service operating, no 2029 recovery check is needed.
- **Only service fails.** The same two landings deliver 559 kg, but a confirmed outage leaves no service.

**31 December 2029.** Only a 2027 miss triggers this check. Count landings and cargo since 2026 and recheck year-end service.

- **Late delivery closes the gap.** With service operating, IM-4 joins Griffin for two landings and 559 kg.
- **Restored service suffices.** Both landings and all 559 kg carry over from 2027. No new cargo is needed.
- **Still short.** In either case, two landings and 559 kg fail the test without service at the deadline.

**Evidence.** Verify touchdown coordinates and count each accepted payload once. Vehicle capacity earns no credit. Check commissioning and usable coverage against dated operations or customer contact records near each deadline.

The forecast is `pending`. Treat missing coordinates or records as unknown. If the result cannot be verified at assessment, mark both outcomes `unresolved`. [Delivery and service validation](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)

| Scenario | 2027 access | 2027 miss and 2029 recovery | Recovery given 2027 miss |
| --- | --- | --- | --- |
| Central | 30.64% | 46.05% | 66.40% |
| Low payload | 23.03% | 42.46% | 55.16% |
| High payload | 33.36% | 49.47% | 74.23% |
| Shared MK1 delay. Use 4/6/10/12/20/48% in MK1 state order. | 27.33% | 45.98% | 63.27% |
| Persistent service loss. Use 61/8/11/20% in relay state order. | 25.17% | 38.80% | 51.86% |
| Both shared stresses | 22.45% | 38.67% | 49.86% |
| MoonFall drone mass included | 30.64% | 49.55% | 71.44% |

The central totals are **30.64%** meeting 2027, **46.05%** missing 2027 and meeting 2029, and **23.31%** missing both. Recovery conditional on missing 2027 is **46.0517 / 69.3581 = 66.40%**. Assign recovered histories to the first applicable category. As contributions to all histories, **4.01** points had enough early landings and mass and waited for service. In **29.67** points one additional touchdown suffices. In **3.51** points the history requires multiple additional touchdowns, relies on later MK1 mass or count and includes multiple late MK1 flights. Other late cargo combinations account for **8.86** points. A cancellation or common delay can limit which replacement deliveries exist and increase the mass burden on those that fly. The linked relay stress has a larger effect on recovery than the MK1 stress in these cases. [Operational evidence and common dependencies](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks) · [Procurement and cancellations](../wiki/society/state-funded-space-industry.md)

#### 2028 launch conditional on early access

Chang’e-7 and VIPER can meet the dedicated polar volatile prospecting criterion. A 2027 touchdown entails the qualifying launch. For Chang’e-7 in the no-eligible-touchdown state, allow an 8% chance of qualifying launch by 2027 without a qualifying landing. These paths give **23.69%** of all histories with early access and an already qualifying launch, or **77.30%** of early access histories. FLIP primarily demonstrates mobility, IM-4 carries a multipurpose science suite and MoonFall primarily scouts terrain. [Prospecting purposes and qualification evidence](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)

For states with early access still needing qualification, give Chang’e-7 a further **45%** launch chance if it lands later and **10%** in the no-eligible-landing state. Use **32%** for LUPEX if it lands by 2029 and **5%** otherwise. These weights discount open windows and an FY2028 target that extends into the next calendar year. Artemis IV is a crewed landing route and gets **20%** if Endurance lands early or **10%** otherwise, reflecting a shared readiness signal and further crew-specific tests. For VIPER and PROMISE use the state-specific chances below. The weights reflect delivery options and allow some launches followed by late, failed or ineligible landings. [Rover, option and crew evidence](../wiki/tech/lunar-landing-and-relay-missions.md#polar-landing-and-survey-roster)

| MK1 state in the same order | VIPER additional chance | PROMISE additional chance |
| --- | --- | --- |
| MK1 Endurance + VIPER / CLV-1 + Pegasus | 100% | 45% |
| MK1 Endurance / VIPER + CLV-1 + Pegasus | 55% | 45% |
| MK1 Endurance / CLV-1 | 10% | 30% |
| — / MK1 Endurance + CLV-1 + Pegasus | 5% | 22% |
| — / MK1 Endurance | 3% | 8% |
| — / — | 1% | 3% |

Add each state's already-qualified probability to its remaining probability times **1 − product of (1 − additional route probability)**. Additional routes are independent given the programme schedule state. They fill **4.64** percentage points of all histories among the **6.96** points with early access still needing qualification. Total weight is **28.33%** of all histories, or **28.3316 / 30.6419 = 92.46%** conditional on access. If both borderline roles count, give IM-4 early touchdowns automatic launch credit, other IM-4 states **75%** with a later touchdown and **15%** otherwise, and MoonFall **60%** with later touchdowns and **18%** otherwise. The 2028 conditional rises to **98.96%**. This sensitivity changes which observed mission purposes count. [Mission and vehicle roles](../wiki/tech/lunar-landing-and-relay-missions.md#polar-landing-and-survey-roster)

#### 2029 survey and operation after darkness

In histories meeting early access and the 2028 launch or crewed criterion, give each landed asset a joint row for direct South Pole composition data and operation after a full lunar night or multi-day polar eclipse by 2029. Late arrivals can have time for daytime measurements while missing a restart. Group MoonFall's operations on one row to reflect shared deployment. For each early-access state with history weight **w**, let **q** be its probability of satisfying the 2028 criterion. If at least one terrain-vehicle delivery lands, let **p = 0.60 × P(PROMISE launch by 2028 given this state)**. Otherwise set **p = 0**. The 0.60 factor allows for exercising the option and achieving surface delivery in time on the same ride. A qualifying PROMISE launch itself satisfies the 2028 gate, so its operations subset lies inside **q**. Apply **w × p** to results with the PROMISE row and **w × (q − p)** to results with the other landed assets alone. The launch input is conditional on the schedule state whether or not another mission has already qualified. A crewed arrival gives no automatic credit for either observation. [Surface experiments and post-darkness evidence](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)

| Landed asset | Both | Data only | Restart only |
| --- | --- | --- | --- |
| Griffin / FLIP | 10% | 25% | 10% |
| Chang’e-7 | 35% | 35% | 10% |
| Chang’e-8 | 15% | 30% | 15% |
| IM-4 | 0% | 55% | 0% |
| MK1 Endurance | 0% | 0% | 0% |
| VIPER | 0% | 70% | 0% |
| CLV-1 | 0% | 0% | 0% |
| Pegasus | 0% | 0% | 0% |
| LUPEX | 25% | 40% | 10% |
| Blue Ghost Mission 4 | 20% | 35% | 10% |
| ispace Mission 4 / MAGPIE | 0% | 65% | 0% |
| MoonFall combined | 25% | 35% | 5% |
| PROMISE | 45% | 20% | 10% |

The remainder of each asset row gives neither observation. For each landed set, multiply asset-level probabilities of missing data, missing restart and missing both, respectively. The probability of both observations is **1 − P(no data) − P(no restart) + P(neither)**. IM-4 or MAGPIE daytime data can combine with a separate FLIP or MoonFall restart. Distinct assets' operations are treated as independent after applying the landing and common-ride gates. Of all histories, the inherited launch-qualified weight is **28.33%**, with **26.84%** yielding data, **19.03%** a restart and **18.37%** both. Conditional on the inherited path these are **94.73%, 67.15% and 64.84%**. Data with no timely restart account for **29.89%** of this path. Require dated darkness and resumed operations to verify survival. [Flight and illumination verification](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)

### From an outpost to an industrial buyer

The funded delivery, rover and component projects above support prospecting and utilities. Bluefors' agreement names a buyer for helium-3 on Earth. A costly material also requires a functioning return service and must compete with terrestrial production at the purity the buyer accepts. For local water or oxygen, receipts from an independently funded flight or habitat program would establish a different source of demand. The [Lunar industry](#lunar-industry) tests a funded pilot and later scale-up. [Helium-3 buyers and return logistics](../wiki/concepts/lunar-earth-cargo.md)

### Lunar industry milestones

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
        "metric": "≥2 users · ≥2 services/year · pilot funded",
        "summary": "South Pole logs show at least two independently funded users and two service types in each of 2034–2036. A buyer funds a pilot plant."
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
| **2036** | **Shared services + funded industrial demand** | In each of 2034, 2035 and 2036, South Pole service logs show at least two independently funded customer programs using at least two types of utility between them. On the funded-pilot branch a paying industrial buyer or public industrial program also funds a ≥1 tonne/year pilot plant. The same annual use test applies to the science-only and recovery branches. |
| **2041** | **Factory #0 & pilot ISRU operating** | Sintered/stabilized landing pads and blast berms support recurring heavy landings, a ≥40 kWe continuous nuclear/hybrid power node operates ≥180 days/year, AND pilot ISRU produces ≥1 tonne/year of verified lunar oxygen, water, or sintered structural parts. |
| **2046** | **MW-class industrial park operating** | A ≥0.5 MWe continuous surface nuclear/hybrid power park operates at the lunar South Pole (with optional ELFO laser beaming or HVDC feed to PSRs) AND local production reaches ≥10 tonnes/year of accepted consumables or bulk materials. |
| **2051** | **Scaled multi-MW industry & external supply** | Lunar industrial capacity reaches ≥2 MWe continuous AND either delivers recurring propellant/structural mass to cislunar/orbital customers (e.g., orbital computing or depots) OR initiates a second automated heavy-industry annex on a flat high-titanium mare plain. |

For each three-year shared-service test, check dated operations or customer records for every calendar year. Scheduled maintenance is compatible with annual use. Incomplete records leave the test unresolved.

For 2041 and its recovery or later-pivot tests, count one tonne of verified product in the twelve months ending on the assessment date and at least 180 days of qualifying power in those same months. For 2046, use ten tonnes accepted during the final twelve months and operating continuous power at the deadline. For 2051, use documented continuous electrical capacity in service at year-end plus either at least two separately manifested and accepted deliveries to cislunar or orbital customers, or the start of physical construction at a second high-titanium mare site. An order or site announcement alone leaves the corresponding gate open.

### Why an outpost could persist without a factory

Firefly's Blue Ghost Mission 3 carrier Elytra has a planned six-month hosting service for an Italian-backed navigation experiment, alongside the NASA mission. This is a case where an independently funded user can buy a service from the same vehicle. The 2031 gate requires a surface utility and multi-year commitments, and the 2036 gate requires recorded operations. Check the orbital customer's extension and operating records and seek evidence for the corresponding surface service. [Shared lunar hosting](../wiki/concepts/commercial-space-exploration.md) · [Relay uptake and funding](../wiki/society/state-funded-space-industry.md)

For communications, a mission may have its own science budget and receive contacts from the anchor customer's allotment. Trace who can renew each commitment, then match the contracts to delivered service. A failure at a shared relay or ground station can interrupt service for both programmes. Reserved windows and an exercised backup path show whether a second customer can depend on the service through a busy period. Use these as signs of likely renewal and resilience. Score the milestone against the operating and funding criteria above. [Lunar relay capacity and backup paths](../wiki/tech/lunar-landing-and-relay-missions.md#shared-capacity-and-backup-paths)

Our 2031 estimate for operating utilities **and** two funded customer programs falls from 60% to 40%. NASA's four lunar deliveries announced in June put cargo on several suppliers' manifests. They share a purchaser. ESA's planned relay has a different financing mechanism: NASA offers transport in exchange for access. Both make shared services plausible. Landing the equipment and renewing two independent user budgets are additional hurdles. The outpost tree follows one sequence through every annual milestone. Its on-schedule path is only one contribution to this broader 40% judgment. [Lunar cargo customers](../wiki/concepts/lunar-base-development.md) · [Relay access and public budgets](../wiki/society/state-funded-space-industry.md) · [NASA delivery awards](https://www.nasa.gov/news-release/nasa-awards-more-moon-base-science-previews-new-opportunities/) · [ESA relay agreement](https://www.esa.int/articles/about-us/directorates/human-and-robotic-exploration/moon/lunar-science-tech-demos/lunar-pathfinder)

Given 2031 success, we put 25% on three years of shared operations with a funded industrial pilot, 50% on shared operations without that funding, and 25% on falling short of three years of shared service. Current buyers pay for science, mobility and communications. An industrial customer must also fund an output, accept its quality and cover the cost of delivery. Conflict can protect independent access while splitting the customer base. A fiscal compromise can save the landing and defer the tender for the second flight. Under a sensitivity test that changes only the chance of 2031 success from 40% to 20% or 60%, the 2036 shared-service estimate moves from 51% to 43% or 59%. These are subjective scenarios. [Public funding](../wiki/society/state-funded-space-industry.md) · [Alternative geopolitical paths](../wiki/concepts/geopolitical-drivers-of-space-expansion.md)

### Lunar settlement milestones

```spark-visual
{
  "type": "phase-progression",
  "id": "lunar-milestones-progression",
  "title": "Lunar Expansion Long-Term Milestones (2051–2151)",
  "scale_mode": "schematic",
  "caption": "Schematic (not to scale): Five quarter-century classification thresholds across the 125-year long-term horizon (2051–2151). Thresholds define observable criteria rather than validated engineering minimums.",
  "params": {
    "stages": [
      {
        "code": "2051",
        "label": "Sustained Shared Services",
        "metric": "≥2 programs · ≥2 utilities · 3 yr",
        "summary": "In each of 2049–2051, one lunar system serves at least two independently funded users with at least two service types between them. It is still in service at the deadline."
      },
      {
        "code": "2076",
        "label": "Routine Local Water/O2",
        "metric": "≥10 t/yr · ≥20% local · 3 yr",
        "summary": "At least one lunar customer uses ≥10 tonnes/year of lunar-derived water or oxygen accounting for ≥20% of its consumption for 3 consecutive years."
      },
      {
        "code": "2101",
        "label": "Multi-Site Industry",
        "metric": "≥2 sites · ≥100 t/yr output",
        "summary": "At least two distinct lunar industrial sites (e.g., South Pole + Mare annex) produce ≥100 tonnes/year of propellant, metals, or structural materials."
      },
      {
        "code": "2126",
        "label": "Lunar Household Residence",
        "metric": "≥100 residents · ≥10 households · 10 yr",
        "summary": "At least one lunar site continuously houses ≥100 residents including ≥10 households treating it as their primary home for 10 consecutive years."
      },
      {
        "code": "2151",
        "label": "Resilient Lunar Society",
        "metric": "≥1,000 residents OR ≥5-yr autonomy",
        "summary": "Lunar settlements either house ≥1,000 continuous residents with broad local manufacturing OR demonstrate ≥5-year critical-supply autonomy from Earth."
      }
    ]
  }
}
```

These thresholds define forecast categories; they are **not validated engineering requirements or minimum viable population sizes**. All outcomes follow the shared resolution policy in [forecasts/index](./index.md): inadequate evidence leaves a sibling pair `unresolved`, not failed.

| Year | Milestone | Criterion |
|---|---|---|
| **2051** | **Sustained shared lunar services** | In each of 2049, 2050 and 2051 the same lunar-surface system has dated records of use by at least two independently funded customer programs, covering at least two of power, communications, cargo handling and maintenance between them that year. It remains in service at the deadline. Routine maintenance between uses is allowed. Bridges both early-2036 and delayed-2040s paths from [Lunar industry](#lunar-industry). |
| **2076** | **Routine local water/oxygen** | At least one lunar customer has actually used lunar-origin water or oxygen at ≥10 tonnes/year and ≥20% of its total consumption of that same product across 2074–2076. Imported machinery is allowed; sample extraction, earthworks, metals, and Earth exports alone do not qualify. |
| **2101** | **Multi-site lunar industrial network** | At least two geographically distinct lunar industrial sites (e.g., a South Pole water/logistics hub plus a high-titanium mare metallurgy/manufacturing annex) operate concurrently and produce ≥100 tonnes/year combined of verified propellant, refined metals, or structural/energy components for lunar or orbital customers. |
| **2126** | **Sustained lunar households** | At least one lunar site has continuously housed ≥100 residents, including ≥10 households whose primary home is there rather than a work rotation, throughout 2117–2126. Turnover is allowed while totals persist; this does not establish reproduction, safe childhood, or independence. |
| **2151** | **A thousand residents with local supply or five-year critical autonomy** | Lunar habitation and industry either continuously sustain ≥1,000 residents with local food/structural/repair supply chains OR credibly demonstrate ≥5 years of survival without Earth resupply for life support, power, and critical maintenance ("vitamins" buffered or locally substituted). |

On the delayed-services path, count lunar-origin liquid oxygen by the mass that a paying flight program accepts into a vehicle tank on the lunar surface for propulsion. Count each delivery once. Plant output, stock in a depot, imported oxygen and payments to reserve capacity are excluded. Group contractors paid from the same flight-program budget as one buyer. The quantities below are forecast thresholds chosen for this branch.

## Near term

### 2027 — Repeatable uncrewed South Pole landings and relay established

- **Inherited path**: `index` (2026 baseline)
- **Question**: Are repeatable uncrewed South Pole soft landings (≥2 landings, ≥500 kg) and an operational relay node established by `2027-12-31`?
- **Deadline**: `2027-12-31` · **Evidence cutoff**: `2026-12-03`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `south-pole-access-2027` | At least two polar landings deliver 500 kg in total and a relay or navigation node operates | 31% | 31.0% | `low` | `pending` | `active` |
| `no-south-pole-access-2027` | Polar landing, payload or relay threshold missed | 69% | 69.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`south-pole-access-2027` (31%)**. The shared history calculation gives 30.64% across all histories. Griffin, Chang’e-7, IM-4, Endurance and VIPER can contribute under different schedules. A light touchdown can complete the count when a working service and a heavier delivery already exist. [Calculation](#polar-access-and-recovery-calculation) · [Dated mission roster](../wiki/tech/lunar-landing-and-relay-missions.md#polar-landing-and-survey-roster)
  - **`no-south-pole-access-2027` (69%)**. Delay, a light manifest and an outage can each break the conjunction. The original-year misses across early CLPS awards support caution about target dates. The low-payload case gives 23.03% access and the combined MK1 and service stress gives 22.45%. [Award cohorts](../wiki/society/state-funded-space-industry.md) · [Relay records](../wiki/tech/lunar-landing-and-relay-missions.md#relay-and-navigation-records)
- **Validation & revision signals**. Verify eligibility from dated touchdown coordinates, actual accepted cargo and evidence of December service. Watch for updated Chang’e-7 timing, Griffin cargo reconciliation, the VIPER option and relay commissioning.


### 2028 — Crewed lunar return or polar reconnaissance mission launched

- **Inherited path**: `index` → `south-pole-access-2027`
- **Question**: Does a crewed lunar landing succeed or a dedicated polar volatile-prospecting or ISRU-demo rover or lander successfully launch onto a translunar trajectory by `2028-12-31`?
- **Deadline**: `2028-12-31` · **Evidence cutoff**: `2026-12-03`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `crewed-or-recon-2028` | Crewed lunar return or polar recon mission launched | 92% | 28.5% | `low` | `pending` | `active` |
| `no-crewed-or-recon-2028` | Neither crewed landing nor polar recon launch achieved | 8% | 2.5% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`crewed-or-recon-2028` (92%)**. Early access selects for Chang’e-7 or VIPER launch in many of its histories. About 77% of access histories already have a qualified launch and later launch or crewed routes lift the conditional result to 92.46%. IM-4 and MoonFall give an eligibility sensitivity close to 99% under the model's launch assumptions. [Calculation](#polar-access-and-recovery-calculation) · [Mission purpose evidence](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)
  - **`no-crewed-or-recon-2028` (8%)**. A mobility or technology touchdown can supply access while dedicated prospects launch later and crewed readiness still lags. [Prospecting and crewed schedules](../wiki/tech/lunar-landing-and-relay-missions.md#polar-landing-and-survey-roster)
- **Validation & revision signals**. Check translunar trajectory records and purpose against the existing test. Track the VIPER and PROMISE options, Japan and India's joint launch date and crewed-lander tests.


### 2029 (Recovery fork) — Consequences of missing 2027 uncrewed access

- **Inherited path**: `index` → `no-south-pole-access-2027`
- **Question**: If 2027 access is missed, is repeatable uncrewed South Pole access recovered by `2029-12-31`?
- **Deadline**: `2029-12-31` · **Evidence cutoff**: `2026-12-03`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-access-recovery-2029` | Polar landings, delivered mass and relay or navigation service reach the access threshold | 66% | 45.5% | `low` | `pending` | `active` |
| `chronic-access-stall-2029` | Polar access threshold still missed by end of 2029 | 34% | 23.5% | `low` | `pending` | `active` |

For the 2029 recovery, count eligible landings and payload cumulatively from the start of 2026 through 2029 and verify an operating relay at the 2029 deadline.

- **Rationale & scenarios**:
  - **`delayed-access-recovery-2029` (66%)**. Among paths missing 2027, most recover as later landings add mass to earlier deliveries or service comes into operation. The calculation retains failed, pending and delayed missions and scores each deadline's service separately. [Calculation](#polar-access-and-recovery-calculation) · [Delivery and service evidence](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)
  - **`chronic-access-stall-2029` (34%)**. A common MK1 delay can hold multiple payloads while a persistent service outage can undo the benefit of adequate landings. The combined stress reduces the recovery conditional to 49.86%. Cancelled awards leave fewer replacement rides. [Mission dependencies](../wiki/tech/lunar-landing-and-relay-missions.md#polar-landing-and-survey-roster) · [Procurement cohort](../wiki/society/state-funded-space-industry.md)
- **Validation & revision signals**. Check which late payloads share a ride, count each accepted cargo once, and verify December 2029 service after any outage.


### 2029 — In-situ polar volatile survey and basic lunar-night survival

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028`
- **Question**: By `2029-12-31`, are direct South Pole regolith or volatile measurements returned and has at least one surface asset resumed operation after a full lunar night or multi-day polar eclipse?
- **Deadline**: `2029-12-31` · **Evidence cutoff**: `2026-12-03`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `polar-survey-night-survival-2029` | In-situ polar volatile survey & basic night survival | 65% | 18.5% | `low` | `pending` | `active` |
| `no-polar-survey-2029` | Polar volatile survey or night-survival demo missed | 35% | 10.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`polar-survey-night-survival-2029` (65%)**. The inherited mix of landed assets gives 64.84% for both observations. For example, a daylight assay may combine with a later restart from a different asset. PROMISE or MoonFall can support both observations if their common delivery and operations succeed. [Calculation](#polar-access-and-recovery-calculation) · [Surface and darkness checks](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)
  - **`no-polar-survey-2029` (35%)**. The calculation gives about 30% on this inherited path for returned daytime data without a timely restart. A planned night-capable power or thermal system still needs an actual dark interval and later functioning hardware. [Operating evidence](../wiki/tech/lunar-landing-and-relay-missions.md#delivery-survey-and-survival-checks)
- **Validation & revision signals**. Require returned direct measurements, documented darkness at the site and dated resumed operations. Track landing delays that leave insufficient time for a night or eclipse at the site.


### 2030 (Recovery fork) — Consequences of missing 2028 crewed/recon gate

- **Inherited path**: `index` → `south-pole-access-2027` → `no-crewed-or-recon-2028`
- **Question**: After missing 2028, is either the crewed landing or the polar recon launch achieved by `2030-12-31`?
- **Deadline**: `2030-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-crewed-or-recon-2030` | Crewed return or polar recon recovered by 2030 | 65% | 1.6% | `low` | `pending` | `active` |
| `program-stretchout-2030` | Neither crewed landing nor polar recon launch by end of 2030 | 35% | 0.9% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-crewed-or-recon-2030` (65%)**: Parallel US and Chinese lunar programs create strong political incentives to recover within two years (matching China's pre-2030 crewed goal).
  - **`program-stretchout-2030` (35%)**: Major vehicle redesigns, budget austerity, or geopolitical de-prioritization stretch timelines into the mid-2030s.
- **Validation & revision signals**: Track US/China crewed lander test flights and multi-year appropriations.

### 2030 — First initial surface utility deployed (power, comms, or mobility)

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029`
- **Question**: Is at least one dedicated multi-mission surface utility element (small kW-class power, comms hub, or shared mobility) deployed and operating at the South Pole by `2030-12-31`?
- **Deadline**: `2030-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `initial-utility-deployed-2030` | A South Pole utility serving multiple missions is deployed and operating | 60% | 11.1% | `very-low` | `pending` | `active` |
| `no-initial-utility-2030` | No initial surface utility deployed by 2030 | 40% | 7.4% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`initial-utility-deployed-2030` (60%)**: Aligns with NASA's 2029–2032 initial infrastructure phase (e.g., miniCAST-derived power/comms node, vertical solar array, or pressurized rover) and early ILRS basic-station elements. Still exploration-scale (kW-class), not an industrial factory.
  - **`no-initial-utility-2030` (40%)**: Heavy cargo lander availability and integrated surface-power procurement can slip past 2030 even after successful reconnaissance.
- **Validation & revision signals**: Track integrated-power contract awards, pressurized rover delivery schedules, and heavy cargo lander flights.

### 2031 (Recovery fork) — Consequences of missing 2029 survey or night survival

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `no-polar-survey-2029`
- **Question**: After missing 2029, are polar survey data and basic night survival recovered by `2031-12-31`, or does either milestone remain unmet?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-survey-2031` | Polar survey & night survival recovered by 2031 | 60% | 6.0% | `very-low` | `pending` | `active` |
| `polar-ops-bottleneck-2031` | Polar survey data or a demonstration of operation after darkness is still missing | 40% | 4.0% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-survey-2031` (60%)**: Follow-on robotic missions recover volatile measurements and night survival ~2 years late, delaying infrastructure siting decisions into the early 2030s.
  - **`polar-ops-bottleneck-2031` (40%)**: A late payload can miss the survey deadline even if a different asset survives the darkness. Equipment damage can prevent post-night operation even if composition data arrive. Check the two mission records separately before attributing either miss to a persistent polar failure.
- **Validation & revision signals**: Track robotic heater/RHU/battery night-survival rates and dust-mitigation test results.

### 2031 (Recovery fork) — Consequences of missing 2030 initial utility deployment

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029` → `no-initial-utility-2030`
- **Question**: After missing 2030, is a qualifying multi-mission surface utility operating by `2031-12-31`?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-utility-2031` | A South Pole utility serving multiple missions is deployed and operating | 60% | 4.4% | `very-low` | `pending` | `active` |
| `flags-and-footprints-only-2031` | Multi-mission surface utility still absent at end of 2031 | 40% | 3.0% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-utility-2031` (60%)**: One extra year for integrated hardware and delivery still falls inside NASA’s Phase Two. A late utility can be used by a single mission or serve later shared demand.
  - **`flags-and-footprints-only-2031` (40%)**: Short science visits, a single-purpose installation or repeated hardware delays can all leave the shared utility undeployed.
- **Validation & revision signals**: Distinguish crewed-landing publicity budgets from sustained surface-infrastructure line items.

### 2031 — Multi-year shared utility contracts locked in for 2032–2036

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029` → `initial-utility-deployed-2030`
- **Question**: Are funded multi-year contracts committing ≥2 independent programs to shared South Pole utilities across 2032–2036 signed by `2031-12-31`?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `shared-service-contracts-2031` | Multi-year shared utility contracts locked in | 65% | 7.2% | `very-low` | `pending` | `active` |
| `isolated-missions-only-2031` | No qualifying multi-year shared utility commitment | 35% | 3.9% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`shared-service-contracts-2031` (65%)**: An operating surface utility can draw commitments from two funded programs that need compatible power, communications or cargo handling. Whether those commitments become sustained operations or induce a paying industrial customer is assessed in the [Lunar industry](#lunar-industry).
  - **`isolated-missions-only-2031` (35%)**: Geopolitical rivalry or security restrictions prevent cross-program sharing, forcing agencies to duplicate isolated equipment rather than building a shared base.
- **Validation & revision signals**: Track cross-program service agreements, interoperability standards, cancellation terms, and — separately for post-2031 industrial demand — whether Earth AI/energy trends and orbital-compute economics justify off-Earth supply ([wiki/concepts/ai-driven-industrial-demand](../wiki/concepts/ai-driven-industrial-demand.md)).

### 2031 — A utility attracts funded users after polar landings recover

- **Inherited path**: `delayed-access-recovery-2029`
- **Question**: At year-end, is a dedicated South Pole utility operating, with binding multi-year contracts or appropriations for two independently funded programs to use it across 2032–2036?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-access-utility-buyers-2031` | Surface utility operating with two funded programs after delayed access | 45% | 20.5% | `very-low` | `pending` | `active` |
| `late-access-no-utility-buyers-2031` | Operating utility or two funded commitments missing | 55% | 25.0% | `very-low` | `pending` | `active` |

ESA’s November 2025 Argonaut industrial agreements identify a separately sponsored cargo system designed to deliver up to 1.5 tonnes per landing. Several suppliers building one ESA lander constitute a single customer budget. A delayed landing leaves two years to put the utility into operation and secure a second user. We assign 45% given the recovery. Revise on signed user commitments, independent appropriations and commissioning reports. [Argonaut cargo capacity and funding](../wiki/tech/lunar-landing-and-relay-missions.md) · [ESA Argonaut agreements](https://www.esa.int/media/argonaut-lunar-lander)

### 2031 — Initial South Pole utilities and 2032–2036 contracts locked in

- **Inherited path**: `index` (2026 baseline; all histories, including routes left open by the [South Pole outposts](#south-pole-outposts))
- **Question**: Are initial South Pole utilities deployed and multi-year 2032–2036 shared commitments locked in by `2031-12-31`?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `outpost-utilities-2031` | A South Pole utility operates and at least two programs have funded commitments to use it | 40% | 40.0% | `low` | `pending` | `active` |
| `no-outpost-utilities-2031` | Operating South Pole utility or two funded user commitments still missing | 60% | 60.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`outpost-utilities-2031` (40%)**: Captures both on-time and minor-slip 2027–2031 histories where NASA (CLPS 2 / Artemis lunar infrastructure) and/or CNSA (ILRS basic elements) put initial kW-class utilities on the ground and fund 2032–2036 operations.
  - **`no-outpost-utilities-2031` (60%)**: A working installation with only one funded customer falls on this branch. So do contracts for a utility still awaiting delivery. Distinguish a customer shortfall from a hardware delay by checking the commissioning record and each buyer’s budget.
- **Validation & revision signals**: Verify operating hardware, independently renewable budgets and agreements to use the service. Follow the 2031 procurement outcomes on near-term branches that currently stop at recovered landings. [South Pole outposts](#south-pole-outposts)

## Medium term

### 2036 (Recovery fork) — Shared lunar services after missing 2031

- **Inherited path**: `index` → `no-outpost-utilities-2031`
- **Question**: After missing the 2031 utility gate, do delayed programs still achieve 3-year shared lunar services by `2036-12-31`?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-services-2036` | Late recovery achieves shared lunar services by 2036 | 35% | 21.0% | `low` | `pending` | `active` |
| `no-services-2036` | Still no shared lunar services by 2036 | 65% | 39.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-services-2036` (35%)**: An accelerated deployment gets qualifying shared use underway in 2034. The ILRS basic-station target around 2035 supports this path if two programmes use at least two types of utility between them in 2034. [Station and infrastructure plans](../wiki/society/state-funded-space-industry.md)
  - **`no-services-2036` (65%)**: Missing 2031 leaves only 2 years to build and start a 3-year operating record by 2034, making a 2036 miss likely.
- **Validation & revision signals**: Track 2032–2034 utility deployments, multi-program access contracts and dated acceptance records starting in 2034. Check how late commissioning, priority conflicts or a common outage affect delivery in each required year. [Capacity and backup precedents](../wiki/tech/lunar-landing-and-relay-missions.md#shared-capacity-and-backup-paths)

### 2036 — Shared lunar services AND external industrial demand signal

- **Inherited path**: `index` → `outpost-utilities-2031`
- **Question**: By `2036-12-31`, are shared lunar services operating with a funded industrial pilot demand driver, operating without a funded industrial pilot, or below the shared-service threshold?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `services-and-demand-2036` | Shared lunar services operating + industrial demand funded | 25% | 10.0% | `low` | `pending` | `active` |
| `services-science-only-2036` | Shared services operating without a funded industrial pilot | 50% | 20.0% | `low` | `pending` | `active` |
| `services-stalled-2036` | Shared use falls short in at least one of 2034–2036 | 25% | 10.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`services-and-demand-2036` (25%)**: The critical **motive gate** — either `ai-industrial-expansion` (e.g., commercially viable orbital compute placing cislunar supply/propellant orders), `earth-development-limits`, or sustained `state-funded-expansion` strategic logistics funds a real ≥1 t/yr pilot factory.
  - **`services-science-only-2036` (50%)**: Science, communications and transport users can sustain the hub while industrial buyers continue to import, lack a budget, or fund only smaller experiments.
  - **`services-stalled-2036` (25%)**: Budget reversals, hardware attrition, or geopolitical fragmentation prevent qualifying use in one or more of the three years.
- **Validation & revision signals**: Track commercial orbital-compute economics ([wiki/tech/orbital-data-centers](../wiki/tech/orbital-data-centers.md)), AI energy/supply trends ([wiki/concepts/ai-driven-industrial-demand](../wiki/concepts/ai-driven-industrial-demand.md)), and binding ISRU off-take contracts.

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
- **Validation & revision signals**: Track the integrated surface-power and LR-1 awards, followed by deployment and measurements at the pilot node. In an illustrative 150-hour shadow, a 40 kW load needs 6 MWh, or 3 MWh from storage if 20 kW reaches it continuously from another source. Check recharge between shadows, seasonal uptime and whether pads and the pilot plant remain serviceable after heavy landings. [Polar power procurement and winter load cases](../wiki/tech/lunar-south-pole-industrial-power.md)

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
  - **`sub-mw-plateau-2046` (65%)**: This includes an operating 500 kWe plant whose customers take less than ten tonnes in the year, a smaller pilot, a pause or closure. A producer could also sell ten tonnes with batch operations even if power available in darkness falls below 500 kWe. Production receipts and winter power records would then support different parts of the joint milestone. [Winter load cases](../wiki/tech/lunar-south-pole-industrial-power.md)
- **Validation & revision signals**: Track fission launch clearances, generation and distribution capacity in service, power available at the worksite during a representative shadow, and multi-tonne annual output records. A backup-power test and the contract paying for reserve capacity would strengthen the case for sustained service. [Power delivered through polar darkness](../wiki/tech/lunar-south-pole-industrial-power.md)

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
- **Question**: After missing the 2031 and 2036 gates, does any lunar-surface system meet the settlement tree’s 2049–2051 shared-service test and remain operating at year-end?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `shared-services-after-two-misses-2051` | Shared lunar services operate in 2049–2051 after both misses | 45% | 17.55% | `very-low` | `pending` | `active` |
| `no-shared-services-after-two-misses-2051` | Shared services still miss the 2049–2051 test | 55% | 21.45% | `very-low` | `pending` | `active` |

The same system must serve two independently funded customer programs with at least two types of service between them in each of the three calendar years. A later science or transport appropriation could pay for infrastructure after a fifteen-year delay. We give recovery 45% because two earlier misses also point to persistent demand, transport or governance constraints. The residual covers separate national sites, short trials and services that close before year-end. Track payments, access agreements and service logs for each program. A qualifying site may be outside the South Pole. [2051 shared-service criterion](#lunar-settlement)

### 2051 — Separate national sites after three missed shared-service milestones

- **Inherited path**: `no-shared-services-after-two-misses-2051`
- **Question**: Do two civil sites run by different national or coalition budgets sustain operations without standing access to each other’s services in 2049–2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `parallel-civil-sites-2051` | Two governments maintain civil lunar sites without routine access to each other’s services | 20% | 4.29% | `very-low` | `pending` | `active` |
| `no-parallel-civil-sites-2051` | No pair of separately supported sites meets the operations and access tests | 80% | 17.16% | `very-low` | `pending` | `active` |

Apply the same operating and access tests as the 2101 separate-sites fork. At each distinct site, civil science or logistics must run on at least 90 UTC dates in each calendar year. Robotic operations qualify. Contracts and operating records must cover all three years and show neither operator has standing access to the other’s power, communications, cargo handling or maintenance. One-off emergency assistance is allowed. Incomplete records leave the fork unresolved. Sovereign access to lunar data could justify two budgets. Earth freight, competing domestic spending or a modest exchange of relay capacity can keep the pair below this threshold. We assign 20% on this history. The 4.29% is its contribution across all histories. Check each site’s activity logs, replacement orders and agreements for routine access. [Alternative national sponsorship](../wiki/concepts/geopolitical-drivers-of-space-expansion.md) · [Lunar relay records](../wiki/tech/lunar-landing-and-relay-missions.md)

### 2051 — Sustained shared lunar services operating

- **Inherited path**: `index` (2026 baseline). The 65% is a separate, low-confidence judgment about 2049–2051. The industry tree puts 51% on shared services in 2034–2036 across its industrial, science-only and delayed paths. The 2051 test requires records for two service types and two independently funded customers in each year of its own window, with the system still in service at year-end. Early services can lapse and late ones can start during the intervening 15 years. [Lunar industry](#lunar-industry)
- **Independent cross-check**: Weight the 2036 histories by their prospects for the later three-year window. We estimate 80% if shared services operated in 2036 (51% of histories), 65% after early funded utilities stalled (10%), and 45% after both early gates were missed (39%). That yields 0.51 × 0.80 + 0.10 × 0.65 + 0.39 × 0.45 = **64.85%**, consistent with the rounded 65%. In the last history, changing only recovery from 45% to 25–65% moves the total to roughly 57–73%. The inputs are judgments about retention and late entry. [Medium-term recovery fork](#lunar-industry) [Combining conditional probabilities](../wiki/concepts/conditional-and-joint-probability.md)
- **Question**: Do service records show qualifying use in each of 2049, 2050 and 2051, with the same lunar system still in service at the deadline?
- **Deadline**: `2051-12-31` · **Period**: `2026-11-28/2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `lunar-services-2051` | Sustained shared lunar services operating | 65% | 65.0% | `low` | `pending` | `active` |
| `no-lunar-services-2051` | No sustained shared lunar services by 2051 | 35% | 35.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`lunar-services-2051` (65%)**: Gives 25 years for NASA/Artemis, CNSA/ILRS, and commercial logistics providers to establish at least one multi-customer utility hub (whether by 2036 or after a 2040s recovery). Does not require permanent residents, profitability, or MW-class factories.
  - **`no-lunar-services-2051` (35%)**: Missions remain isolated national sorties, budgets contract after symbolic crewed landings, or terrestrial alternatives keep lunar infrastructure unfunded (`earth-centered-development`).
- **Validation & revision signals**: After the 2036 assessment, track renewals, replacement customers and retirement of equipment at early sites. For late entrants, track funded deployment and acceptance by independent customers. Re-estimate the 2051 fork from those histories and score actual service in its own three-year window.

## Long term

### 2076 — Routine local water/oxygen use after sustained shared services

- **Inherited path**: `index` → `lunar-services-2051`
- **Question**: Is routine lunar-origin water or oxygen use achieved across 2074–2076?
- **Deadline**: `2076-12-31` · **Period**: `2052-01-01/2076-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `local-consumables-2076` | Routine lunar water/O2 in use | 55% | 35.8% | `very-low` | `pending` | `active` |
| `no-local-consumables-2076` | No routine lunar water/O2 | 45% | 29.3% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`local-consumables-2076` (55%)**: Explicitly adopts `lunar-local-supply` with a paying customer (state logistics, cislunar depots, or orbital computing). Imported machinery and public purchasing remain allowed; this proves neither commercial profitability nor Earth exports. [Lunar production and delivered cost](../wiki/tech/lunar-resource-utilization.md)
  - **`no-local-consumables-2076` (45%)**: Captures poor deposits, high dust/thermal wear, short contracts, or ultra-cheap reusable Earth launch outcompeting local extraction.
- **Validation & revision signals**: Track measured feedstock, equipment MTBF, power/thermal budgets, and actual annual accepted output ([wiki/tech/lunar-resource-utilization](../wiki/tech/lunar-resource-utilization.md)).

### 2076 — Delayed shared lunar services after missing 2051

- **Inherited path**: `index` → `no-lunar-services-2051`
- **Question**: After missing the 2051 milestone, does a lunar system meet the same annual use test in each of 2074–2076 and remain in service at the deadline?
- **Deadline**: `2076-12-31` · **Period**: `2052-01-01/2076-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-lunar-services-2076` | Delayed shared lunar services operating | 45% | 15.8% | `very-low` | `pending` | `active` |
| `still-no-lunar-services-2076` | Still no shared lunar services | 55% | 19.3% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-lunar-services-2076` (45%)**: An additional quarter-century allows new funding cycles, improved robotics, or late orbital demand to revive shared lunar infrastructure.
  - **`still-no-lunar-services-2076` (55%)**: Weak demand can limit missions to occasional visits. Separately financed national programs can also operate civil infrastructure for their own missions while falling short of the shared-service threshold.
- **Validation & revision signals**: Look for newly funded independent customers and multi-year utility contracts after 2051.

### 2101 — Multi-site lunar industrial network after routine local consumables

- **Inherited path**: `index` → `lunar-services-2051` → `local-consumables-2076`
- **Question**: Is a multi-site lunar industrial network (≥2 distinct sites, ≥100 tonnes/year combined output) operating by `2101-12-31`?
- **Deadline**: `2101-12-31` · **Period**: `2077-01-01/2101-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `multi-site-industry-2101` | Multi-site lunar industrial network operating | 55% | 19.7% | `very-low` | `pending` | `active` |
| `single-hub-industry-2101` | Multi-site output below threshold or industry ceases | 45% | 16.1% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`multi-site-industry-2101` (55%)**: Reflects the long-term South Pole saturation fork in [wiki/tech/lunar-south-pole-industrial-power](../wiki/tech/lunar-south-pole-industrial-power.md) — once local propellant and logistics mature, heavy metallurgy, mass-multiplier manufacturing (metals, basalt fibers, local solar), and potential mass drivers expand onto flat high-titanium mare plains alongside the South Pole hub.
  - **`single-hub-industry-2101` (45%)**: One polar hub, several low-throughput sites, loss of the earlier customer or closure can each produce this result. The 2076 record establishes operation in that earlier window only.
- **Validation & revision signals**: Track total MW-scale lunar power deployment, non-volatile metal/structural output, and multi-site surface/suborbital logistics.

### 2101 — Spacecraft regularly take delivery of lunar liquid oxygen after shared services arrive late

- **Inherited path**: `index` → `no-lunar-services-2051` → `delayed-lunar-services-2076`
- **Question**: Does at least one lunar surface site deliver a combined ≥10 tonnes of local liquid oxygen to flight customers in each of 2099, 2100 and 2101?
- **Deadline**: `2101-12-31` · **Period**: `2077-01-01/2101-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-hub-oxygen-deliveries-2101` | Spacecraft regularly take delivery of lunar liquid oxygen | 40% | 6.3% | `very-low` | `pending` | `active` |
| `late-hub-no-oxygen-deliveries-2101` | No site reaches the delivery threshold in all three years | 60% | 9.5% | `very-low` | `pending` | `active` |

NASA's 2020 polar-water study sized a plant to produce 10 tonnes of oxygen plus fuel hydrogen in 225 days. In 2025 NASA reported ground tests of oxygen liquefaction in a prototype lander tank. Flight frequency, product losses before transfer and customer acceptance remain open. [Polar oxygen production and liquefaction](../wiki/tech/lunar-resource-utilization.md) · [NASA system study](https://ntrs.nasa.gov/citations/20205008303) · [NASA tank tests](https://ntrs.nasa.gov/citations/20250000432)

Six crew consuming 0.895 kg of oxygen per person-day use about 1.96 tonnes per year for metabolism. Recycling and cabin losses affect how much fresh oxygen the habitat must buy. [Gross and makeup oxygen](../wiki/tech/spaceflight-life-support.md) · [NASA life support baseline, Table 3-31](https://ntrs.nasa.gov/api/citations/20210024855/downloads/BVAD_2.15.22-final.pdf)

- **`late-hub-oxygen-deliveries-2101` (40%)**: A government cargo program or a commercial operator could underwrite the plant through repeat purchases. In an illustrative flight schedule, two 5-tonne vehicle deliveries reach the annual threshold.
- **`late-hub-no-oxygen-deliveries-2101` (60%)**: If one of those flights slips to the following year, only 5 tonnes count that year. This outcome also covers sites serving habitats alone, cheaper Earth deliveries and closure.
- **Validation & revision signals**: Raise the estimate for regular deliveries when funded flight schedules, compatible tanks and measured transfer losses support three years of deliveries. [Lunar resource utilization](../wiki/tech/lunar-resource-utilization.md)

### 2101 — Two national programs sustain civil outposts without routine access to each other's services

- **Inherited path**: `index` → `no-lunar-services-2051` → `still-no-lunar-services-2076`
- **Question**: Does the same pair of distinct lunar surface sites, each run by a different country or coalition with a separate budget, meet both conditions below throughout 2099–2101?
- **Deadline**: `2101-12-31` · **Period**: `2077-01-01/2101-12-31` · **Evidence cutoff**: `2026-11-28`

Each site's logs must document civil science or logistics on ≥90 distinct UTC dates in **each** calendar year. Robotic operations qualify. Throughout the three years, neither operator has standing access to the other's power, communications, cargo handling or maintenance. Verify the absence of access from contracts or operator records covering those services. A one-off emergency relay is allowed. A standing agreement granting capacity in either direction disqualifies that pair. Incomplete records leave the fork unresolved under the shared policy.

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `separate-civil-outposts-2101` | Two national programs sustain civil outposts without routine access to each other's services | 25% | 4.8% | `very-low` | `pending` | `active` |
| `no-separate-civil-outposts-2101` | No pair of sites meets both the operations and separate-access tests | 75% | 14.4% | `very-low` | `pending` | `active` |

- **`separate-civil-outposts-2101` (25%)**: We give this a minority share even after two missed milestones. Independent access can justify two public budgets, but both must fund several years of operations and forgo routine cross-service access. The outcome concerns the qualifying pair. Wider cooperation elsewhere can coexist with it.
- **`no-separate-civil-outposts-2101` (75%)**: One sponsor may withdraw, both may fund only short sorties, or the programs may buy relay time from one another to avoid duplicating equipment. A shift in European, U.S., Chinese or Russian participation can change each path without determining it.
- **Validation & revision signals**: Compare each operator's appropriations, equipment-replacement orders, activity logs and agreements granting capacity to other operators. Contemporary examples include the U.S.–European Lunar Pathfinder exchange and China's proposed autonomous research station. The link from these choices to 2101 is an agent extrapolation. [Public procurement evidence](../wiki/society/state-funded-space-industry.md) · [Geopolitical scenarios](../wiki/concepts/geopolitical-drivers-of-space-expansion.md)

### 2126 — Multiple flight programs sustain purchases at a qualifying oxygen site

- **Inherited path**: `index` → `no-lunar-services-2051` → `delayed-lunar-services-2076` → `late-hub-oxygen-deliveries-2101`
- **Question**: At any one site that qualified in 2101, do deliveries total ≥10 tonnes in each of 2124–2126, with no single buyer taking more than two thirds of that site's delivered mass in any of those years?
- **Deadline**: `2126-12-31` · **Period**: `2102-01-01/2126-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-hub-diverse-buyers-2126` | Multiple buyers sustain deliveries above the threshold | 35% | 2.2% | `very-low` | `pending` | `active` |
| `late-hub-no-diverse-buyers-2126` | Deliveries fall short on annual volume or buyer diversity | 65% | 4.1% | `very-low` | `pending` | `active` |

- **`late-hub-diverse-buyers-2126` (35%)**: A second, independently funded fleet could use the first fleet's certified transfer equipment, reducing the cost of entry.
- **`late-hub-no-diverse-buyers-2126` (65%)**: The first buyer may reserve the few available loading slots to protect its own schedule. That guarantee can finance the plant while making entry harder for another buyer. This outcome also covers falling volume, relocation and closure. [Oxygen delivery and loading rights](../wiki/tech/lunar-resource-utilization.md)
- **Validation & revision signals**: Check who funds each flight, who controls the slots, and annual tank receipts by buyer. Two fleets with independent budgets can still share a lander design whose grounding interrupts both.

### 2126 — Sustained lunar households after multi-site lunar industry

- **Inherited path**: `index` → `lunar-services-2051` → `local-consumables-2076` → `multi-site-industry-2101`
- **Question**: Is sustained lunar household residence (≥100 residents, ≥10 households across 2117–2126) achieved by `2126-12-31`?
- **Deadline**: `2126-12-31` · **Period**: `2102-01-01/2126-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `local-supply-households-2126` | Lunar households established (industrial path) | 45% | 8.8% | `very-low` | `pending` | `active` |
| `local-supply-no-households-2126` | Household residence below threshold on the industrial path | 55% | 10.8% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`local-supply-households-2126` (45%)**: A mature multi-site industrial network lowers housing and supply barriers, enabling employment-led or community-led permanent residence if health, partial gravity, rights, and exit options work ([wiki/society/community-led-settlement](../wiki/society/community-led-settlement.md), [wiki/society/migration-contracts-and-resident-rights](../wiki/society/migration-contracts-and-resident-rights.md)).
  - **`local-supply-no-households-2126` (55%)**: Because Earth–Moon round-trip light delay is only ~2.56 seconds, teleoperated robotics and rotating crews can run a large lunar industrial economy with zero permanent families. [Earth–Moon signal times](../wiki/society/company-government.md)
- **Validation & revision signals**: Verify long-term household residency records separately from industrial tonnage or rotational worker headcount.

### 2126 — Sustained lunar households without routine 2076 local water/oxygen

- **Inherited path**: `index` → `lunar-services-2051` → `no-local-consumables-2076`
- **Question**: Is sustained lunar household residence achieved across 2117–2126 despite missing the 2076 local water/oxygen milestone?
- **Deadline**: `2126-12-31` · **Period**: `2077-01-01/2126-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `import-path-households-2126` | Lunar households established (import/late path) | 15% | 4.4% | `very-low` | `pending` | `active` |
| `import-path-no-households-2126` | No site sustains 100 residents including ten households throughout 2117–2126 | 85% | 24.9% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`import-path-households-2126` (15%)**: Reserves a path for strongly funded community/state settlements supported by cheap Earth transport or post-2076 local production.
  - **`import-path-no-households-2126` (85%)**: Broad residual reflecting accumulated funding, health, and household-preference barriers without early local supply.
- **Validation & revision signals**: Evaluate via actual household residence records rather than treating absent 2076 local oxygen as proof of abandonment.

### 2151 — A thousand residents with local supply or five-year critical autonomy

- **Inherited path**: `index` → `lunar-services-2051` → `local-consumables-2076` → `multi-site-industry-2101` → `local-supply-households-2126`
- **Question**: By `2151-12-31`, do lunar settlements reach ≥1,000 continuous residents with broad local manufacturing OR ≥5-year critical-supply autonomy from Earth?
- **Deadline**: `2151-12-31` · **Period**: `2127-01-01/2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `resilient-lunar-society-2151` | A thousand residents with local supply or five-year critical autonomy | 40% | 3.5% | `very-low` | `pending` | `active` |
| `earth-dependent-households-2151` | Neither population-and-supply nor critical autonomy threshold achieved | 60% | 5.3% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`resilient-lunar-society-2151` (40%)**: Over 125 years, a populated multi-site lunar economy closes most of the material and agricultural loop (or maintains deep strategic reserves of Earth "vitamins" like chips, catalysts, and enriched fuel), approaching the `civilization-backup` objective without assuming 100% eternal autarky. [Civilization backup and supply dependence](../wiki/concepts/space-expansion-motives.md)
  - **`earth-dependent-households-2151` (60%)**: Several smaller towns could still depend on Earth for specialist medicine, semiconductors or fuel. This outcome also covers the disappearance of the 2126 households. Conversely, the population-and-supply route to the positive outcome can coexist with dependence on imported critical supplies.
- **Validation & revision signals**: Track local closure of food, pharmaceuticals, electronics/spares, and nuclear fuel cycles, plus total permanent resident population.

## Dependencies and unresolved validation

### South Pole outpost dependencies

- **Borrowed worldbuilding premises**: Relies on `state-funded-expansion` and geopolitical competition as the primary 2027–2031 payer ([wiki/concepts/geopolitical-drivers-of-space-expansion](../wiki/concepts/geopolitical-drivers-of-space-expansion.md)); does not assume `ai-industrial-expansion`, `earth-development-limits`, or commercial polar ice reserves are already established.
- **Open checks**: Polar deposit quality, shared-service contract continuity, and post-2031 industrial demand remain tracked in [open-questions](../open-questions.md).

### Lunar industry dependencies

- **Core technical & economic dependencies**: [wiki/tech/lunar-south-pole-industrial-power](../wiki/tech/lunar-south-pole-industrial-power.md), [wiki/tech/lunar-resource-utilization](../wiki/tech/lunar-resource-utilization.md), [wiki/concepts/ai-driven-industrial-demand](../wiki/concepts/ai-driven-industrial-demand.md), and [wiki/concepts/earth-development-limits](../wiki/concepts/earth-development-limits.md).
- **Open checks**: HALEU launch approval, dust-wear MTBF, ELFO laser vs. HVDC crossover, and paying off-Earth demand remain tracked in [open-questions](../open-questions.md).

### Lunar settlement dependencies

For the 2126 and 2151 habitation paths, Chang'e-4 data yielded a dose-equivalent rate in water of 57.1 ± 10.6 µSv/h from charged galactic cosmic rays at the lander during the observation period. Estimating residents' doses requires the habitat shielding and occupancy schedule. A 2021 NASA Ames review found no direct long-term human evidence for partial gravity. Family residence and a five-year resupply trial would still leave health across generations an open question. [Evidence for long-term lunar residence](../wiki/concepts/lunar-base-development.md) · [Chang'e-4 measurements](https://doi.org/10.1126/sciadv.aaz1334) · [NASA partial-gravity review](https://ntrs.nasa.gov/citations/20210019591)

- **Physics and open checks**: Radiation, 1/6 g multigenerational health, full ecosystem closure, and industrial "vitamins" substitution remain unresolved in [open-questions](../open-questions.md). [canon/laws](../canon/laws.md) and [canon/timeline](../canon/timeline.md) remain unchanged.

## Revision history

- `2026-11-30` Added evidence on relay allocation, priority and shared dependencies to the 2031 and 2036 validation. Clarified that a station target in 2035 needs earlier utility use to qualify for the 2034–2036 window. Retained the forecasts at their existing estimates and deadlines. [Shared-service session](../sessions/2026-11-30-shared-lunar-services.md)

- `2026-11-30` Distinguished missing polar measurements, commissioning, funded users and sustained residence from inferred causes of a miss. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- `2026-11-29` Added schedule comparisons through the 2021 CLPS awards and the short-duration independently funded hosting case. [Open questions research](../sessions/2026-11-29-open-questions-research.md)

- `2026-11-28` Revised the 2028 conditional from 70% to 80% for overlap with a preceding prospecting flight and recalculated descendants. The all-on-time contracts path rises from 6.2% to 7.1%. Extended the 21.45% three-miss history to separately operated national sites. Synchronized the three-year use tests and diagrams to require annual service records and allow routine maintenance. [Stress test](../sessions/2026-11-28-space-exploration-stress-test.md)

- `2026-11-28` Brought the three lunar trees into one topic and ordered their forks by deadline. [Session record](../sessions/2026-11-28-forecast-organization.md)

### South Pole outpost revisions

- `2026-12-03` Replaced the illustrative independent three-lander access calculation with the dated mission roster, correlated programme schedules and separate year-end relay states. Early access moves from 35% to 31%, 2028 prospecting or crewed return from 80% to 92% conditional on early access, and 2029 recovery from 65% to 66% conditional on the early miss. Conditioning on landed assets gives 64.84% for survey plus post-darkness operation and retains 65% after rounding. Recomputed each outpost path from those four sibling pairs, including paths whose published conditional estimates retain their previous values. The all-on-time 2031 contracts path changes from 7.1% to 7.2%, and the recovered-access contracts path from 19.0% to 20.5%. Original fork criteria and deadlines provide the comparison. [Polar payload delivery session](../sessions/2026-12-03-lunar-polar-payload-delivery.md)

- `2026-11-28` Extended the former 42.25% recovered-access leaf through 2031. Recomputed the original nine forks and retained their conditional estimates. Candidate combined landing, mass and relay success remains a low-confidence 35% at the first gate. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` revised the 2027 combined access judgment from 60% to 35% after checking the eligible sites, Chang’e-7 delay and status of cargo awards. Downstream conditional estimates retain their 2026-11-24 values. Recalculated path products reduce the all-on-time contracts path from 10.6% to 6.2%. The old 63.7% sum pooled different recovery outcomes and cannot estimate 2036 operations. [Session](../sessions/2026-11-28-lunar-development-outlook.md)
- `2026-11-24`: Created realistic 5-year annual South Pole outpost buildup tree (`2027–2031`) grounded in 2026 NASA/CNSA schedules and state-funded exploration motives, explicitly deferring industrial factories to 2036–2051+ conditional on paying demand (such as AI/orbital compute).

### Lunar industry revisions

- `2026-11-28` Added winter power balances and metering evidence for the 2041 pilot and 2046 industrial park, with a scenario for accepted output from interruptible production. [Session record](../sessions/2026-11-28-lunar-winter-power.md)

- `2026-11-28` Specified the previous ambiguous power ranges “≥40–100 kWe” and “≥0.5–1 MWe” as lower-end floors, and defined operating and external-delivery records. Revisiting power and product scale-up lowered the 2046 and 2051 conditional estimates from 55% each to 35% and 40%. The exact fast path fell from 1.815% to 0.84%. Added a 2051 recovery test under the former 39% leaf. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` Revised 2031 from 60/40 to 40/60. Conditional on a timely 2031 outpost, the 2036 split changed from 55/30/15 to 25/50/25 for shared services with a funded pilot, shared services without one, and a missed shared-service threshold. The separate 35% recovery estimate after a 2031 miss is retained. Applying these weights changes the 2036 shared-service total from 65% to 51%. The previous dated forecast and its descendants are preserved in Git. [Session record](../sessions/2026-11-28-lunar-development-outlook.md)

- `2026-11-24`: Created 25-year medium-term lunar industrialization tree (`2031–2051`, 5-year steps) bridging [South Pole outposts](#south-pole-outposts) (`2027–2031`) and [forecasts/lunar-expansion](#lunar-settlement) (`2051–2151`).

### Lunar settlement revisions

- `2026-11-28` Rebuilt the 2051 estimate from three distinct 2036 histories and retained the rounded 65%. Reviewed all ten existing forks and widened residual labels to include loss of earlier infrastructure or households. The 2151 positive result has two qualifying routes, only one of which demonstrates five-year autonomy. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` advanced the evidence cutoff from November 24, retained the independent 65% estimate for 2051 and added the 2101 separate-outposts fork. The former 2076 leaf carried an exact 19.25%. Its two descendants retain that total. [Development outlook session](../sessions/2026-11-28-lunar-development-outlook.md)

- `2026-11-28` added the 2101 liquid oxygen delivery and 2126 buyer-diversity forks beneath delayed shared services. Earlier studies inform the physical scale. Both conditional estimates are agent extrapolations at the existing evidence cutoff. [Session record](../sessions/2026-11-28-lunar-oxygen-buyers.md)

- `2026-11-24`: Expanded the long-term tier to the 5-step quarter-century grid (`2051`, `2076`, `2101`, `2126`, `2151`; capped at `Y0+125`). Moved the early `2036` shared-services checkpoint into the dedicated 25-year mid-term tree ([Lunar industry](#lunar-industry)), anchored the long-term root at `2051`, and added `2101` (multi-site industrial network) and `2151` (resilient multi-year-autonomous lunar society) while preserving the `2076` and `2126` milestones.
- `2026-11-24`: Replaced single-letter milestone variables (`S`, `L`, `H`) with plain-language event descriptions; retired the 1000-year (`3026`) forks (`early-households-independent-3026`, `early-households-not-independent-3026`, `later-households-independent-3026`, `later-households-not-independent-3026`).
- `2026-11-19`: Initial lunar-led forecast tree created ([sessions/2026-11-19-initial-forecast-tree](../sessions/2026-11-19-initial-forecast-tree.md)).
