---
title: "Commercial space services and the governments that buy them"
id: "commercial-space-services"
period: "2026-11-28/2151-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# Commercial space services and the governments that buy them

This tree asks what customers actually buy as governments begin procuring destinations as well as transport. It separates a station operator, the end payer and the buyer of a deep-space result. The user asked whether ISS retirement, companies and demand for AI could change international exploration. We chose three tests and assigned subjective probabilities as of 28 November 2026. [Common baseline](./index.md) · [Commercial business models](../wiki/concepts/commercial-space-exploration.md) · [International exploration forecast](./international-space-exploration.md)

## What would count as a commercial transition?

| Horizon | Observable result | Estimate across all paths |
|---|---|---:|
| 2031 | A privately controlled free-flying station delivers a paid service during a crew visit. A government customer qualifies. | **65%** |
| 2051 | One such station earns over half its annual service revenue from nongovernment end users in each of 2049, 2050 and 2051. | **33%** |
| 2151 | Two exploration missions beyond the Earth–Moon system each recover over half their direct mission costs from independent nongovernment customers purchasing the result in the final decade. | **About 23%** |

The 2031 event measures whether operators can deliver. The 2051 test asks who pays, and leaves room for a working, mostly state-funded station. The 2151 test asks whether customers pay enough to commission repeat exploration beyond the Moon. Continuity of international research, operating profit and the share of *all* space exploration funded privately each require their own evidence.

## Observations and causal assumptions

