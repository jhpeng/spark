---
title: "Apophis imaging and Europa exploration"
id: "robotic-flyby-science"
period: "2027-01-01/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-30"
lifecycle: "active"
---

# Apophis imaging and Europa exploration

Ramses has one chance to observe asteroid Apophis before and after it passes Earth. Europa Clipper has a series of planned flybys of Jupiter's moon Europa. From the common baseline we estimate **65%** for Ramses to return a before-and-after image pair by the end of 2029, and **85%** for Clipper to return its first close Europa science by the end of 2031. For the full 25-year horizon, we estimate **about 19%** for a robotic lander to return a measurement from the surface of Europa by the end of 2051. The user supplied the horizon. The criteria and probabilities are agent judgments. [Common baseline](./index.md) · [International exploration](./international-space-exploration.md)

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term)

## Tree overview

### Apophis before and after closest approach

```text
2026 baseline (index)
├── 2029 · Ramses returns images before and after closest approach: paired-apophis-images (65% | path 65%) [pending] *
└── 2029 · Ramses returns no qualifying image pair: no-paired-apophis-images (35% | path 35%) [pending] *
```

### From a Europa flyby to surface science

A timely Clipper observation gives a later lander team more time to survey a site. A missed deadline still leaves later flybys or another reconnaissance mission. Across those two histories the chance of receiving surface science is 85% × 20% + 15% × 10% = **18.5%**.

```text
2026 baseline (index)
├── 2031 · Clipper returns science from a close Europa flyby: clipper-flyby-science (85% | path 85%) [pending]
│   ├── 2051 · Earth receives a measurement from the surface of Europa: surface-science-after-flyby (20% | path 17%) [pending] *
│   └── 2051 · No measurement from the surface of Europa reaches Earth: no-surface-science-after-flyby (80% | path 68%) [pending] *
└── 2031 · No science returned from a close Clipper flyby of Europa: no-clipper-flyby-science (15% | path 15%) [pending]
    ├── 2051 · Earth receives a measurement from the surface of Europa: surface-science-after-flyby-miss (10% | path 1.5%) [pending] *
    └── 2051 · No measurement from the surface of Europa reaches Earth: no-surface-science-after-flyby-miss (90% | path 13.5%) [pending] *
```

## The encounter date and the three science milestones

