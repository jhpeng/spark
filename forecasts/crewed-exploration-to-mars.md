---
title: "Crewed lunar return, Mars cargo and the first human landing on Mars"
id: "crewed-exploration-to-mars"
period: "2026-11-28/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-30"
lifecycle: "active"
---

# Crewed lunar return, Mars cargo and the first human landing on Mars

We put the chance of a living person reaching the surface of Mars by the end of 2051 at **about 23%**, and the chance of a new crewed lunar landing by 2031 at **75%**. The 25-year horizon comes from the discussion. The probabilities are agent judgments at the [2026 baseline](./index.md), with no assumed lunar mine, Mars settlement or future sponsor. The [polar outpost forecast](./lunar-expansion.md#south-pole-outposts) also counts a reconnaissance rover launch at its 2028 fork. Here an astronaut must actually reach the surface.

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term)

## Tree overview

Each line gives the conditional probability and the cumulative probability from the baseline.

```text
2026 baseline (index)
├── 2031 · People return to the lunar surface: crew-back-on-moon (75% | path 75%) [pending]
│   ├── 2041 · One uncrewed Mars landing delivers at least ten tonnes of useful payload: heavy-cargo-after-moon (40% | path 30%) [pending]
│   │   ├── 2051 · First human on Mars by 2046: early-mars-moon-cargo (20% | path 6%) [pending]
│   │   │   ├── 2051 · A first-landing crew member returns alive to Earth: early-mars-crew-returned-2051 (75% | path 4.5%) [pending] *
│   │   │   └── 2051 · No first-landing crew member back on Earth alive by 2051: early-mars-crew-away-2051 (25% | path 1.5%) [pending] *
│   │   ├── 2051 · First human on Mars in 2047–2051: later-mars-moon-cargo (30% | path 9%) [pending]
│   │   │   ├── 2051 · A member of the first landing crew returns alive to Earth: later-mars-moon-cargo-returned (40% | path 3.6%) [pending] *
│   │   │   └── 2051 · No member of the first landing crew back alive on Earth by the deadline: later-mars-moon-cargo-away (60% | path 5.4%) [pending] *
│   │   └── 2051 · No human on Mars by 2051: no-mars-moon-cargo (50% | path 15%) [pending] *
│   └── 2041 · No single uncrewed landing delivers ten tonnes of useful Mars payload: cargo-late-after-moon (60% | path 45%) [pending]
│       ├── 2051 · First human on Mars by 2046: early-mars-moon-light (2% | path 0.9%) [pending]
│       │   ├── 2051 · A member of the first landing crew returns alive to Earth: early-mars-moon-light-returned (60% | path 0.54%) [pending] *
│       │   └── 2051 · No member of the first landing crew back alive on Earth by the deadline: early-mars-moon-light-away (40% | path 0.36%) [pending] *
│       ├── 2051 · First human on Mars in 2047–2051: later-mars-moon-light (8% | path 3.6%) [pending]
│       │   ├── 2051 · A member of the first landing crew returns alive to Earth: later-mars-moon-light-returned (30% | path 1.08%) [pending] *
│       │   └── 2051 · No member of the first landing crew back alive on Earth by the deadline: later-mars-moon-light-away (70% | path 2.52%) [pending] *
│       └── 2051 · No human on Mars by 2051: no-mars-moon-light (90% | path 40.5%) [pending] *
└── 2031 · No new crewed lunar landing by 2031: lunar-return-late (25% | path 25%) [pending]
    ├── 2041 · One uncrewed Mars landing delivers at least ten tonnes of useful payload: heavy-cargo-after-delay (20% | path 5%) [pending]
    │   ├── 2051 · First human on Mars by 2046: early-mars-late-cargo (10% | path 0.5%) [pending]
    │   │   ├── 2051 · A member of the first landing crew returns alive to Earth: early-mars-late-cargo-returned (75% | path 0.375%) [pending] *
    │   │   └── 2051 · No member of the first landing crew back alive on Earth by the deadline: early-mars-late-cargo-away (25% | path 0.125%) [pending] *
    │   ├── 2051 · First human on Mars in 2047–2051: later-mars-late-cargo (30% | path 1.5%) [pending]
    │   │   ├── 2051 · A member of the first landing crew returns alive to Earth: later-mars-late-cargo-returned (40% | path 0.6%) [pending] *
    │   │   └── 2051 · No member of the first landing crew back alive on Earth by the deadline: later-mars-late-cargo-away (60% | path 0.9%) [pending] *
    │   └── 2051 · No human on Mars by 2051: no-mars-late-cargo (60% | path 3%) [pending] *
    └── 2041 · No single uncrewed landing delivers ten tonnes of useful Mars payload: cargo-late-after-delay (80% | path 20%) [pending]
        ├── 2051 · First human on Mars by 2046: early-mars-late-light (1% | path 0.2%) [pending]
        │   ├── 2051 · A member of the first landing crew returns alive to Earth: early-mars-late-light-returned (60% | path 0.12%) [pending] *
        │   └── 2051 · No member of the first landing crew back alive on Earth by the deadline: early-mars-late-light-away (40% | path 0.08%) [pending] *
        ├── 2051 · First human on Mars in 2047–2051: later-mars-late-light (4% | path 0.8%) [pending]
        │   ├── 2051 · A member of the first landing crew returns alive to Earth: later-mars-late-light-returned (30% | path 0.24%) [pending] *
        │   └── 2051 · No member of the first landing crew back alive on Earth by the deadline: later-mars-late-light-away (70% | path 0.56%) [pending] *
        └── 2051 · No human on Mars by 2051: no-mars-late-light (95% | path 19%) [pending] *
```

