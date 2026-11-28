---
title: "Lunar South Pole outpost buildup: 5-year annual roadmap (2027–2031)"
id: "lunar-outpost-near-term"
period: "2026-11-24/2031-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# Lunar South Pole outpost buildup: 5-year annual roadmap (2027–2031)

Baseline: [forecasts/index](./index.md) · Long-horizon companion tree: [forecasts/lunar-expansion](./lunar-expansion.md)

The annual tier of the rolling 125-year grid follows the path from polar landings and reconnaissance to a utility shared by several programs. Governments already buy exploration and transport. The business case for sustained lunar production depends on what customers will actually use and what they would pay for Earth deliveries.

## Tree overview

The 11 active leaves sum to 100% before rounding. Two distinct histories secure 2032–2036 contracts by the end of 2031. The all-on-time path contributes 6.2%, and recovery of polar access by 2029 followed by an operating utility and funded users contributes 19.0%. Together they account for about **25.2%** of all histories. Unexpanded paths can also secure contracts. The [medium-term tree](./lunar-industrial-mid-term.md) asks what happens across every history and requires an operating utility at the 2031 deadline.

```text
2026 baseline (index)
├── 2027 · Repeatable uncrewed South Pole landings & relay established: south-pole-access-2027 (35% | path 35.0%) [pending]
│   ├── 2028 · Crewed lunar return or polar recon rover launched: crewed-or-recon-2028 (70% | path 24.5%) [pending]
│   │   ├── 2029 · In-situ polar volatile survey & basic night survival: polar-survey-night-survival-2029 (65% | path 15.9%) [pending]
│   │   │   ├── 2030 · First initial surface utility deployed (power/comms/mobility): initial-utility-deployed-2030 (60% | path 9.6%) [pending]
│   │   │   │   ├── 2031 · Multi-year shared utility contracts locked in: shared-service-contracts-2031 (65% | path 6.2%) [pending] *
│   │   │   │   └── 2031 · No qualifying multi-year shared utility commitment: isolated-missions-only-2031 (35% | path 3.3%) [pending] *
│   │   │   └── 2030 · No initial surface utility deployed by 2030: no-initial-utility-2030 (40% | path 6.4%) [pending]
│   │   │       ├── 2031 · Initial surface utility recovered by 2031: delayed-utility-2031 (60% | path 3.8%) [pending] *
│   │   │       └── 2031 · Multi-mission surface utility still absent at end of 2031: flags-and-footprints-only-2031 (40% | path 2.5%) [pending] *
│   │   └── 2029 · Polar volatile survey or night-survival demo missed: no-polar-survey-2029 (35% | path 8.6%) [pending]
│   │       ├── 2031 · Polar survey & night survival recovered by 2031: delayed-survey-2031 (60% | path 5.1%) [pending] *
│   │       └── 2031 · Persistent polar-operations bottleneck through 2031: polar-ops-bottleneck-2031 (40% | path 3.4%) [pending] *
│   └── 2028 · Neither crewed landing nor polar recon launch achieved: no-crewed-or-recon-2028 (30% | path 10.5%) [pending]
│       ├── 2030 · Crewed return or polar recon recovered by 2030: delayed-crewed-or-recon-2030 (65% | path 6.8%) [pending] *
│       └── 2030 · Neither crewed landing nor polar recon launch by end of 2030: program-stretchout-2030 (35% | path 3.7%) [pending] *
└── 2027 · Polar landing, payload or relay threshold missed: no-south-pole-access-2027 (65% | path 65.0%) [pending]
    ├── 2029 · Uncrewed South Pole access recovered by 2029 (2-yr slip): delayed-access-recovery-2029 (65% | path 42.3%) [pending]
    │   ├── 2031 · Surface utility operating with two funded programs after delayed access: late-access-utility-buyers-2031 (45% | path 19.0%) [pending] *
    │   └── 2031 · Operating utility or two funded commitments missing: late-access-no-utility-buyers-2031 (55% | path 23.2%) [pending] *
    └── 2029 · Polar access threshold still missed by end of 2029: chronic-access-stall-2029 (35% | path 22.8%) [pending] *
```