- **What the ISS transition changes.** US law provides for use through at least September 2030. The Senate committee text of S. 933 proposes September 2032. NASA is soliciting commercial stations and GAO identified a risk of an access gap. France and Vast have arranged astronaut flights to the ISS and to the proposed Haven-1. In 2025, Axiom already flew Indian, Polish and Hungarian astronauts to the ISS. A privately organised flight can preserve international access while its governments remain customers. [US law](https://uscode.house.gov/us/usc/119-142/t42/s18351/) · [Senate bill](https://www.govinfo.gov/content/pkg/BILLS-119s933rs/xhtml/BILLS-119s933rs.html) · [GAO review](https://www.gao.gov/products/gao-26-107805) · [CNES arrangements](https://cnes.fr/en/news/french-astronauts-thomas-pesquet-arnaud-prost-fly-space-missions-2027) · [Completed Ax-4](https://www.nasa.gov/humans-in-space/fourth-nasa-enabled-private-flight-to-space-station-completes-safely/)
- **Commercial launch demand already has buyers.** A connectivity provider can buy enough launches to sustain a vehicle production line. Amazon Leo added six Ariane 6 launches. Some capacity, teams and launch infrastructure can be shared with science. A busy constellation can also occupy near-term launch slots. Governments buying lunar deliveries and firms selling broadband have different customers and time horizons. [Amazon purchase](https://www.aboutamazon.com/news/amazon-leo/amazon-leo-arianespace-new-launches) · [NASA lunar delivery awards](https://www.nasa.gov/news-release/nasa-awards-more-moon-base-science-previews-new-opportunities/)
- **AI has two routes into exploration.** On Earth, AI-assisted, human-reviewed route planning has already supported drives by NASA’s Perseverance on Mars. In orbit, Google reports that a prototype TPU returned an answer in October 2026. Sales of Earth-based AI services or financing a satellite demonstration give us no price per useful orbital job. A new market for in-orbit compute could help pay for uncrewed power, launches and communications even if demand for astronaut time stayed flat. [JPL rover operations](https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/) · [Google prototype](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/) · [Power and heat estimates](../wiki/tech/orbital-data-centers.md)
- **Some buyers can bypass a crewed station.** Varda’s uncrewed W-1 processed a pharmaceutical crystallisation experiment in microgravity and returned the material to Earth. A pharmaceutical company purchasing such a service might pay a capsule operator. That could increase demand for launch and sample return while shrinking the addressable market for a crewed station. [W-1 mission](https://www.varda.com/mission/w-1) · [Returned sample study](https://doi.org/10.1038/s41526-026-00594-0)
- **Government leverage and the risk of losing facilities.** Under Article VI of the Outer Space Treaty, private space activities require state authorisation and continuing supervision. Public buyers can negotiate crew safety, partner access and publication of data, or allow providers to set terms. Two station brands using the same crew vehicle can both lose access during a grounding. Follow the number of independently available rides, annual research days, sample returns and eligibility of foreign researchers alongside sales. [Treaty, Article VI](https://treaties.un.org/doc/Publication/UNTS/Volume%20610/volume-610-I-8843-English.pdf) · [GAO transition review](https://www.gao.gov/products/gao-26-107805)

## Resolution rules

1. **Crewed commercial station by 2031.** After the cutoff and by 31 December 2031, an independently flying, privately controlled low-Earth-orbit habitat receives a crew that enters it and an unrelated, paying customer receives a contracted habitation or research service during that visit. A state buying a service qualifies. A detachable ISS module can qualify once free-flying. An empty launch, a visit to the ISS, hours inside a transport capsule alone or a sales agreement alone cannot settle this gate. This event can occur while the ISS is still in use.
2. **Private station demand by 2051.** The same privately controlled crew-capable LEO station earns more than 50% of realised station-service sales from independent, nongovernment end buyers in **each** of the last three calendar years. Qualifying sales include berths and lab time. Trace public grants and sovereign seats resold through an intermediary back to the public buyer. Exclude owner contributions, equity, loans and undelivered bookings from sales. A positive result speaks to customer mix and can coexist with subsidised capital expenditure and operating losses.
3. **Private deep-space demand by 2151.** During 2142–2151 inclusive, two distinct civil missions each deliver new observations, survey results or physical samples acquired at a primary natural target beyond the Earth–Moon system. An independent private end buyer or buyers must pay for the result, with realised payments covering more than half of each mission’s direct costs from hardware and launch through delivery. Count the identifiable value of contributed agency hardware, launch or operations in costs. The same repeat customer may qualify. Exclude donations, equity, public contracts passed through a prime contractor and a company’s internal transfer. The deliveries and customer acceptance must fall inside the window.
4. Resolve using flight logs, acceptance records and contracts or accounts sufficient to attribute the ultimate payer. Inadequate financial disclosure leaves a gate `unresolved`. Operators worldwide can qualify. A commercial flight on a government-owned ISS and a national station with no private operator are outside the station gates.

## Tree overview

All weights are subjective. The middle estimate is 65% × 40% + 35% × 20% = 33%. For the final gate we use the same weights for histories with the same 2051 result. Combining them gives 33% × 40% + 67% × 15% = 23.25%. The difference between these conditional weights is a judgment about the chances of selling services to independent customers over many years. We assume neither the survival of specific firms nor a causal requirement for private stations before private interplanetary missions. Exact values below are for checking the arithmetic.

```text
2026 baseline (index)
├── 2031 · A paying customer uses a crewed commercial station: paid-station-visit (65% | path 65%) [pending]
│   ├── 2051 · One station earns a majority from nongovernment customers: majority-private-station-visit (40% | path 26%) [pending]
│   │   ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-private-station-visit (40% | path 10.4%) [pending] *
│   │   └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-private-station-visit (60% | path 15.6%) [pending] *
│   └── 2051 · No station meets the private-revenue test: other-revenue-station-visit (60% | path 39%) [pending]
│       ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-other-station-visit (15% | path 5.85%) [pending] *
│       └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-other-station-visit (85% | path 33.15%) [pending] *
└── 2031 · No qualifying crewed station visit yet: no-paid-station-visit (35% | path 35%) [pending]
    ├── 2051 · One station earns a majority from nongovernment customers: majority-private-station-delay (20% | path 7%) [pending]
    │   ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-private-station-delay (40% | path 2.8%) [pending] *
    │   └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-private-station-delay (60% | path 4.2%) [pending] *
    └── 2051 · No station meets the private-revenue test: other-revenue-station-delay (80% | path 28%) [pending]
        ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-other-station-delay (15% | path 4.2%) [pending] *
        └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-other-station-delay (85% | path 23.8%) [pending] *
```

## Forks

### 2031 — First paid crew visit

- **Inherited path**: `index`
- **Question**: Will a crewed commercial station deliver a paid service away from the ISS?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `paid-station-visit` | A paying customer uses a crewed commercial station | 65% | 65% | `low` | `pending` | `active` |
| `no-paid-station-visit` | No qualifying crewed station visit yet | 35% | 35% | `low` | `pending` | `active` |

- **`paid-station-visit`**: Vast and France have announced a named flight. More than one operator is developing hardware, and the five-year test requires only one paid visit.
- **`no-paid-station-visit`**: A station must fly, commission life support, receive a crew and deliver the contracted service. Losing one launch opportunity could delay the whole sequence.
- **Validation & revision signals**: Check crew dates, independent operations, customer identity and fulfilment of a paid service. Record access gaps separately using crew-days and research availability.

### 2051 — Station customers after a paid visit

- **Inherited path**: `paid-station-visit`
- **Question**: Does a commercial station draw most service revenue from nongovernment end users in each of 2049–2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `majority-private-station-visit` | One station earns a majority from nongovernment customers | 40% | 26% | `low` | `pending` | `active` |
| `other-revenue-station-visit` | No station meets the private-revenue test | 60% | 39% | `low` | `pending` | `active` |

- **`majority-private-station-visit`**: Early flight experience can lower integration costs for the next buyer. More companies could buy lab time or seats with their own money.
- **`other-revenue-station-visit`**: National astronaut missions can fill a station even when private end users buy few experiments. Operator ownership alone says little about the sales mix.
- **Validation & revision signals**: Track repeat orders, grant-funded intermediaries, station-level accounts, and the source of seat and laboratory payments.

### 2051 — Station customers after a delayed start

- **Inherited path**: `no-paid-station-visit`
- **Question**: Does a commercial station draw most service revenue from nongovernment end users in each of 2049–2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `majority-private-station-delay` | One station earns a majority from nongovernment customers | 20% | 7% | `low` | `pending` | `active` |
| `other-revenue-station-delay` | No station meets the private-revenue test | 80% | 28% | `low` | `pending` | `active` |

- **`majority-private-station-delay`**: Later entrants still have twenty years to serve private researchers, manufacturers or passengers.
- **`other-revenue-station-delay`**: A slow start also raises the cost of keeping teams together. Public anchor contracts could remain essential, or no commercial station may operate.
- **Validation & revision signals**: Track repeat orders, grant-funded intermediaries, station-level accounts, and the source of seat and laboratory payments.

### 2151 — Deep-space sales after a station visit and private-majority sales

- **Inherited path**: `majority-private-station-visit`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-private-station-visit` | Nongovernment buyers fund two deep-space exploration deliveries | 40% | 10.4% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-private-station-visit` | Fewer than two qualifying deep-space deliveries | 60% | 15.6% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-private-station-visit`**: If private buyers learn to buy space services repeatedly, contracts for observations or prospecting at distant targets become more plausible. Buyers must still value the deliveries enough to pay for the missions.
- **`no-repeat-deep-space-private-station-visit`**: Orbital passengers and lab users may have little use for data from another planet. Distant science can remain mostly publicly financed.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

### 2151 — Deep-space sales after a station visit and weaker private sales

- **Inherited path**: `other-revenue-station-visit`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-other-station-visit` | Nongovernment buyers fund two deep-space exploration deliveries | 15% | 5.85% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-other-station-visit` | Fewer than two qualifying deep-space deliveries | 85% | 33.15% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-other-station-visit`**: An asteroid-data or materials market could develop independently of crewed stations, particularly if an uncrewed vehicle can make repeat visits cheaply.
- **`no-repeat-deep-space-other-station-visit`**: Without paying users, governments or donors can still explore, and firms can still build the spacecraft. Service interruption also remains possible.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

### 2151 — Deep-space sales after a station delay and private-majority sales

- **Inherited path**: `majority-private-station-delay`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-private-station-delay` | Nongovernment buyers fund two deep-space exploration deliveries | 40% | 2.8% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-private-station-delay` | Fewer than two qualifying deep-space deliveries | 60% | 4.2% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-private-station-delay`**: If private buyers learn to buy space services repeatedly, contracts for observations or prospecting at distant targets become more plausible. Buyers must still value the deliveries enough to pay for the missions.
- **`no-repeat-deep-space-private-station-delay`**: Orbital passengers and lab users may have little use for data from another planet. Distant science can remain mostly publicly financed.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

### 2151 — Deep-space sales after a station delay and weaker private sales

- **Inherited path**: `other-revenue-station-delay`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-other-station-delay` | Nongovernment buyers fund two deep-space exploration deliveries | 15% | 4.2% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-other-station-delay` | Fewer than two qualifying deep-space deliveries | 85% | 23.8% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-other-station-delay`**: An asteroid-data or materials market could develop independently of crewed stations, particularly if an uncrewed vehicle can make repeat visits cheaply.
- **`no-repeat-deep-space-other-station-delay`**: Without paying users, governments or donors can still explore, and firms can still build the spacecraft. Service interruption also remains possible.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

## Checks and dependencies

Revisit the near estimate at the station procurement awards, hardware integration tests, first crew visit and public disclosure of its buyer. Revisit the medium estimate when customers renew or when a sponsor withdraws. A private market for satellite internet, a scientific success on a company-built lander and an orbital AI prototype each satisfy different tests. None settles a station or deep-space sales gate on its own. [Public buyers](../wiki/society/state-funded-space-industry.md) · [Demand for computing](../wiki/concepts/ai-driven-industrial-demand.md) · [Open questions](../open-questions.md)

## Revision history

- **2026-11-28** Initial forecast of station service, end-payer mix and repeated deep-space deliveries. [Session record](../sessions/2026-11-28-commercial-space-services.md)
