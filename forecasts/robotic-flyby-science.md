---
title: "Ramses and Europa Clipper science returns by 2031"
id: "robotic-flyby-science"
period: "2027-01-01/2031-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# Ramses and Europa Clipper science returns by 2031

Ramses has one chance to observe asteroid Apophis before and after it passes Earth. Europa Clipper has a series of planned flybys of Jupiter's moon Europa. Across all branches we estimate **65%** for Ramses to return a before-and-after image pair by the end of 2029, and **85%** for Clipper to return its first close Europa science by the end of 2031. The requested 25-year outlook includes these early, individually testable events. The criteria and probabilities are agent judgments. [Common baseline](./index.md) · [International exploration](./international-space-exploration.md)

## The fixed date and the two science milestones

- **Apophis, 13 April 2029 at about 21:46 UTC (14 April at 05:46 in Taiwan).** Goldstone's radar plan gives a closest approach about 38,000 km from Earth's centre, or about 32,000 km above its surface. JPL puts trajectory uncertainty at a few kilometres and rules out a collision on this pass. The time comes from the measured orbit and does not depend on a space programme. [JPL radar planning ephemeris](https://echo.jpl.nasa.gov/asteroids/apophis.2029.goldstone.planning.html)
- **Ramses, by 31 December 2029.** A camera on ESA–JAXA's Ramses mission must return to Earth at least one image taken before the instant of closest approach and one after it. Both images must resolve surface features on Apophis, with acquisition times established by the mission team. The comparison can find an unchanged surface. A point-source detection, a ground telescope image, or an image from NASA's separate OSIRIS-APEX mission falls outside this test. NASA's already flying spacecraft targets a rendezvous in mid-2029, after the encounter, and could still map the asteroid if Ramses missed it. [ESA survey objectives](https://www.esa.int/articles/second-cubesat-joins-esa-s-ramses-mission-to-asteroid-apophis) · [NASA's September 2026 update](https://svs.gsfc.nasa.gov/15101)
- **Europa Clipper, by 31 December 2031.** NASA must confirm Earth receipt of at least one science-instrument observation of Europa taken during a dedicated close flyby of that moon by Clipper. Its mission timeline targets Jupiter orbit in April 2030 and first close Europa science in spring 2031. Distant cruise imagery, an orbit insertion or engineering telemetry alone cannot satisfy the criterion. A valid ice, surface or other instrument observation qualifies whatever its scientific interpretation. [NASA mission timeline](https://science.nasa.gov/mission/europa-clipper/mission-timeline/)

## Validation and revision signals

ESA reported a first integrated power-up of the Ramses core on 23 September 2026. It still needed to mate its propulsion and core modules, run environmental tests and catch the spring 2028 H3 launch window. A hardware delay can forfeit the pre-encounter half of the experiment even if an asteroid rendezvous follows later. This immovable deadline limits the estimate to 65%. Watch integrated testing, launch, rendezvous, first resolved images and time-tagged return of the second image. [ESA hardware and launch status](https://www.esa.int/articles/about-us/directorates/operations/first-switch-on-for-esa-jaxa-ramses-asteroid-mission)

Clipper had already launched and completed its March 2025 Mars assist. On 25 November 2026 JPL reported preparations for the Earth gravity assist scheduled for 3 December. The December assist, capture into Jupiter orbit, survival in its radiation environment and instrument downlink still enter our 85% estimate. The first flyby planned for spring leaves some time before the scoring deadline. Review tracking after each encounter and the first returned Europa observation. [JPL flight update](https://www.jpl.nasa.gov/news/nasas-europa-clipper-zooming-by-earth-on-way-to-jupiters-icy-moon/) · [Jupiter tour design](https://www.jpl.nasa.gov/press-kits/europa-clipper/mission/)

Known orbital mechanics supplies the dates and distance. Both programmes have public sponsors and their own spacecraft, targets and mission operations. We assume a Ramses imaging result alone gives little information about Clipper's probability, so the same 85% is used under both histories. New evidence of disruption across programmes would warrant revising that assumption. With no conclusive flight or science records, mark the affected fork `unresolved`. [Physical laws](../canon/laws.md) · [Shared timeline](../canon/timeline.md) · [Unresolved questions about exploration support](../open-questions.md)

## Tree overview

The Europa observation has probability 65% × 85% + 35% × 85% = 85%. The path on which both science milestones occur accounts for 55.25%. The decimals allow the weighting to be checked.

```text
2026 baseline (index)
├── 2029 · Ramses returns images before and after closest approach: paired-apophis-images (65% | path 65%) [pending]
│   ├── 2031 · Clipper returns close Europa science: europa-science-after-image-pair (85% | path 55.25%) [pending] *
│   └── 2031 · Clipper returns no qualifying Europa observation: no-europa-science-after-image-pair (15% | path 9.75%) [pending] *
└── 2029 · Ramses returns no qualifying image pair: no-paired-apophis-images (35% | path 35%) [pending]
    ├── 2031 · Clipper returns close Europa science: europa-science-without-image-pair (85% | path 29.75%) [pending] *
    └── 2031 · Clipper returns no qualifying Europa observation: no-europa-science-without-image-pair (15% | path 5.25%) [pending] *
```

## Forks

### 2029 — Images across the Earth encounter

- **Inherited path**: `index`
- **Question**: Will Ramses return a qualifying image pair spanning closest approach?
- **Deadline**: `2029-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `paired-apophis-images` | Ramses returns images before and after closest approach | 65% | 65% | `low` | `pending` | `active` |
| `no-paired-apophis-images` | Ramses returns no qualifying image pair | 35% | 35% | `low` | `pending` | `active` |

The integrated core supports an on-time arrival. A delay beyond the encounter permanently loses the earlier image. Check the acquisition time and receipt of each image.

### 2031 — Europa observations after an Apophis image pair

- **Inherited path**: `paired-apophis-images`
- **Question**: Will Clipper return a qualifying science observation from a dedicated Europa flyby?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `europa-science-after-image-pair` | Clipper returns close Europa science | 85% | 55.25% | `medium` | `pending` | `active` |
| `no-europa-science-after-image-pair` | Clipper returns no qualifying Europa observation | 15% | 9.75% | `medium` | `pending` | `active` |

Even after a successful Ramses observation, Clipper must complete its own capture and flyby and send data home. Verify the instrument, target, flyby and first receipt.

### 2031 — Europa observations without the Apophis image pair

- **Inherited path**: `no-paired-apophis-images`
- **Question**: Will Clipper return a qualifying science observation from a dedicated Europa flyby?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `europa-science-without-image-pair` | Clipper returns close Europa science | 85% | 29.75% | `medium` | `pending` | `active` |
| `no-europa-science-without-image-pair` | Clipper returns no qualifying Europa observation | 15% | 5.25% | `medium` | `pending` | `active` |

A missed Ramses deadline leaves Clipper's independently launched spacecraft on its own trajectory. Reassess on evidence about its Jupiter arrival, instrument status or data return.

## Revision history

- **2026-11-28** Initial estimates for the images spanning Apophis's encounter and Europa flyby data return. [Session record](../sessions/2026-11-28-space-events-to-2051.md)
