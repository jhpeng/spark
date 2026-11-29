---
title: "Commercial space services and the governments that buy them"
id: "commercial-space-services"
period: "2026-11-28/2151-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-29"
lifecycle: "active"
---

# Commercial space services and the governments that buy them

Who buys services as the ISS approaches retirement? The first tree follows crewed-station customers and the buyers of deep-space results. The second follows long-duration laboratory access and renewal by the European Space Agency (ESA) at privately controlled stations. The user raised the distinction between public and private demand. The milestones and probabilities are our judgments as of 28 November 2026. [Common baseline](./index.md) · [Commercial business models](../wiki/concepts/commercial-space-exploration.md) · [International exploration forecast](./international-space-exploration.md)

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term) · [Every 25 years to year 125](#long-term)

## Tree overview

### Station revenue and deep-space purchases

All weights are subjective. The middle estimate is 65% × 30% + 35% × 15% = 24.75%. For the final gate we use the same weights for histories with the same 2051 result. Combining them gives 24.75% × 40% + 75.25% × 15% ≈ 21%. The difference between these conditional weights is a judgment about the chances of selling services to independent customers over many years. We assume neither the survival of specific firms nor a causal requirement for private stations before private interplanetary missions. Exact values below are for checking the arithmetic.

```text
2026 baseline (index)
├── 2031 · A paying customer uses a crewed commercial station: paid-station-visit (65% | path 65%) [pending]
│   ├── 2051 · One station earns a majority from nongovernment customers: majority-private-station-visit (30% | path 19.5%) [pending]
│   │   ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-private-station-visit (40% | path 7.8%) [pending] *
│   │   └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-private-station-visit (60% | path 11.7%) [pending] *
│   └── 2051 · No station meets the private-revenue test: other-revenue-station-visit (70% | path 45.5%) [pending]
│       ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-other-station-visit (15% | path 6.825%) [pending] *
│       └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-other-station-visit (85% | path 38.675%) [pending] *
└── 2031 · No qualifying crewed station visit yet: no-paid-station-visit (35% | path 35%) [pending]
    ├── 2051 · One station earns a majority from nongovernment customers: majority-private-station-delay (15% | path 5.25%) [pending]
    │   ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-private-station-delay (40% | path 2.1%) [pending] *
    │   └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-private-station-delay (60% | path 3.15%) [pending] *
    └── 2051 · No station meets the private-revenue test: other-revenue-station-delay (85% | path 29.75%) [pending]
        ├── 2151 · Nongovernment buyers fund two deep-space exploration deliveries: repeat-deep-space-other-station-delay (15% | path 4.4625%) [pending] *
        └── 2151 · Fewer than two qualifying deep-space deliveries: no-repeat-deep-space-other-station-delay (85% | path 25.2875%) [pending] *
```

### ESA use of commercial station laboratories

Both trees start from the common baseline and are scored separately. A station earning most of its revenue from governments could still sustain European research. Across both ESA histories, the chance of repeat access in the final five years is 45% × 65% + 55% × 30% = **45.75%**.

```text
2026 baseline (index)
├── 2036 · ESA completes a laboratory block of at least 30 days: esa-lab-block (45% | path 45%) [pending]
│   ├── 2051 · ESA uses and renews laboratory time in two different years: esa-repeat-after-block (65% | path 29.25%) [pending] *
│   └── 2051 · ESA falls short of the repeat-access threshold: no-esa-repeat-after-block (35% | path 15.75%) [pending] *
└── 2036 · ESA has yet to complete a qualifying laboratory block: no-esa-lab-block (55% | path 55%) [pending]
    ├── 2051 · ESA uses and renews laboratory time after delay: esa-repeat-after-delay (30% | path 16.5%) [pending] *
    └── 2051 · ESA falls short of the repeat-access threshold after delay: no-esa-repeat-after-delay (70% | path 38.5%) [pending] *
```

## What would count as a commercial transition?

| Horizon | Observable result | Estimate across all paths |
|---|---|---:|
| 2031 | A privately controlled free-flying station delivers a paid service during a crew visit. A government customer qualifies. | **65%** |
| 2051 | One such station earns over half its annual service revenue from nongovernment end users in each of 2049, 2050 and 2051. | **About 25%** |
| 2151 | Two exploration missions beyond the Earth–Moon system each recover over half their direct mission costs from independent nongovernment customers purchasing the result in the final decade. | **About 21%** |

The 2031 event measures whether operators can deliver. The 2051 test asks who pays, and leaves room for a working, mostly state-funded station. The 2151 test asks whether customers pay enough to commission repeat exploration beyond the Moon. Continuity of international research, operating profit and the share of *all* space exploration funded privately each require their own evidence.

## Observations and causal assumptions

- **What the ISS transition changes.** US law provides for use through at least September 2030. The Senate committee text of S. 933 proposes September 2032. NASA is soliciting commercial stations and GAO identified a risk of an access gap. France and Vast have arranged astronaut flights to the ISS and to the proposed Haven-1. In 2025, Axiom already flew Indian, Polish and Hungarian astronauts to the ISS. A privately organised flight can preserve international access while its governments remain customers. [ISS access agreements and flight records](../wiki/society/state-funded-space-industry.md) · [US law](https://uscode.house.gov/us/usc/119-142/t42/s18351/) · [Senate bill](https://www.govinfo.gov/content/pkg/BILLS-119s933rs/xhtml/BILLS-119s933rs.html) · [GAO review](https://www.gao.gov/products/gao-26-107805) · [CNES arrangements](https://cnes.fr/en/news/french-astronauts-thomas-pesquet-arnaud-prost-fly-space-missions-2027) · [Completed Ax-4](https://www.nasa.gov/humans-in-space/fourth-nasa-enabled-private-flight-to-space-station-completes-safely/)
- **Commercial launch demand already has buyers.** A connectivity provider can buy enough launches to sustain a vehicle production line. Amazon Leo added six Ariane 6 launches. Some capacity, teams and launch infrastructure can be shared with science. A busy constellation can also occupy near-term launch slots. Governments buying lunar deliveries and firms selling broadband have different customers and time horizons. [Launch bookings and returning public buyers](../wiki/concepts/commercial-space-exploration.md) · [Amazon purchase](https://www.aboutamazon.com/news/amazon-leo/amazon-leo-arianespace-new-launches) · [NASA lunar delivery awards](https://www.nasa.gov/news-release/nasa-awards-more-moon-base-science-previews-new-opportunities/)
- **AI has two routes into exploration.** On Earth, AI-assisted, human-reviewed route planning has already supported drives by NASA’s Perseverance on Mars. In orbit, Google reports that a prototype TPU returned an answer in October 2026. Sales of Earth-based AI services or financing a satellite demonstration give us no price per useful orbital job. A new market for in-orbit compute could help pay for uncrewed power, launches and communications even if demand for astronaut time stayed flat. [AI-assisted drives and human review](../wiki/concepts/ai-driven-industrial-demand.md) · [JPL rover operations](https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/) · [Google prototype](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/) · [Power and heat estimates](../wiki/tech/orbital-data-centers.md)
- **Some buyers can bypass a crewed station.** Varda’s uncrewed W-1 processed a pharmaceutical crystallisation experiment in microgravity and returned the material to Earth. A pharmaceutical company purchasing such a service might pay a capsule operator. That could increase demand for launch and sample return while shrinking the addressable market for a crewed station. [Uncrewed alternatives for research customers](../wiki/concepts/commercial-space-exploration.md) · [W-1 mission](https://www.varda.com/mission/w-1) · [Returned sample study](https://doi.org/10.1038/s41526-026-00594-0)
- **Government leverage and the risk of losing facilities.** Under Article VI of the Outer Space Treaty, private space activities require state authorisation and continuing supervision. Public buyers can negotiate crew safety, partner access and publication of data, or allow providers to set terms. Two station brands using the same crew vehicle can both lose access during a grounding. Follow the number of independently available rides, annual research days, sample returns and eligibility of foreign researchers alongside sales. [State supervision and foreign access](../wiki/society/state-funded-space-industry.md) · [Treaty, Article VI](https://treaties.un.org/doc/Publication/UNTS/Volume%20610/volume-610-I-8843-English.pdf) · [GAO transition review](https://www.gao.gov/products/gao-26-107805)

## Who would buy a long research stay?

Canada's four named ISS research awards total C$4.75 million and have agreement periods through February or March 2031. A funded study can stay active during after-flight analysis even when it cannot enrol a new crew. ESA's separate award for an experiment on Haven-1 shows that a buyer can reserve a specific experiment earlier than a long crew rotation. To evaluate continuity, check whether one of the funded studies can use a particular successor flight, including crew time and sample return. [Canadian funding and study schedules](../wiki/society/space-station-occupancy.md) · [ESA experiment purchase](../wiki/concepts/commercial-space-exploration.md)

We expect a short research visit to be easier to buy than an eight-month stay by the same astronaut. A Haven-1 visit as designed would supply 4 × 14 = 56 crew-days and 14 consecutive days per participant. NASA's CIPHER study compares individual measurements across missions that can exceed eight months. If the US transition brings only visiting crews at first, experiments with recoverable samples could keep flying while the long-duration human study loses enrolment opportunities. Starlab's four-person continuous-occupancy design offers a different path if an agency buys a long rotation. To detect a gap for a particular research team, compare its last eligible ISS rotation with the first successor rotation it can actually use, including medical measurements and sample return. The 2031 paid visit and the 2036 ESA facility block can both be delivered while that team is still waiting. [Flight evidence by experiment](../wiki/tech/microgravity-research-platforms.md) · [Crew durations, sponsors and station designs](../wiki/society/space-station-occupancy.md)

NASA's 2019 demand study described four people aboard for at least 30 days, or at least 120 crew-days, for an exploration analog. Its 2026 solicitation calls for a standard service capable of supporting four people for six months, including at least two US government crew. The initial award buys development. A provider that later wins the development and certification task order would receive a conditional minimum of four service missions, including at least two standard missions. NASA can reduce that commitment if certification runs late. The date and duration of each stay depend on the mission order. At the cutoff, NASA was targeting initial awards for spring 2027. [NASA demand study and sample return](../wiki/concepts/commercial-space-exploration.md) · [Mission durations and minimum purchase](../wiki/society/space-station-occupancy.md#how-nasa-would-buy-missions-on-a-successor-station)

If NASA buys a six-month rotation and shares some crew time and sample return capacity, a Canadian team could seek permission to invite a volunteer already assigned to fly. The Canadian Space Agency could fund the measurements and analysis. In its MARROW study on the ISS, the first and last in-flight measurements were about 152 days apart on average. A six-month stay by the same person could cover that interval. CIPHER's longest group would need a longer stay. In this scenario, researchers from two countries obtain data from a single NASA booking. Canada would become a second station customer if it separately purchased station services or provided an agreed service in exchange. [MARROW flight evidence](../wiki/tech/microgravity-research-platforms.md) · [Canadian research funding and crew access](../wiki/society/space-station-occupancy.md)

At the 2036 review, record when the first volunteer completes the protocol and when the team has enough such records. If a successor enrolled one to three eligible volunteers per year, the range CSA used for ISS planning in 2024, recruiting six would take roughly **two to six years** (6 ÷ 3 to 6 ÷ 1). The last volunteer would still need to finish the required observations. Look for a study report giving the number who completed paired measurements and any required sample return. A continuously occupied station could still have a long research gap if the team can book equipment but can only ask the crew to operate it. [Recruitment guidance and limits on crew participation](../wiki/society/space-station-occupancy.md) · [Open question on research access](../open-questions.md)

In June 2026 GAO reported that one NASA official expected the budget might support just one station. Interviewed businesses expected even a one- to two-year access gap to cost them revenue or capability. A single free-flying station visit can satisfy the 2031 gate, so we retain 65%. The 2051 gate needs private buyers spending their own funds across three successive years. After an early visit, a specialist passenger station has almost two decades to build such a clientele, giving 30%. A delayed transition exposes suppliers to attrition and greater reliance on public orders, giving 15%. In 2036 check whether agencies buy repeat research time. In 2046 check whether passengers and labs renew from private budgets. These records distinguish continued public research, a shift toward tourism and closure. [GAO on budgets, customers and gaps, pp. 8–10](https://www.gao.gov/assets/gao-26-107805.pdf)

China and Pakistan demonstrated another route in November 2026 when a Pakistani payload specialist flew to Tiangong under a bilateral agreement. An agency may obtain a seat from a partner government or keep a commercial station operating by buying laboratory time. Trace the obligation in either case. There is also a century of uncertainty after the 2051 revenue test. If that customer mix loses all predictive value, assigning 20% to the final deep-space test on every history yields 20% overall. This is close to the central 21%, yet halves the 40% conditional estimate on private-majority histories. The similar total offers little evidence for the assumed century-long association. [Bilateral access and research customers](../wiki/concepts/commercial-space-exploration.md)

### Who pays for the next long rotations?

In the `state-funded-expansion` branch, suppose a team needs six participants and one eligible volunteer completes the in-flight measurements on each qualifying long rotation. If all four missions in NASA's proposed minimum purchase are long enough and usable, the team still needs **two more rotations**. If the first two are one-month visits and only the last two qualify, it needs **four more**. The number of months the station can support a crew sets the exposure window. Orders, access to volunteers and completion records determine how many people the team can actually measure. [Available mission types and procurement conditions](../wiki/society/space-station-occupancy.md#how-nasa-would-buy-missions-on-a-successor-station) · [Measurements across a long rotation](../wiki/tech/microgravity-research-platforms.md)

The solicitation offers NASA-furnished transportation within specified limits for the first four missions. For later rotations, NASA could buy a package covering the stay and flights or agree to provide transport separately. Another agency could buy a long stay and its transportation from the station operator. An agency funding only experiments would still rely on another buyer scheduling long rotations and on an agreement granting its team access. For the 2036 review, look for the first order beyond the minimum purchase, who booked compatible crew transport and sample return, and which study the mission agreement gives access to participants. [Transport and crew access terms](../wiki/society/space-station-occupancy.md#how-nasa-would-buy-missions-on-a-successor-station) · [Open question on research access](../open-questions.md)

### What happens to a study when a return vehicle fails?

On the ISS, NASA reserved two seats on Crew-9 for the Starliner test crew to fly home. Crew-9 delivered two of its four planned new arrivals, and the station stayed occupied. NASA allows commercial successors to plan for rescue using the next scheduled launch. If that four-seat vehicle must carry home everyone it brings and two people already aboard, it can bring at most 4 − 2 = 2 newcomers. If both are needed to operate the station, a study counting on another arriving volunteer could lose that opportunity. In a six-person study with one eligible volunteer per six-month rotation and equal follow-up times, losing one volunteer would delay completion by **about six months** if the study can make up the loss only on the seventh rotation. [Crew manifests, rescue requirements and reporting](../wiki/society/space-station-occupancy.md)

Under `state-funded-expansion`, the agency buying rotations could pay to accelerate another launch or share the cost of reserving one in advance. NASA paid a total of US$17 million extra to accelerate two ISS flights when Boeing's certification ran late. Reserving capacity could preserve both the return and the incoming study schedule if a certified, compatible vehicle is available within the time the station can support the existing crew. At the 2036 review, look for the payer, rebooking priority and lead time in the mission order. Compare the original and flown manifests with the study's counts of volunteers who complete the protocol. [Accelerated flights and transport requirements](../wiki/society/space-station-occupancy.md) · [Open question on research access](../open-questions.md)

## Resolution rules

1. **Crewed commercial station by 2031.** After the cutoff and by 31 December 2031, an independently flying, privately controlled low-Earth-orbit habitat receives a crew that enters it and an unrelated, paying customer receives a contracted habitation or research service during that visit. A state buying a service qualifies. A detachable ISS module can qualify once free-flying. An empty launch, a visit to the ISS, hours inside a transport capsule alone or a sales agreement alone cannot settle this gate. This event can occur while the ISS is still in use.
2. **Private station demand by 2051.** The same privately controlled crew-capable LEO station earns more than 50% of realised station-service sales from independent, nongovernment end buyers in **each** of the last three calendar years. Qualifying sales include berths and lab time. Trace public grants and sovereign seats resold through an intermediary back to the public buyer. Exclude owner contributions, equity, loans and undelivered bookings from sales. A positive result speaks to customer mix and can coexist with subsidised capital expenditure and operating losses.
3. **Private deep-space demand by 2151.** During 2142–2151 inclusive, two distinct civil missions each deliver new observations, survey results or physical samples acquired at a primary natural target beyond the Earth–Moon system. An independent private end buyer or buyers must pay for the result, with realised payments covering more than half of each mission’s direct costs from hardware and launch through delivery. Count the identifiable value of contributed agency hardware, launch or operations in costs. The same repeat customer may qualify. Exclude donations, equity, public contracts passed through a prime contractor and a company’s internal transfer. The deliveries and customer acceptance must fall inside the window.
4. Resolve using flight logs, acceptance records and contracts or accounts sufficient to attribute the ultimate payer. Inadequate financial disclosure leaves a gate `unresolved`. Operators worldwide can qualify. A commercial flight on a government-owned ISS and a national station with no private operator are outside the station gates.

**ESA laboratory access.** After the cutoff, ESA funds or exchanges contractually specified goods or services for a named payload to use a laboratory facility for at least 30 consecutive days on a privately controlled, free-flying, crew-capable LEO station. Require payload operations records and ESA acceptance, with the entire service block inside the scoring window. A payload may run automatically. Record crew hours separately. Exclude national seat purchases by individual member states, unused reservations, letters of intent and work on the ISS. For 2036, count one completed block. For 2051, require blocks ending in two different calendar years during 2047–2051, with a second discretionary order or exercised option placed after ESA accepts the preceding block. The station or provider can change. Missing evidence about the payer, service dates or decision to renew leaves the fork `unresolved`. [Terms ESA discussed and alternatives available](../wiki/concepts/commercial-space-exploration.md)

## Near term

### 2031 — First paid crew visit

- **Inherited path**: `index`
- **Question**: Will a crewed commercial station deliver a paid service away from the ISS?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `paid-station-visit` | A paying customer uses a crewed commercial station | 65% | 65% | `low` | `pending` | `active` |
| `no-paid-station-visit` | No qualifying crewed station visit yet | 35% | 35% | `low` | `pending` | `active` |

- **`paid-station-visit`**: Vast and France have announced a named flight. More than one operator is developing hardware, and the five-year test requires only one paid visit. [Crewed visits and hardware milestones](../wiki/society/space-station-occupancy.md)
- **`no-paid-station-visit`**: A station must fly, commission life support, receive a crew and deliver the contracted service. Losing one launch opportunity could delay the whole sequence.
- **Validation & revision signals**: Check crew dates, independent operations, customer identity and fulfilment of a paid service. Record access gaps separately using crew-days and research availability.

## Medium term

### 2036 — Does ESA complete a month of research at a commercial station?

- **Inherited path**: `index`
- **Question**: Has ESA accepted at least one 30-day commercial station laboratory block?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `esa-lab-block` | ESA completes a laboratory block of at least 30 days | 45% | 45% | `low` | `pending` | `active` |
| `no-esa-lab-block` | ESA has yet to complete a qualifying block | 55% | 55% | `low` | `pending` | `active` |

ESA has negotiated specific durations and facility types. A decade gives a second provider time to step in, but member states must fund the work and could choose a European-led outpost. That puts passage slightly below even odds. Check an exercised order for the facility, consideration and performance dates. [ESA negotiations and outpost studies](../wiki/concepts/commercial-space-exploration.md)

### 2051 — Station customers after a paid visit

- **Inherited path**: `paid-station-visit`
- **Question**: Does a commercial station draw most service revenue from nongovernment end users in each of 2049–2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `majority-private-station-visit` | One station earns a majority from nongovernment customers | 30% | 19.5% | `low` | `pending` | `active` |
| `other-revenue-station-visit` | No station meets the private-revenue test | 70% | 45.5% | `low` | `pending` | `active` |

- **`majority-private-station-visit`**: Early flight experience can lower integration costs for the next buyer. More companies could buy lab time or seats with their own money.
- **`other-revenue-station-visit`**: National astronaut missions can fill a station even when private end users buy few experiments. Operator ownership alone says little about the sales mix.
- **Validation & revision signals**: Track repeat orders, grant-funded intermediaries, station-level accounts, and the source of seat and laboratory payments.

### 2051 — Station customers after a delayed start

- **Inherited path**: `no-paid-station-visit`
- **Question**: Does a commercial station draw most service revenue from nongovernment end users in each of 2049–2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `majority-private-station-delay` | One station earns a majority from nongovernment customers | 15% | 5.25% | `low` | `pending` | `active` |
| `other-revenue-station-delay` | No station meets the private-revenue test | 85% | 29.75% | `low` | `pending` | `active` |

- **`majority-private-station-delay`**: Later entrants still have twenty years to serve private researchers, manufacturers or passengers.
- **`other-revenue-station-delay`**: A slow start also raises the cost of keeping teams together. Public anchor contracts could remain essential, or no commercial station may operate.
- **Validation & revision signals**: Track repeat orders, grant-funded intermediaries, station-level accounts, and the source of seat and laboratory payments.

### 2051 — Does ESA renew after early laboratory access?

- **Inherited path**: `esa-lab-block`
- **Question**: Does ESA use blocks in two different years of 2047–2051 with a fresh order after acceptance?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `esa-repeat-after-block` | ESA uses and renews laboratory blocks in different years | 65% | 29.25% | `very-low` | `pending` | `active` |
| `no-esa-repeat-after-block` | ESA falls short of the repeat-access threshold | 35% | 15.75% | `very-low` | `pending` | `active` |

Early deliveries could retain a payload integration team and give budget reviewers a science result to justify another order, supporting 65%. Member states could still move their research to a European-owned facility. Compare the budget authority dates for both orders against the completion dates.

### 2051 — Can ESA recover after missing early laboratory access?

- **Inherited path**: `no-esa-lab-block`
- **Question**: After a delayed start, does ESA use blocks in two different years of 2047–2051 with a fresh order after acceptance?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `esa-repeat-after-delay` | ESA uses and renews laboratory blocks after delay | 30% | 16.5% | `very-low` | `pending` | `active` |
| `no-esa-repeat-after-delay` | ESA falls short of the repeat-access threshold after delay | 70% | 38.5% | `very-low` | `pending` | `active` |

If a first station fails, another operator has fifteen years to win ESA on price or equipment. If researchers move to another platform, restoring the budget and leaving time for a further purchase is harder. Check replacement tenders and commitments to alternative facilities in 2041.

## Long term

### 2151 — Deep-space sales after a station visit and private-majority sales

- **Inherited path**: `majority-private-station-visit`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-private-station-visit` | Nongovernment buyers fund two deep-space exploration deliveries | 40% | 7.8% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-private-station-visit` | Fewer than two qualifying deep-space deliveries | 60% | 11.7% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-private-station-visit`**: If private buyers learn to buy space services repeatedly, contracts for observations or prospecting at distant targets become more plausible. Buyers must still value the deliveries enough to pay for the missions.
- **`no-repeat-deep-space-private-station-visit`**: Orbital passengers and lab users may have little use for data from another planet. Distant science can remain mostly publicly financed.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

### 2151 — Deep-space sales after a station visit and weaker private sales

- **Inherited path**: `other-revenue-station-visit`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-other-station-visit` | Nongovernment buyers fund two deep-space exploration deliveries | 15% | 6.825% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-other-station-visit` | Fewer than two qualifying deep-space deliveries | 85% | 38.675% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-other-station-visit`**: An asteroid-data or materials market could develop independently of crewed stations, particularly if an uncrewed vehicle can make repeat visits cheaply.
- **`no-repeat-deep-space-other-station-visit`**: Without paying users, governments or donors can still explore, and firms can still build the spacecraft. Service interruption also remains possible.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

### 2151 — Deep-space sales after a station delay and private-majority sales

- **Inherited path**: `majority-private-station-delay`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-private-station-delay` | Nongovernment buyers fund two deep-space exploration deliveries | 40% | 2.1% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-private-station-delay` | Fewer than two qualifying deep-space deliveries | 60% | 3.15% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-private-station-delay`**: If private buyers learn to buy space services repeatedly, contracts for observations or prospecting at distant targets become more plausible. Buyers must still value the deliveries enough to pay for the missions.
- **`no-repeat-deep-space-private-station-delay`**: Orbital passengers and lab users may have little use for data from another planet. Distant science can remain mostly publicly financed.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

### 2151 — Deep-space sales after a station delay and weaker private sales

- **Inherited path**: `other-revenue-station-delay`
- **Question**: During 2142–2151, will private end users pay most of the direct cost on two completed deep-space exploration missions?
- **Deadline**: `2151-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `repeat-deep-space-other-station-delay` | Nongovernment buyers fund two deep-space exploration deliveries | 15% | 4.4625% | `very-low` | `pending` | `active` |
| `no-repeat-deep-space-other-station-delay` | Fewer than two qualifying deep-space deliveries | 85% | 25.2875% | `very-low` | `pending` | `active` |

- **`repeat-deep-space-other-station-delay`**: An asteroid-data or materials market could develop independently of crewed stations, particularly if an uncrewed vehicle can make repeat visits cheaply.
- **`no-repeat-deep-space-other-station-delay`**: Without paying users, governments or donors can still explore, and firms can still build the spacecraft. Service interruption also remains possible.
- **Validation & revision signals**: Look for accepted target data or samples, funded follow-on orders, buyer independence, agency contributions and mission cost statements.

## Checks and dependencies

Revisit the near estimate at the station procurement awards, hardware integration tests, first crew visit and public disclosure of its buyer. Revisit the medium estimate when customers renew or when a sponsor withdraws. A private market for satellite internet, a scientific success on a company-built lander and an orbital AI prototype each satisfy different tests. None settles a station or deep-space sales gate on its own. [Public buyers](../wiki/society/state-funded-space-industry.md) · [Demand for computing](../wiki/concepts/ai-driven-industrial-demand.md) · [Open questions](../open-questions.md)

## Revision history

- **2026-11-29** Added signed Canadian experiment awards and ESA's Haven-1 experiment purchase as checks on who pays for research and when a study can use a successor rotation. [Open questions research](../sessions/2026-11-29-open-questions-research.md)

- **2026-11-28** Added the proposed four-mission minimum and the follow-on orders and transport needed to sustain long-duration studies. [Who pays for long station rotations](../sessions/2026-11-28-station-rotation-purchases.md)

- **2026-11-28** Extended the 2036 research continuity check with evidence that a return-vehicle substitution can displace incoming crew and with a way to test how the study recovers. [Return seats and study continuity](../sessions/2026-11-28-station-rescue-and-research.md)

- **2026-11-28** Added a way to test research access on a rotation funded by another agency, using NASA's six-month service specification and Canadian records of recruitment and research funding. [Research on station crews](../sessions/2026-11-28-research-on-station-crews.md)

- **2026-11-28** Added a check for interruptions to long-duration human studies alongside the existing tests of a paid visit and ESA's use of a laboratory for at least 30 days. [Research access session](../sessions/2026-11-28-microgravity-research-after-the-iss.md)

- **2026-11-28** Reassessed every fork. Kept the 2031 estimate at 65%. Requiring three successive years of private-majority sales at one station gives 30%/15% after early/delayed visits, down from 40%/20%. The marginal falls from 33% to 24.75%. Keeping the weakly supported 2151 conditionals at 40%/15% changes that marginal from 23.25% to about 21%. The link between customers a century apart has no calibrated analogue. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- **2026-11-28** Initial forecast of station service, end-payer mix and repeated deep-space deliveries. [Session record](../sessions/2026-11-28-commercial-space-services.md)
- **2026-11-28** Rechecked the payment criteria and weights on all seven existing forks. Added a separately scored ESA laboratory tree for delivery in 2036 and renewal through 2051. [Cross-check](../sessions/2026-11-28-space-exploration-stress-test.md)