## Observable milestones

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
        "metric": "Crewed landing OR polar rover",
        "summary": "Either a crewed lunar landing succeeds OR a dedicated polar resource-prospecting rover (PROMISE/Chang'e-7 class) launches toward the South Pole."
      },
      {
        "code": "2029",
        "label": "Volatile Survey & Night Survival",
        "metric": "In-situ data · ≥1 lunar night",
        "summary": "Direct in-situ South Pole regolith/volatile measurements are returned AND a surface asset survives at least one full lunar night/eclipse."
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

## Forks

### 2027 — Repeatable uncrewed South Pole landings and relay established

- **Inherited path**: `index` (2026 baseline)
- **Question**: Are repeatable uncrewed South Pole soft landings (≥2 landings, ≥500 kg) and an operational relay node established by `2027-12-31`?
- **Deadline**: `2027-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `south-pole-access-2027` | Repeatable uncrewed South Pole landings & relay established | 35% | 35.0% | `low` | `pending` | `active` |
| `no-south-pole-access-2027` | Polar landing, payload or relay threshold missed | 65% | 65.0% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`south-pole-access-2027` (35%)**: Griffin-1's ground tests and China's polar mission hardware make qualifying landings plausible. Queqiao-2 completed relay tests in 2024. An existing relay can satisfy the operational requirement if it is still in service at the deadline. [Relay flight record](../wiki/tech/lunar-landing-and-relay-missions.md) · [Relay tests](https://english.www.gov.cn/news/202404/12/content_WS6618a4a4c6d0868f4e8e5f98.html)
  - **`no-south-pole-access-2027` (65%)**: Two soft landings at or beyond 80°S and 500 kg of cumulative payload must coincide with relay availability. Another missed launch window or too little landed payload can defeat this combined test even if several missions fly elsewhere. The 35/65 split is a low-confidence judgment.
As a sensitivity check, suppose three candidates each have an independent 45% chance of an eligible soft landing by the deadline. The chance of at least two is 3 × 0.45² × 0.55 + 0.45³ = 42.525%. If those histories have an 80% chance of also meeting the combined mass and relay tests, the whole gate is about 34%. Both inputs are illustrative. Hardware and calendar slips can be shared. The 2019 and 2020 NASA purchase cohorts give a reason to discount early schedules, while Griffin ground tests and a tested relay distinguish the present hardware. Replace these assumptions with updated manifests, launch opportunities and evidence on joint delays. [Lunar procurement cohorts](../wiki/society/state-funded-space-industry.md) [Choosing a comparable delivery cohort](../wiki/concepts/reference-class-evidence.md)

- **Validation & revision signals**: Track CLPS, Artemis prep, and Chang'e-7 landing outcomes, delivered mass, and relay uptime.

---

### 2029 (Recovery fork) — Consequences of missing 2027 uncrewed access

- **Inherited path**: `index` → `no-south-pole-access-2027`
- **Question**: If 2027 access is missed, is repeatable uncrewed South Pole access recovered by `2029-12-31`?
- **Deadline**: `2029-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-access-recovery-2029` | Uncrewed South Pole access recovered by 2029 (2-yr slip) | 65% | 42.3% | `low` | `pending` | `active` |
| `chronic-access-stall-2029` | Polar access threshold still missed by end of 2029 | 35% | 22.8% | `low` | `pending` | `active` |

For the 2029 recovery, count eligible landings and payload cumulatively from the start of 2026 through 2029 and verify an operating relay at the 2029 deadline.

- **Rationale & scenarios**:
  - **`delayed-access-recovery-2029` (65%)**: Two extra years give funded follow-on missions time to test fixes and complete polar deliveries. Meeting the access test still leaves future demand and utility contracts open.
  - **`chronic-access-stall-2029` (35%)**: A thin payload manifest or one delayed polar landing can keep the combined test out of reach. Lost funding is one possible cause.
- **Validation & revision signals**: Monitor lander failure reviews, contract renewals, and agency budget changes.

---

### 2028 — Crewed lunar return or polar reconnaissance rover launched

- **Inherited path**: `index` → `south-pole-access-2027`
- **Question**: Does either a crewed lunar landing succeed OR a dedicated polar resource-prospecting rover launch by `2028-12-31`?
- **Deadline**: `2028-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `crewed-or-recon-2028` | Crewed lunar return or polar recon rover launched | 70% | 24.5% | `low` | `pending` | `active` |
| `no-crewed-or-recon-2028` | Neither crewed landing nor polar recon launch achieved | 30% | 10.5% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`crewed-or-recon-2028` (70%)**: After a successful 2027 access milestone there are two routes through the 2028 gate. Artemis IV targets a crewed landing and PROMISE targets a dedicated probe launch. Shared dependence on launchers, landers and funding can delay both.
  - **`no-crewed-or-recon-2028` (30%)**: Heavy-lander development delays (HLS) combined with rover payload slips can push both past 2028.
- **Validation & revision signals**: Track HLS uncrewed flight tests, Artemis crewed readiness, and PROMISE integration milestones ([wiki/concepts/lunar-base-development](../wiki/concepts/lunar-base-development.md)).

---

### 2030 (Recovery fork) — Consequences of missing 2028 crewed/recon gate

- **Inherited path**: `index` → `south-pole-access-2027` → `no-crewed-or-recon-2028`
- **Question**: After missing 2028, is either the crewed landing or the polar recon launch achieved by `2030-12-31`?
- **Deadline**: `2030-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-crewed-or-recon-2030` | Crewed return or polar recon recovered by 2030 | 65% | 6.8% | `low` | `pending` | `active` |
| `program-stretchout-2030` | Neither crewed landing nor polar recon launch by end of 2030 | 35% | 3.7% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-crewed-or-recon-2030` (65%)**: Parallel US and Chinese lunar programs create strong political incentives to recover within two years (matching China's pre-2030 crewed goal).
  - **`program-stretchout-2030` (35%)**: Major vehicle redesigns, budget austerity, or geopolitical de-prioritization stretch timelines into the mid-2030s.
- **Validation & revision signals**: Track US/China crewed lander test flights and multi-year appropriations.

---

### 2029 — In-situ polar volatile survey and basic lunar-night survival

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028`
- **Question**: Are direct South Pole regolith/volatile measurements returned AND at least one surface asset survives a lunar night/eclipse by `2029-12-31`?
- **Deadline**: `2029-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `polar-survey-night-survival-2029` | In-situ polar volatile survey & basic night survival | 65% | 15.9% | `low` | `pending` | `active` |
| `no-polar-survey-2029` | Polar volatile survey or night-survival demo missed | 35% | 8.6% | `low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`polar-survey-night-survival-2029` (65%)**: A timely reconnaissance mission could return measurements for the particular soil and depth it sampled. A documented restart tests survival under the darkness actually experienced there. Mine-scale continuity and industrial uptime require additional observations.
  - **`no-polar-survey-2029` (35%)**: Extreme <40 K thermal environments, abrasive lunar dust, or short lander battery life can prevent night survival or volatile sampling. [Polar surface environment](../wiki/tech/lunar-landing-and-relay-missions.md)
- **Validation & revision signals**: Track PROMISE / polar rover telemetry, volatile assay papers, and post-eclipse wake-up records.

---

### 2031 (Recovery fork) — Consequences of missing 2029 survey or night survival

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `no-polar-survey-2029`
- **Question**: After missing 2029, are polar survey data and basic night survival recovered by `2031-12-31`, or do polar-operations bottlenecks persist?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-survey-2031` | Polar survey & night survival recovered by 2031 | 60% | 5.1% | `very-low` | `pending` | `active` |
| `polar-ops-bottleneck-2031` | Persistent polar-operations bottleneck through 2031 | 40% | 3.4% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-survey-2031` (60%)**: Follow-on robotic missions recover volatile measurements and night survival ~2 years late, delaying infrastructure siting decisions into the early 2030s.
  - **`polar-ops-bottleneck-2031` (40%)**: Dust fouling and cryogenic mechanical failures keep polar assets short-lived, preventing transition from single sorties to persistent infrastructure.
- **Validation & revision signals**: Track robotic heater/RHU/battery night-survival rates and dust-mitigation test results.

---

### 2030 — First initial surface utility deployed (power, comms, or mobility)

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029`
- **Question**: Is at least one dedicated multi-mission surface utility element (small kW-class power, comms hub, or shared mobility) deployed and operating at the South Pole by `2030-12-31`?
- **Deadline**: `2030-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `initial-utility-deployed-2030` | First initial surface utility deployed (power/comms/mobility) | 60% | 9.6% | `very-low` | `pending` | `active` |
| `no-initial-utility-2030` | No initial surface utility deployed by 2030 | 40% | 6.4% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`initial-utility-deployed-2030` (60%)**: Aligns with NASA's 2029–2032 initial infrastructure phase (e.g., miniCAST-derived power/comms node, vertical solar array, or pressurized rover) and early ILRS basic-station elements. Still exploration-scale (kW-class), not an industrial factory.
  - **`no-initial-utility-2030` (40%)**: Heavy cargo lander availability and integrated surface-power procurement can slip past 2030 even after successful reconnaissance.
- **Validation & revision signals**: Track integrated-power contract awards, pressurized rover delivery schedules, and heavy cargo lander flights.

---

### 2031 (Recovery fork) — Consequences of missing 2030 initial utility deployment

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029` → `no-initial-utility-2030`
- **Question**: After missing 2030, is a qualifying multi-mission surface utility operating by `2031-12-31`?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-utility-2031` | Initial surface utility recovered by 2031 | 60% | 3.8% | `very-low` | `pending` | `active` |
| `flags-and-footprints-only-2031` | Multi-mission surface utility still absent at end of 2031 | 40% | 2.5% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`delayed-utility-2031` (60%)**: One extra year for integrated hardware and delivery still falls inside NASA’s Phase Two. A late utility can be used by a single mission or serve later shared demand.
  - **`flags-and-footprints-only-2031` (40%)**: Short science visits, a single-purpose installation or repeated hardware delays can all leave the shared utility undeployed.
- **Validation & revision signals**: Distinguish crewed-landing publicity budgets from sustained surface-infrastructure line items.

---

### 2031 — Multi-year shared utility contracts locked in for 2032–2036

- **Inherited path**: `index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029` → `initial-utility-deployed-2030`
- **Question**: Are funded multi-year contracts committing ≥2 independent programs to shared South Pole utilities across 2032–2036 signed by `2031-12-31`?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `shared-service-contracts-2031` | Multi-year shared utility contracts locked in | 65% | 6.2% | `very-low` | `pending` | `active` |
| `isolated-missions-only-2031` | No qualifying multi-year shared utility commitment | 35% | 3.3% | `very-low` | `pending` | `active` |

- **Rationale & scenarios**:
  - **`shared-service-contracts-2031` (65%)**: An operating surface utility can draw commitments from two funded programs that need compatible power, communications or cargo handling. Whether those commitments become sustained operations or induce a paying industrial customer is assessed in the [medium-term tree](./lunar-industrial-mid-term.md).
  - **`isolated-missions-only-2031` (35%)**: Geopolitical rivalry or security restrictions prevent cross-program sharing, forcing agencies to duplicate isolated equipment rather than building a shared base.
- **Validation & revision signals**: Track cross-program service agreements, interoperability standards, cancellation terms, and — separately for post-2031 industrial demand — whether Earth AI/energy trends and orbital-compute economics justify off-Earth supply ([wiki/concepts/ai-driven-industrial-demand](../wiki/concepts/ai-driven-industrial-demand.md)).

### 2031 — A utility attracts funded users after polar landings recover

- **Inherited path**: `delayed-access-recovery-2029`
- **Question**: At year-end, is a dedicated South Pole utility operating, with binding multi-year contracts or appropriations for two independently funded programs to use it across 2032–2036?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-access-utility-buyers-2031` | Surface utility operating with two funded programs after delayed access | 45% | 19.0% | `very-low` | `pending` | `active` |
| `late-access-no-utility-buyers-2031` | Operating utility or two funded commitments missing | 55% | 23.2% | `very-low` | `pending` | `active` |

ESA’s November 2025 Argonaut industrial agreements identify a separately sponsored cargo system designed to deliver up to 1.5 tonnes per landing. Several suppliers building one ESA lander constitute a single customer budget. A delayed landing leaves two years to put the utility into operation and secure a second user. We assign 45% given the recovery. Revise on signed user commitments, independent appropriations and commissioning reports. [Argonaut cargo capacity and funding](../wiki/tech/lunar-landing-and-relay-missions.md) · [ESA Argonaut agreements](https://www.esa.int/media/argonaut-lunar-lander)

## From an outpost to an industrial buyer

The funded delivery, rover and component projects above support prospecting and utilities. Bluefors' agreement names a buyer for helium-3 on Earth. A costly material also requires a functioning return service and must compete with terrestrial production at the purity the buyer accepts. For local water or oxygen, receipts from an independently funded flight or habitat program would establish a different source of demand. The [medium-term tree](./lunar-industrial-mid-term.md) tests a funded pilot and later scale-up. [Helium-3 buyers and return logistics](../wiki/concepts/lunar-earth-cargo.md)

## Dependencies and unresolved validation

- **Borrowed worldbuilding premises**: Relies on `state-funded-expansion` and geopolitical competition as the primary 2027–2031 payer ([wiki/concepts/geopolitical-drivers-of-space-expansion](../wiki/concepts/geopolitical-drivers-of-space-expansion.md)); does not assume `ai-industrial-expansion`, `earth-development-limits`, or commercial polar ice reserves are already established.
- **Open checks**: Polar deposit quality, shared-service contract continuity, and post-2031 industrial demand remain tracked in [open-questions](../open-questions.md).

## Revision history

- `2026-11-28` Extended the former 42.25% recovered-access leaf through 2031. Recomputed the original nine forks and retained their conditional estimates. Candidate combined landing, mass and relay success remains a low-confidence 35% at the first gate. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` revised the 2027 combined access judgment from 60% to 35% after checking the eligible sites, Chang’e-7 delay and status of cargo awards. Downstream conditional estimates retain their 2026-11-24 values. Recalculated path products reduce the all-on-time contracts path from 10.6% to 6.2%. The old 63.7% sum pooled different recovery outcomes and cannot estimate 2036 operations. [Session](../sessions/2026-11-28-lunar-development-outlook.md)
- `2026-11-24`: Created realistic 5-year annual South Pole outpost buildup tree (`2027–2031`) grounded in 2026 NASA/CNSA schedules and state-funded exploration motives, explicitly deferring industrial factories to 2036–2051+ conditional on paying demand (such as AI/orbital compute).
