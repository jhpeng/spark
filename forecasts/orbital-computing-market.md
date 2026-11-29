---
title: "Who buys orbital computing?"
id: "orbital-computing-market"
period: "2027-01-01/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-29"
lifecycle: "active"
---

# Who buys orbital computing?

A fire agency can pay to receive a hotspot alert sooner when the satellite processes its own image. A cloud customer uploading a job from Earth has a different reason to choose an orbital computer. We estimate an **80%** chance of a repeat purchase of a product processed near its sensor by 2031, **52%** for three months of paid processing of Earth-originating jobs by 2041, and **about 13%** for one provider to average a megawatt on such jobs in each of 2050 and 2051. These are our judgments in response to the user's 25-year question. [Common baseline](./index.md) · [Orbital data centers](../wiki/tech/orbital-data-centers.md)

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term)

## Tree overview

Across histories, the 2041 probability is 80% × 55% + 20% × 40% = **52%**. For 2051 the sum is 52% × 20% + 48% × 5% = **12.8%**. We treat observation renewals as an early source of operating experience. By 2041 we use private computing sales as the predictor for the last stage. Decimals below preserve the weighting arithmetic.

If ground computing gets cheaper and launch stays expensive, use 70% for a renewed observation, then 45%/30% for small private cloud sales with/without that renewal. The chance of small sales is still 40.5%. At 15%/3% for the final megawatt gate with/without those sales, its marginal falls to about 7.9%. One customer can pay for three months while the provider cannot afford to launch and replace enough hardware for sustained load. The central 12.8% already discounts that jump in scale. Paid utilisation and the first hardware replacement bill would discriminate between these cases. [Power and launch cost assumptions](../wiki/tech/orbital-data-centers.md)

```text
2026 baseline (index)
├── 2031 · An observation buyer renews: observation-renewal (80% | path 80%) [pending]
│   ├── 2041 · Private buyer pays for three months of Earth-origin jobs: private-jobs-after-renewal (55% | path 44%) [pending]
│   │   ├── 2051 · Paid Earth-origin jobs average 1 MW in both years: megawatt-after-both-sales (20% | path 8.8%) [pending] *
│   │   └── 2051 · Paid Earth-origin jobs fall below the two-year threshold: below-megawatt-after-both-sales (80% | path 35.2%) [pending] *
│   └── 2041 · No qualifying three-month buyer: no-private-jobs-after-renewal (45% | path 36%) [pending]
│       ├── 2051 · Paid Earth-origin jobs average 1 MW in both years: megawatt-after-observation-only (5% | path 1.8%) [pending] *
│       └── 2051 · Paid Earth-origin jobs fall below the two-year threshold: below-megawatt-after-observation-only (95% | path 34.2%) [pending] *
└── 2031 · No qualifying observation renewal: no-observation-renewal (20% | path 20%) [pending]
    ├── 2041 · Private buyer pays for three months of Earth-origin jobs: private-jobs-without-renewal (40% | path 8%) [pending]
    │   ├── 2051 · Paid Earth-origin jobs average 1 MW in both years: megawatt-after-private-only (20% | path 1.6%) [pending] *
    │   └── 2051 · Paid Earth-origin jobs fall below the two-year threshold: below-megawatt-after-private-only (80% | path 6.4%) [pending] *
    └── 2041 · No qualifying three-month buyer: no-private-jobs-without-renewal (60% | path 12%) [pending]
        ├── 2051 · Paid Earth-origin jobs average 1 MW in both years: megawatt-after-delays (5% | path 0.6%) [pending] *
        └── 2051 · Paid Earth-origin jobs fall below the two-year threshold: below-megawatt-after-delays (95% | path 11.4%) [pending] *
```

## Observable milestones

| Deadline | What counts anywhere in Earth orbit |
|---|---|
| End of 2031 | After accepting a paid civil Earth-observation product whose onboard analysis changed the delivered content (for example a hotspot alert or a radar image formed in orbit), the same independent end buyer places or exercises a follow-on order for that product and receives and pays for another delivery under it. The follow-on order and delivery must fall in 2027–2031. A government agency can buy. Routine telemetry, packet compression alone and instalments under the original commitment do not qualify. |
| End of 2041 | In three consecutive calendar months during 2027–2041, one independent private end buyer pays for and receives a result each month from orbital computing on a job whose principal input data originated on Earth. A ground prompt or synthetic batch job qualifies. Relaying traffic, storing a file, operating a satellite or sending an orbital image through a ground station and back does not. Use the same job and buyer definitions for 2051. |
| End of 2051 | One provider, aggregating its spacecraft, averages at least **1 MW** of IT electrical load attributable to the qualifying paid jobs in **each of 2050 and 2051**. Divide the metered energy attributable to delivered paid jobs by all hours of the year. More than one independent private end buyer may contribute. Exclude idle power, spacecraft services, nameplate power, affiliate transfers and orders paid out of government grants. Capital subsidies are possible. |