- **Apophis, 13 April 2029 at about 21:46 UTC (14 April at 05:46 in Taiwan).** Goldstone's radar plan gives a closest approach about 38,000 km from Earth's centre, or about 32,000 km above its surface. JPL puts trajectory uncertainty at a few kilometres and rules out a collision on this pass. The time comes from the measured orbit and does not depend on a space programme. [Apophis encounter geometry](../wiki/tech/apophis-encounter-observations.md) · [JPL radar planning ephemeris](https://echo.jpl.nasa.gov/asteroids/apophis.2029.goldstone.planning.html)
- **Ramses, by 31 December 2029.** A camera on ESA–JAXA's Ramses mission must return to Earth at least one image taken before the instant of closest approach and one after it. Both images must resolve surface features on Apophis, with acquisition times established by the mission team. The comparison can find an unchanged surface. A point-source detection, a ground telescope image, or an image from NASA's separate OSIRIS-APEX mission falls outside this test. NASA's already flying spacecraft targets a rendezvous in mid-2029, after the encounter, and could still map the asteroid if Ramses missed it. [ESA survey objectives](https://www.esa.int/articles/second-cubesat-joins-esa-s-ramses-mission-to-asteroid-apophis) · [NASA's September 2026 update](https://svs.gsfc.nasa.gov/15101)
- **Europa Clipper, by 31 December 2031.** NASA must confirm Earth receipt of at least one science-instrument observation of Europa taken during a dedicated close flyby of that moon by Clipper. Its mission timeline targets Jupiter orbit in April 2030 and first close Europa science in spring 2031. Distant cruise imagery, an orbit insertion or engineering telemetry alone cannot satisfy the criterion. A valid ice, surface or other instrument observation qualifies whatever its scientific interpretation. [NASA mission timeline](https://science.nasa.gov/mission/europa-clipper/mission-timeline/)

- **Europa surface, by 31 December 2051.** During 2027–2051, a robotic spacecraft from any programme completes a controlled touchdown on Europa. Its science instrument then measures the local environment on the surface and the mission team confirms Earth receipt by the deadline. Surface temperature, composition or a scientifically valid nondetection qualifies. Orbital remote sensing, impact loss of signal and a touchdown status packet alone fall outside the test. [JPL lander concept](https://www.jpl.nasa.gov/missions/europa-lander/)

## Validation and revision signals

ESA reported a first integrated power-up of the Ramses core on 23 September 2026. It still needed to mate its propulsion and core modules, run environmental tests and catch the spring 2028 H3 launch window. A hardware delay can forfeit the pre-encounter half of the experiment even if an asteroid rendezvous follows later. This immovable deadline limits the estimate to 65%. Watch integrated testing, launch, rendezvous, first resolved images and time-tagged return of the second image. [Ramses readiness and the observing window](../wiki/tech/apophis-encounter-observations.md) · [ESA hardware and launch status](https://www.esa.int/articles/about-us/directorates/operations/first-switch-on-for-esa-jaxa-ramses-asteroid-mission)

Clipper had already launched and completed its March 2025 Mars assist. On 25 November 2026 JPL reported preparations for the Earth gravity assist scheduled for 3 December. The December assist, capture into Jupiter orbit, survival in its radiation environment and instrument downlink still enter our 85% estimate. The first flyby planned for spring leaves some time before the scoring deadline. Review tracking after each encounter and the first returned Europa observation. [Clipper trajectory and radiation exposure](../wiki/tech/europa-flyby-and-lander-science.md) · [JPL flight update](https://www.jpl.nasa.gov/news/nasas-europa-clipper-zooming-by-earth-on-way-to-jupiters-icy-moon/) · [Jupiter tour design](https://www.jpl.nasa.gov/press-kits/europa-clipper/mission/)

Known orbital mechanics supplies the dates and distance. Both programmes have public sponsors and their own spacecraft, targets and mission operations. We assume a Ramses imaging result alone gives little information about Clipper's probability, so Clipper has its own 85% baseline estimate. New evidence of disruption across programmes would warrant revising that assumption. With no conclusive flight or science records, mark the affected fork `unresolved`. [Physical laws](../canon/laws.md) · [Shared timeline](../canon/timeline.md) · [Unresolved questions about exploration support](../open-questions.md)

Hera’s arrival images support the flight heritage of the Ramses design. A launch slip could still cost Ramses its pre-encounter image. Reassess Europa separately when tracking or instrument records change. [Hera and Ramses flight heritage](../wiki/tech/apophis-encounter-observations.md)

## Why would a flyby lead to a separately funded landing?

NASA published a lander concept in 2017. In a 2022 design study JPL allowed five or more years to reach Jupiter and two more from orbit insertion to landing. On that trajectory, a 2051 surface result would require launch around 2044 or earlier, with development beforehand. Even if the flybys find suitable terrain, other targets compete for public funding. The US decadal survey prioritised a Uranus mission and recommended starting an Enceladus mission if resources permit. [Lander flight time and science priorities](../wiki/tech/europa-flyby-and-lander-science.md) · [NASA 2017 study](https://science.nasa.gov/missions/europa-clipper/europa-clipper-resources/europa-lander-study-2016-report/) · [JPL 2022 timeline, slide 3](https://www.nasa.gov/wp-content/uploads/2024/01/development-and-evaluation-of-licf-x-primary-batteries-fordeep-space-missions.pdf) · [Decadal survey recommendations](https://www.nationalacademies.org/read/27209/chapter/7)

With timely Clipper science, subsequent maps could give a sponsor enough information to select a site. We assign 20% to landed science by 2051 on that history. Without timely science, later reconnaissance remains possible but leaves less time, giving 10%. Neither weight changes with the outcome at Apophis absent evidence of shared funding disruption. In 2036 check for terrain maps suitable for site selection, in 2041 for an appropriated mission budget and orders for flight hardware, and in 2046 for a flown trajectory, arrival date and data relay capability.

## Near term

### 2029 — Images across the Earth encounter

- **Inherited path**: `index`
- **Question**: Will Ramses return a qualifying image pair spanning closest approach?
- **Deadline**: `2029-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `paired-apophis-images` | Ramses returns images before and after closest approach | 65% | 65% | `low` | `pending` | `active` |
| `no-paired-apophis-images` | Ramses returns no qualifying image pair | 35% | 35% | `low` | `pending` | `active` |

The integrated core supports an on-time arrival. A delay beyond the encounter permanently loses the earlier image. Check the acquisition time and receipt of each image.

### 2031 — Clipper returns close-flyby science

- **Inherited path**: `index`
- **Question**: Will Clipper return a science observation from a dedicated close Europa flyby?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `clipper-flyby-science` | Clipper returns science from a close Europa flyby | 85% | 85% | `medium` | `pending` | `active` |
| `no-clipper-flyby-science` | No science returned from a close Clipper flyby of Europa | 15% | 15% | `medium` | `pending` | `active` |

- **`clipper-flyby-science`**: Clipper reaches Jupiter, completes a close pass with a working science instrument and sends the observation home.
- **`no-clipper-flyby-science`**: A late first pass or a loss of usable instrument data could put receipt beyond 2031 even if the spacecraft reaches Jupiter.
- **Validation & revision signals**: Confirm the target, instrument, acquisition time and Earth receipt against the mission record.

## Medium term

### 2051 — Landing after timely flyby science

- **Inherited path**: `clipper-flyby-science`
- **Question**: Will Earth receive science from a robotic instrument after controlled touchdown on Europa by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `surface-science-after-flyby` | Earth receives a measurement from the surface of Europa | 20% | 17% | `very-low` | `pending` | `active` |
| `no-surface-science-after-flyby` | No measurement from the surface of Europa reaches Earth | 80% | 68% | `very-low` | `pending` | `active` |

- **`surface-science-after-flyby`**: Early terrain observations can guide site selection while a sponsor develops a lander.
- **`no-surface-science-after-flyby`**: Even with terrain data, the landing mission can lose funding or miss the launch window needed for a 2051 measurement.
- **Validation & revision signals**: Look for site maps, flight hardware purchases, and a trajectory with time for touchdown and downlink. [Lander design and flight time](../wiki/tech/europa-flyby-and-lander-science.md)

### 2051 — Landing after a missed flyby-science deadline

- **Inherited path**: `no-clipper-flyby-science`
- **Question**: Will Earth receive science from a robotic instrument after controlled touchdown on Europa by the deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `surface-science-after-flyby-miss` | Earth receives a measurement from the surface of Europa | 10% | 1.5% | `very-low` | `pending` | `active` |
| `no-surface-science-after-flyby-miss` | No measurement from the surface of Europa reaches Earth | 90% | 13.5% | `very-low` | `pending` | `active` |

- **`surface-science-after-flyby-miss`**: Later Clipper passes or a replacement spacecraft could still provide reconnaissance in time for a lander.
- **`no-surface-science-after-flyby-miss`**: If the spacecraft is lost, waiting for a replacement can consume the time needed to choose a site and fly a landing mission.
- **Validation & revision signals**: Review revised encounter dates and funded launch opportunities for a lander.

## Revision history

- `2026-11-30` Separated the Ramses encounter from the Clipper and Europa lander sequence. The former cross-mission outcomes and their weights are recorded in the linked history. [Revision record](../sessions/2026-11-30-forecast-paths.md) · [Retired paths, outcome IDs and estimates](https://github.com/jhpeng/spark/blob/e42351cb7c9ab65a72ad278aefd61ecd2b8c9cf2/forecasts/robotic-flyby-science.md)

- **2026-11-28** Rechecked hardware maturity, the fixed asteroid window and Clipper flight progress. Retained both early estimates and extended all four histories through a Europa surface measurement in 2051. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- **2026-11-28** Initial estimates for the images spanning Apophis's encounter and Europa flyby data return. [Session record](../sessions/2026-11-28-space-events-to-2051.md)

- **2026-11-28** Retained the three milestone estimates after checking Hera heritage, Clipper’s flight timeline and the Europa lander development window. [Session](../sessions/2026-11-28-space-exploration-stress-test.md)