Several smaller cargo flights can supply an expedition while missing the single-flight threshold. A qualifying ten-tonne landing by another programme may demonstrate delivery capability without placing supplies at the crew’s site. Use the manifest, landing site and access agreements to distinguish those histories. The 2051 return test also depends on the actual touchdown date. A first landing late in 2051 can count as a landing even when the crew has no time to reach Earth that year.

## Observable milestones

| Deadline | What counts |
|---|---|
| 2031-12-31 | At least one living person arrives in a vehicle that touches down on Earth's Moon after 2026-11-28. Any site, flag or sponsor qualifies. Orbit, flybys and uncrewed landings are separate events. |
| 2041-12-31 | At least one uncrewed vehicle makes a controlled touchdown on Mars after the baseline with **≥10 metric tonnes of useful payload on that flight**. Count delivered equipment or supplies that a manifest identifies for surface use. Exclude entry and descent hardware, landing structures, ballast and residual descent propellant. Require the mission's landing report and a verifiable payload mass. |
| 2046-12-31 and 2051-12-31 | Use the date when the first living person reaches the Martian surface in a landed vehicle. Record the first touchdown through 2046, in 2047–2051, or none through 2051. The crew can stay aboard. Ascent, Earth return and duration of stay have their own implications. This is the same landing definition used in the [2151 human-presence forecast](./international-space-exploration.md). |

A country, partnership or private operator can qualify at each fork, even if another actor achieved the preceding event. Inadequate evidence leaves the fork `unresolved`. A successful launch with unknown cargo mass cannot decide the cargo fork alone.

### Assessing Earth return

All Earth-return forks use the same test. Match the identity of at least one living member of the first Mars landing crew to a documented live Earth landing by 31 December 2051. Missing records leave the pair unresolved. After touchdown by 2046 there are at least five more years. We assign a 75% chance of timely return with prior ten-tonne cargo and 60% if cargo missed its 2041 deadline, which leaves weaker evidence for pre-positioning ascent and return supplies. A 2047–2051 touchdown can leave much less time. A NASA low-energy reference profile takes about 480–800 days after landing. We assign 40% with timely cargo and 30% with delayed cargo in this later window. These judgments need revisiting when the actual landing date, propellant inventory, intended stay and return trajectory are known. At fixed Mars cargo history and landing window we give earlier lunar experience no additional weight for this step. [Mars transfer times and ascent requirements](../wiki/tech/mars-expedition-logistics.md)