For both private-buyer tests, trace the payment to a nongovernment end user outside the provider's corporate group spending its own funds. Resolve from customer acceptance, flight and billing records, and for the last test metering or equivalent audited evidence. Insufficient evidence leaves the fork `unresolved`. The last test measures sustained scale and customer use. Sales at a subsidized price can qualify even if the operator loses money.

## What has flown, and what customers bought

- New South Wales Forestry extended a wildfire service in 2023. In a separate April 4 case, OroraTech reported that FOREST-09 detected the fire 15 minutes before Aqua did. This records the difference between detections. To score a future renewal, require the onboard processing record for the product a buyer accepted and renewed. A comparison with optical downlink and ground processing at equivalent quality can test the savings. [Fire-monitoring order and reported detection](../wiki/tech/onboard-earth-observation-processing.md)

- Japan's August 2024 assessment reports that forming and compressing radar images aboard two QPS satellites reduced downlink data volume to about one-thousandth in that demonstration. This measures a communications saving for a specific product. Its value depends on link congestion and the buyer's need for the raw data. [Measured radar downlink savings](../wiki/tech/onboard-earth-observation-processing.md) · [JAXA FY2023 evaluation, printed p. 105](https://www.jaxa.jp/about/finance/pdf/2023dokuhouhyoukakekka.pdf#page=106)
- A purchaser for rapid wildfire monitoring can already be identified. Greece used EU recovery funds for its national programme. ESA reported first imagery from its four-satellite fire system in July 2026. Separately, supplier OroraTech documents a closed beta that uses onboard processing on eight of its own satellites to deliver fire detections. The Greek procurement identifies a public budget. The beta describes a processing method. Neither record discloses a renewal price for individual alerts. [Fire monitoring procurement and beta service](../wiki/tech/onboard-earth-observation-processing.md) · [ESA mission report](https://www.esa.int/Applications/Observing_the_Earth/Hellenic_Fire_System_achieves_first_light) · [OroraTech product documentation](https://help.ororatech.com/nrt-data-beta-info)
- Google reported a model response from its prototype in October 2026. Crusoe's October 2025 agreement with Starcloud set a target to offer capacity to cloud users. The FCC conditionally approved parts of SpaceX's Starmind application on 25 November 2026. These records document a completed computation, a route to customers and a regulatory decision, respectively. Buyer acceptance and the cost of each useful paid job require separate evidence. [Prototype, customer agreements and licence](../wiki/tech/orbital-data-centers.md) · [Google flight result](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/) · [Crusoe agreement](https://www.crusoe.ai/resources/newsroom/crusoe-to-become-first-cloud-operator-in-space-through-partnership-with-starcloud) · [FCC order](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf)

- On 19 November 2026 Google announced a dedicated Blue Origin launch targeted for the first quarter of 2029, with several satellites each designed for roughly one rack of computing capacity. After launch, compare deployed capacity with job logs and customer receipts. A company could run substantial self-funded tests before an external buyer purchases any work. [Google launch announcement](https://blog.google/innovation-and-ai/models-and-research/google-research/blue-origin-project-suncatcher-partnership/)
- On 25 November 2026 Adaspace disclosed a Qwen3-32B flight test, a continuous training run within one orbit and a cooling system for a 10 kW-class payload. Its prospectus names SenseTime as a customer for developing two compute satellites. For the sales milestones, look for the subsequent delivery and billing of compute jobs. [Adaspace tests and equipment orders](../wiki/tech/orbital-data-centers.md)

## Validation

One megawatt of IT operating all year uses **8.76 GWh** in either scoring year. With 1,361 W/m² of incident light, hypothetical 30% efficient arrays facing the Sun continuously need 1,000,000 / (1,361 × 0.30) ≈ **2,450 m²** before losses. If 1 MW becomes heat, a 350 K radiator of emissivity 0.9 facing cold space requires 1,000,000 / (0.9 × 5.6704 × 10⁻⁸ × 350⁴) ≈ **1,310 m² of emitting surface**. At 300 K it needs about **2,420 m²**. Sharing the load across many satellites divides the area among them. Eclipses, heat from Earth, auxiliary loads, failure reserves and replacement equipment add requirements. [NASA solar irradiance](https://data.giss.nasa.gov/modelforce/solar.irradiance/) · [NIST radiation constant](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf) · [Thermal assumptions](../wiki/tech/orbital-data-centers.md) · [Radiator temperature and emitting area](../wiki/tech/spacecraft-heat-rejection.md)

Google's 2025 study modeled a launch price of $200/kg. In one five-year spacecraft example this gave about $810 per kW of launched capacity per year, within the study's $570–3,000 per kW-year terrestrial electricity range. The two sides measure launch expenditure and terrestrial electricity respectively. To price a completed job, also count hardware, links, spacecraft operations, financing, failed jobs and fleet replacement, then divide by paid output. [Google system study, section 4.4 and table 1](https://services.google.com/fh/files/misc/suncatcher_paper.pdf)

If half of installed electrical capacity on average serves qualifying paid jobs, the 1 MW test requires at least 2 MW installed. In the same study example, raising the launch price from $200 to $3,600 per kg raises annual launch expenditure from $810 to $14,700 per installed kW. At the assumed 50% paid utilisation, launch alone costs about $1,620 or $29,400 per average paid kW-year, before hardware, ground links and operations. The 50% figure is illustrative. Pricing a job still requires the number of useful outputs at the same service level on Earth and in orbit. [Cost per paid kW-year](../wiki/tech/orbital-data-centers.md) · [Google study, table 1](https://services.google.com/fh/files/misc/suncatcher_paper.pdf)

The 2051 test sums qualifying work across a fleet. At an illustrative 10 kW per satellite and 50% paid utilisation, 200 satellites could meet it by each completing independent jobs. This path needs enough demand from batch customers who can stage inputs and wait for delivery. A customer who needs one training job spread across many satellites also needs sustained inter-satellite throughput and recovery across the full job. Delays at a required exchange or a restart reduce the output that can be sold from the same installed capacity. [Fleet size, link and recovery checks](../wiki/tech/orbital-data-centers.md#independent-jobs-and-training-across-satellites)

The 2031 gate needs one repeat observation buyer, and onboard analysis can already save scarce downlink capacity. The 2041 gate needs one private customer and specifies no minimum job size. We retain both estimates. Scaling to 8.76 GWh of delivered work in each of two years is a much larger step. We lower the conditional estimate to 20% with a qualifying cloud buyer by 2041 and 5% without one. After an observation renewal, an operator could instead build a lasting public fire and disaster monitoring service while terrestrial data centres retain the ground-origin work.

The existing 2026 timeline and shared physical laws permit all branches. Cheaper freight, restrictions on ground power and state underwriting are optional conditions. None requires lunar materials or a crewed station. [Physical laws](../canon/laws.md) · [Timeline](../canon/timeline.md) · [Industrial demand](../wiki/concepts/ai-driven-industrial-demand.md)

## Near term

### 2031 — Follow-on orders for processed observations

- **Inherited path**: `index`
- **Question**: Will an independent buyer renew its purchase of an observation product processed in orbit?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `observation-renewal` | An observation buyer renews | 80% | 80% | `medium` | `pending` | `active` |
| `no-observation-renewal` | No qualifying observation renewal | 20% | 20% | `medium` | `pending` | `active` |

The public fire programme and the flown radar processor make a repeat order plausible within five years. False alerts, raw-data requirements or agencies bringing analysis in-house could instead keep follow-on money on the ground. Check the next order against the product actually accepted.

## Medium term

### 2041 — Ground customers after an observation renewal

- **Inherited path**: `observation-renewal`
- **Question**: Will a private buyer purchase three months of orbital processing for Earth-origin work?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `private-jobs-after-renewal` | Private buyer pays for three months of Earth-origin jobs | 55% | 44% | `low` | `pending` | `active` |
| `no-private-jobs-after-renewal` | No qualifying three-month buyer | 45% | 36% | `low` | `pending` | `active` |

A renewal could finance shared communications and operations staff. Earth-origin jobs get no saving from processing next to the sensor, so the odds are only slightly above even. When terrestrial capacity is constrained, a buyer with compact inputs and a batch job that fits on one satellite could try the service. Check where inputs originate and who pays after trial credits run out. [Independent batch jobs](../wiki/tech/orbital-data-centers.md#independent-jobs-and-training-across-satellites)

### 2041 — Ground customers without an observation renewal

- **Inherited path**: `no-observation-renewal`
- **Question**: Will a private buyer purchase three months of orbital processing for Earth-origin work?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `private-jobs-without-renewal` | Private buyer pays for three months of Earth-origin jobs | 40% | 8% | `low` | `pending` | `active` |
| `no-private-jobs-without-renewal` | No qualifying three-month buyer | 60% | 12% | `low` | `pending` | `active` |

A cloud operator can run a separate trial even if no observation buyer renews. Missing an early customer removes one source of operating experience and funding. A developer can still finance a demonstration that attracts no paying end buyer. Check three months of completed work and payment.

### 2051 — Scale after both types of sales

- **Inherited path**: `private-jobs-after-renewal`
- **Question**: Will one provider average 1 MW on qualifying paid jobs in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `megawatt-after-both-sales` | Paid Earth-origin jobs average 1 MW in both years | 20% | 8.8% | `very-low` | `pending` | `active` |
| `below-megawatt-after-both-sales` | Paid Earth-origin jobs fall below the two-year threshold | 80% | 35.2% | `very-low` | `pending` | `active` |

With both markets already paying, repeat workloads could support standardised replacement flights. One early cloud customer can also leave once local capacity catches up. Look for replacement orders financed against renewed private usage.

### 2051 — Scale after an observation renewal without three months of cloud sales

- **Inherited path**: `no-private-jobs-after-renewal`
- **Question**: Will one provider average 1 MW on qualifying paid jobs in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `megawatt-after-observation-only` | Paid Earth-origin jobs average 1 MW in both years | 5% | 1.8% | `very-low` | `pending` | `active` |
| `below-megawatt-after-observation-only` | Paid Earth-origin jobs fall below the two-year threshold | 95% | 34.2% | `very-low` | `pending` | `active` |

A large customer's late commitment could fund an integrated constellation. Success would require selling repeated jobs and deploying enough capacity within the remaining decade. Otherwise a healthy satellite-imagery business can coexist with little ground-origin computing. Watch for private take-up as new capacity is launched.

### 2051 — Scale after cloud sales without an observation renewal

- **Inherited path**: `private-jobs-without-renewal`
- **Question**: Will one provider average 1 MW on qualifying paid jobs in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `megawatt-after-private-only` | Paid Earth-origin jobs average 1 MW in both years | 20% | 1.6% | `very-low` | `pending` | `active` |
| `below-megawatt-after-private-only` | Paid Earth-origin jobs fall below the two-year threshold | 80% | 6.4% | `very-low` | `pending` | `active` |

A private buyer established by 2041 gives the same 20% estimate as on the other cloud-sales path. The ability to win and retain such jobs matters more at this point than early imagery sales. Test whether paid utilisation survives the first hardware replacement cycle.

### 2051 — Scale after both early purchases are delayed

- **Inherited path**: `no-private-jobs-without-renewal`
- **Question**: Will one provider average 1 MW on qualifying paid jobs in each of 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `megawatt-after-delays` | Paid Earth-origin jobs average 1 MW in both years | 5% | 0.6% | `very-low` | `pending` | `active` |
| `below-megawatt-after-delays` | Paid Earth-origin jobs fall below the two-year threshold | 95% | 11.4% | `very-low` | `pending` | `active` |

A cheaper launch service and a buyer with unmet ground demand could still arrive together. The provider has to commission the fleet and retain work through both scoring years. The 5% estimate gives a late entrant the same chance as on the other path lacking a cloud buyer. Watch procurement and metered jobs after the first flight.

## What would change the estimates?

At the 2036 checkpoint, look for buyers accepting invoices after a trial ends, compare time to a usable alert against a ground pipeline, and record missed events. At the 2046 checkpoint, seek paid job logs, service availability, launched kg/kW and the date and cost of replacing the first chips. For jobs that span satellites, look for an accepted run with link and restart logs and compare the full time and cost to reach the same quality on Earth. If a buyer can get the same result sooner or more cheaply on Earth, the market may stay small even as governments keep specialist sensors flying. [Open questions](../open-questions.md) · [Commercial service buyers](./commercial-space-services.md)

## Revision history

- **2026-11-29** Added a documented customer renewal and separate flight observation. The 2031 test still needs a renewal within the deadline and a record tying the purchased result to onboard processing. [Open questions research](../sessions/2026-11-29-open-questions-research.md)

- **2026-11-28** Added Adaspace's flight evidence and equipment orders and identified conditions for selling independent jobs and jobs that require several spacecraft. The milestone definitions and estimates carry forward because the records verify tests and hardware procurement. Sustained paid processing still needs buyer records. [Session](../sessions/2026-11-28-orbital-compute-workloads.md)

- **2026-11-28** Reassessed all forks. Retained 80% for 2031 and 55%/40% for 2041. Added the dedicated launch plan and tested launch cost per unit of paid utilisation. Reduced the 2051 conditionals with/without early cloud sales from 35%/10% to 20%/5%, lowering the marginal from 23% to 12.8%. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- **2026-11-28** Introduced the three milestones and retained late entry after either earlier milestone is missed. [Session record](../sessions/2026-11-28-space-events-to-2051.md)
- **2026-11-28** Reweighted all seven forks under terrestrial price competition and expensive launch. The 2051 megawatt result under those assumptions is 7.9%. [Cross-check](../sessions/2026-11-28-space-exploration-stress-test.md)