## Evidence and physical checks

- **Two lunar programmes have moved beyond announcements.** Artemis II’s crew returned from a lunar flyby on 10 April 2026. On 4 November NASA still aimed for Earth-orbit docking trials in 2027 and a surface landing in 2028. China’s crewed programme targets a landing before 2030. Its 24 November briefing described forthcoming Long March 10A/Mengzhou launch-site integration and work toward Lanyue’s first flight. In March, NASA’s inspector general reported almost $7 billion obligated to landers and schedule or integration difficulties at both US providers. These give the US effort real resources and two lander options, with common exposure to Orion and NASA funding. [Crewed lunar flight and test records](../wiki/tech/lunar-landing-and-relay-missions.md) · [NASA flight report](https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/) · [NASA flight plan](https://www.nasa.gov/missions/artemis/nasa-shares-plans-to-accelerate-artemis-return-to-moon/) · [CMSA target](https://www.cmse.gov.cn/xwzx/202605/t20260523_57542.html) · [CMSA progress report](https://www.cmse.gov.cn/xwzx/202611/t20261124_57876.html) · [NASA inspector general](https://oig.nasa.gov/news/artemis-lander-program-faces-schedule-delays-and-unmitigated-crew-safety-risks/)
- **Mars has a public customer for communications.** On 1 September 2026 NASA awarded Blue Origin a fixed-price contract for a Mars telecommunications orbiter, with a maximum potential value of about $700 million and service expected by 2030. Scientific missions can justify the relay on their own. Reserved service, spare capacity when missions overlap and a customer for cargo need separate evidence. [Mars relay procurement](../wiki/tech/mars-expedition-logistics.md) · [NASA contract announcement](https://www.nasa.gov/news-release/nasa-selects-blue-origin-as-mars-telecommunications-network-provider/)
- **Payload mass changes the number of deliveries.** NASA’s December 2024 architecture document contrasted about one tonne landed in a single robotic mission with at least 75 tonnes of total landed payload in its modest human reference case. A NASA study evaluated vehicles carrying 20 tonnes each. If each flight carries at most ten useful tonnes, the reference case needs at least eight successful deliveries. At 20 tonnes it needs at least four. These are mass-only lower bounds. A single indivisible habitat or ascent stage could set a larger minimum for one flight. [Landed mass and flight counts](../wiki/tech/mars-expedition-logistics.md) · [NASA architecture, §3.4.5.2.1](https://www.nasa.gov/wp-content/uploads/2024/12/esdmd-001-add-rev-b.pdf) · [NASA landing study](https://ntrs.nasa.gov/citations/20200002905)
- **Flight records answer part of the resupply question.** In 2023 the ISS demonstrated 98% water recovery with its brine processor. The engineering team reported six brine-filter replacements in February 2023–February 2024 and an experimental purge-pump/separator that degraded after about 500 operating hours. This gives planners actual maintenance items to provision. The reliability of a Mars crew's supply of spares through a missed launch window remains open. [ISS water-system maintenance](../wiki/tech/spaceflight-life-support.md) · [NASA recovery demonstration](https://www.nasa.gov/missions/station/nasa-achieves-water-recovery-milestone-on-international-space-station/) · [ISS engineering report](https://ntrs.nasa.gov/citations/20240005472)
- **What burden would one missed supply opportunity add?** NASA’s 2025 architecture update assumes at least four people on the Martian surface. If four people stay an extra launch interval of roughly 26 months (790 days), NASA’s nominal in-cabin oxygen uptake gives 4 × 790 × 0.895 kg ≈ **2.8 tonnes** of gross metabolic oxygen consumption. Required makeup stock depends on oxygen regeneration, downtime, leaks and suit losses. Repairs also require spares. This gives a scale against which a proposed reserve can be tested. [Crew oxygen budget](../wiki/tech/spaceflight-life-support.md) · [Mars supply intervals](../wiki/tech/mars-expedition-logistics.md) · [NASA crew assumption](https://www.nasa.gov/wp-content/uploads/2025/12/2025-architecture-update-for-publication.pdf) · [Life support baseline, Table 3-31](https://ntrs.nasa.gov/api/citations/20210024855/downloads/BVAD_2.15.22-final.pdf) · [Mars flight opportunities](https://www.nasa.gov/wp-content/uploads/2024/12/acr24-mars-ascent-propellant-considerations.pdf)

- **Oxygen recovery sensitivity.** A 47% effective recovery rate, using NASA's ISS Sabatier estimate as a comparison, would cut the four-person, 790-day metabolic makeup contribution to 1.50 tonnes of oxygen equivalent before other losses. At 75% effective recovery the same contribution is 0.71 tonnes. If the equipment fails for the entire interval it is 2.83 tonnes. Verify the system's working gas supply and carbon dioxide removal during downtime alongside recirculation, stored consumables and parts. [Oxygen recovery and reserves](../wiki/tech/spaceflight-life-support.md)

## Estimates across all histories

By 2041 the chance of a qualifying uncrewed cargo landing is **35%** (75% × 40% + 25% × 20%). The four resulting histories carry 30%, 45%, 5% and 20% of the probability. We give them respectively 50%, 10%, 40% and 5% chances of landing a human by 2051. The sum of those weighted estimates is **22.5%**. It comprises **7.6%** for a first landing by 2046 and **14.9%** for a first landing in 2047–2051. The remaining **77.5%** allows for anything from robotic exploration alone to a crew already in Mars orbit. Exact products make the arithmetic reproducible. Confidence in the timing of the first crew is very low. [Combining conditional probabilities](../wiki/concepts/conditional-and-joint-probability.md)

A sensitivity check shifts only the conditional chance of ten-tonne cargo in *both* lunar histories by ten percentage points. The 2051 crewed-landing estimate then ranges from **18.625% to 26.375%**. This tests one assumption. Future decisions about risk and funding could produce a wider range.

Across the eight histories with a human landing, the chance that at least one member of the first crew returns alive to Earth by 2051 is **about 11.1% from the baseline**. Early touchdowns contribute 5.535 percentage points and later touchdowns 5.52. Conditional on any human touchdown, the estimate is 11.055 ÷ 22.5 ≈ **49%**. Moving all four late-touchdown return estimates up or down 20 percentage points changes the baseline result to roughly **8–14%** with other assumptions fixed. A crew member still on Mars or in transit can be healthy. [Return timing and propellant](../wiki/tech/mars-expedition-logistics.md)

## Near term

### 2031 — People return to the Moon

- **Inherited path**: `index`
- **Question**: Will anyone return to the lunar surface by 2031?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `crew-back-on-moon` | People return to the lunar surface | 75% | 75% | `low` | `pending` | `active` |
| `lunar-return-late` | No new crewed lunar landing by 2031 | 25% | 25% | `low` | `pending` | `active` |

Two programmes have flight hardware and several years beyond their stated targets to complete the sequence. We assign 25% to a miss because an uncrewed rehearsal, a crew launch system or a new procurement can delay all attempts within one programme. Watch for integrated uncrewed lunar descent and ascent and a funded crew flight.

## Medium term

### 2041 — Mars cargo after a crewed lunar return

- **Inherited path**: `crew-back-on-moon`
- **Question**: Will an uncrewed Mars landing deliver at least ten tonnes of useful payload in one flight by 2041?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `heavy-cargo-after-moon` | One uncrewed Mars landing delivers at least ten tonnes of useful payload | 40% | 30% | `low` | `pending` | `active` |
| `cargo-late-after-moon` | No single uncrewed landing delivers ten tonnes of useful Mars payload | 60% | 45% | `low` | `pending` | `active` |

A lunar return leaves flight teams, budgets and heavy transport in place. A sponsor could pay to deliver a Mars surface power plant or habitat. A second series of lunar sorties competes for many of the same engineers and appropriations, and the Moon gives no flight test of atmospheric entry at Mars. We therefore still favour missing the cargo deadline, 60% to 40%. A contracted lander with a disclosed payload and a Mars launch slot would raise the latter estimate.

### 2041 — Mars cargo after a lunar delay

- **Inherited path**: `lunar-return-late`
- **Question**: Will an uncrewed Mars landing deliver at least ten tonnes of useful payload in one flight by 2041?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `heavy-cargo-after-delay` | One uncrewed Mars landing delivers at least ten tonnes of useful payload | 20% | 5% | `low` | `pending` | `active` |
| `cargo-late-after-delay` | No single uncrewed landing delivers ten tonnes of useful Mars payload | 80% | 20% | `low` | `pending` | `active` |

A systemic launch or budget problem would make both destinations harder to reach. The remaining 20% allows a lunar-specific lander problem or a private or state sponsor that directly finances a Mars cargo demonstration. A later lunar landing is possible on either cargo branch. Check who bears losses if a demonstrator fails and whether a replacement flight is financed.

### 2051 — Mars crew after lunar return and heavy cargo

- **Inherited path**: `heavy-cargo-after-moon`
- **Question**: In which window, if any, will the first human land on Mars through 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-moon-cargo` | First human on Mars by 2046 | 20% | 6% | `very-low` | `pending` | `active` |
| `later-mars-moon-cargo` | First human on Mars in 2047–2051 | 30% | 9% | `very-low` | `pending` | `active` |
| `no-mars-moon-cargo` | No human on Mars by 2051 | 50% | 15% | `very-low` | `pending` | `active` |

An early cargo delivery can pre-position supplies and buy time to repeat the flight. We split the crew prospects evenly between a landing and a miss. Within the landing half we favour 2047–2051 over the earlier dates because the expedition must also sustain the crew in transit, and a sponsor may require a tested way home. Advance the estimate if the surface inventory, ascent tests and crew transport receive funding together.

### 2051 — Mars crew after lunar return and a cargo delay

- **Inherited path**: `cargo-late-after-moon`
- **Question**: In which window, if any, will the first human land on Mars through 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-moon-light` | First human on Mars by 2046 | 2% | 0.9% | `very-low` | `pending` | `active` |
| `later-mars-moon-light` | First human on Mars in 2047–2051 | 8% | 3.6% | `very-low` | `pending` | `active` |
| `no-mars-moon-light` | No human on Mars by 2051 | 90% | 40.5% | `very-low` | `pending` | `active` |

Governments may repeatedly buy lunar flights while declining to underwrite a Mars crew. A late heavy landing or several smaller deliveries could still support an expedition. We assign 10% to human touchdown, mostly in the final five years, when a late demonstrator has more time for a follow-up. Watch for accepted surface supplies and committed transport on the next opportunity.

### 2051 — Mars crew after a lunar delay and heavy cargo

- **Inherited path**: `heavy-cargo-after-delay`
- **Question**: In which window, if any, will the first human land on Mars through 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-late-cargo` | First human on Mars by 2046 | 10% | 0.5% | `very-low` | `pending` | `active` |
| `later-mars-late-cargo` | First human on Mars in 2047–2051 | 30% | 1.5% | `very-low` | `pending` | `active` |
| `no-mars-late-cargo` | No human on Mars by 2051 | 60% | 3% | `very-low` | `pending` | `active` |

Demonstrated Mars descent sustains the 40% landing branch even after a lunar delay. A Mars-first sponsor could use its own cargo system. We give less weight to an early crew than on the two-success path because transport for people beyond Earth orbit may have less operational experience. Verify that the crew vehicle and life support have flown as well as the freighter.

### 2051 — Mars crew after both milestones slip

- **Inherited path**: `cargo-late-after-delay`
- **Question**: In which window, if any, will the first human land on Mars through 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-late-light` | First human on Mars by 2046 | 1% | 0.2% | `very-low` | `pending` | `active` |
| `later-mars-late-light` | First human on Mars in 2047–2051 | 4% | 0.8% | `very-low` | `pending` | `active` |
| `no-mars-late-light` | No human on Mars by 2051 | 95% | 19% | `very-low` | `pending` | `active` |

Independent bottlenecks could clear late, or a sponsor could accept a lighter modular architecture and greater first-flight risk. This leaves a 5% landing chance. Most of those recoveries use the final five years. An uncrewed probe, crewed flyby or orbital mission can all succeed while the surface milestone slips. Revise if a financed crew campaign demonstrates repeated deliveries.

### 2051 — Earth return after an early first landing

- **Inherited path**: `early-mars-moon-cargo`
- **Question**: Among the people who reached the surface alive on the first crewed Mars landing, has at least one landed alive on Earth by the deadline? Use dated mission records for both landings.
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-crew-returned-2051` | A first-landing crew member returns alive to Earth | 75% | 4.5% | `very-low` | `pending` | `active` |
| `early-mars-crew-away-2051` | No first-landing crew member back on Earth alive by 2051 | 25% | 1.5% | `very-low` | `pending` | `active` |

This history includes a ten-tonne cargo arrival by 2041 and a crew touchdown by 2046. A sponsor that has reached both milestones has reason to finance ascent and return before authorizing departure. Five further years allow a delayed trip home. The 25% residual includes planned longer stays, missed transport windows and loss of a vehicle. A crew staying on Mars can be alive throughout the period. NASA’s 2024 ascent study gives roughly 26 months between Mars mission opportunities and examines both imported propellant and production before the crew arrives. In 2023 NASA reported that MOXIE produced 122 g of oxygen on Mars across 16 runs. A conditional one-tonne inventory is about 8,200 such cumulative outputs before storage losses. Revise on an accepted propellant inventory, ascent test and committed Earth-return transport. The 4.5% is the contribution from this history alone. [Mars ascent and oxygen production](../wiki/tech/mars-expedition-logistics.md) · [NASA ascent study](https://www.nasa.gov/wp-content/uploads/2024/12/acr24-mars-ascent-propellant-considerations.pdf) · [MOXIE flight result](https://www.nasa.gov/solar-system/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/)

### 2051 — First crew’s Earth return after late touchdown, timely lunar return and timely heavy cargo

- **Inherited path**: `later-mars-moon-cargo`
- **Question**: Has at least one member of the first crew to land on Mars returned alive to Earth by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `later-mars-moon-cargo-returned` | A member of the first landing crew returns alive to Earth | 40% | 3.6% | `very-low` | `pending` | `active` |
| `later-mars-moon-cargo-away` | No member of the first landing crew back alive on Earth by the deadline | 60% | 5.4% | `very-low` | `pending` | `active` |

[Assessing Earth return](#assessing-earth-return)

### 2051 — First crew’s Earth return after early touchdown, timely lunar return and delayed heavy cargo

- **Inherited path**: `early-mars-moon-light`
- **Question**: Has at least one member of the first crew to land on Mars returned alive to Earth by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-moon-light-returned` | A member of the first landing crew returns alive to Earth | 60% | 0.54% | `very-low` | `pending` | `active` |
| `early-mars-moon-light-away` | No member of the first landing crew back alive on Earth by the deadline | 40% | 0.36% | `very-low` | `pending` | `active` |

[Assessing Earth return](#assessing-earth-return)

### 2051 — First crew’s Earth return after late touchdown, timely lunar return and delayed heavy cargo

- **Inherited path**: `later-mars-moon-light`
- **Question**: Has at least one member of the first crew to land on Mars returned alive to Earth by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `later-mars-moon-light-returned` | A member of the first landing crew returns alive to Earth | 30% | 1.08% | `very-low` | `pending` | `active` |
| `later-mars-moon-light-away` | No member of the first landing crew back alive on Earth by the deadline | 70% | 2.52% | `very-low` | `pending` | `active` |

[Assessing Earth return](#assessing-earth-return)

### 2051 — First crew’s Earth return after early touchdown, delayed lunar return and timely heavy cargo

- **Inherited path**: `early-mars-late-cargo`
- **Question**: Has at least one member of the first crew to land on Mars returned alive to Earth by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-late-cargo-returned` | A member of the first landing crew returns alive to Earth | 75% | 0.375% | `very-low` | `pending` | `active` |
| `early-mars-late-cargo-away` | No member of the first landing crew back alive on Earth by the deadline | 25% | 0.125% | `very-low` | `pending` | `active` |

[Assessing Earth return](#assessing-earth-return)

### 2051 — First crew’s Earth return after late touchdown, delayed lunar return and timely heavy cargo

- **Inherited path**: `later-mars-late-cargo`
- **Question**: Has at least one member of the first crew to land on Mars returned alive to Earth by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `later-mars-late-cargo-returned` | A member of the first landing crew returns alive to Earth | 40% | 0.6% | `very-low` | `pending` | `active` |
| `later-mars-late-cargo-away` | No member of the first landing crew back alive on Earth by the deadline | 60% | 0.9% | `very-low` | `pending` | `active` |

[Assessing Earth return](#assessing-earth-return)

### 2051 — First crew’s Earth return after early touchdown, delayed lunar return and delayed heavy cargo

- **Inherited path**: `early-mars-late-light`
- **Question**: Has at least one member of the first crew to land on Mars returned alive to Earth by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-mars-late-light-returned` | A member of the first landing crew returns alive to Earth | 60% | 0.12% | `very-low` | `pending` | `active` |
| `early-mars-late-light-away` | No member of the first landing crew back alive on Earth by the deadline | 40% | 0.08% | `very-low` | `pending` | `active` |

[Assessing Earth return](#assessing-earth-return)

### 2051 — First crew’s Earth return after late touchdown, delayed lunar return and delayed heavy cargo

- **Inherited path**: `later-mars-late-light`
- **Question**: Has at least one member of the first crew to land on Mars returned alive to Earth by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `later-mars-late-light-returned` | A member of the first landing crew returns alive to Earth | 30% | 0.24% | `very-low` | `pending` | `active` |
| `later-mars-late-light-away` | No member of the first landing crew back alive on Earth by the deadline | 70% | 0.56% | `very-low` | `pending` | `active` |

[Assessing Earth return](#assessing-earth-return)

## Subsequent lunar flights and unresolved checks

In 2032–2036, watch whether a sponsor pays for a **second** crewed surface flight after the first and whether the crew actually lands. Repeat purchases can preserve launch cadence or consume funds earmarked for Mars. A competing government can also pursue its own landing for prestige without joining a shared base. A private operator could bring capital and vehicles to Mars first, but it would still need funding for launches after a failure. The tree conditions on observable flight results and assumes neither a commercial passenger market nor a mandatory route through the Moon. Compare [public space procurement](../wiki/society/state-funded-space-industry.md) and [lunar utility purchases](./lunar-expansion.md#lunar-industry).

At the next reviews, compare launch commitments, accepted cargo at the surface, uncrewed ascent results, stocks of spares and crew maintenance hours. A cargo landing removes one major uncertainty while leaving exposure in transit, autonomous repair and evacuation unresolved. The [open questions](../open-questions.md) track these checks. The 2151 tree separately asks whether people remain on the surface throughout its final five years. The two estimates share evidence and cannot be multiplied as independent events. [International exploration](./international-space-exploration.md)

## Revision history

- `2026-11-30` Distinguished delivered cargo from supplies accessible to a crew, and landing from return within the scoring window. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- **2026-11-29** Compared metabolic makeup requirements over a missed resupply opportunity using three effective oxygen recovery fractions. [Open questions research](../sessions/2026-11-29-open-questions-research.md)

- `2026-11-28` Extended Earth return to the seven previously unscored landing histories, using arrival dates, transit time and prior cargo delivery. The baseline estimate for a completed round trip is about 11.1%. [Stress test](../sessions/2026-11-28-space-exploration-stress-test.md)

- `2026-11-28` Recomputed the seven original conditional forks. Retained 22.5% for human touchdown after checking lunar programme progress, the cargo reference case and maintenance constraints. Extended the largest early-landing path to a separately verifiable return to Earth. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` Created the tree with separate dates for lunar crew, landed Mars cargo and first human touchdown. [Session record](../sessions/2026-11-28-space-events-to-2051.md)
