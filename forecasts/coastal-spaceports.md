---
title: "Coastal protection and civil spaceflight at Wallops"
id: "coastal-spaceports"
period: "2027-01-01/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-30"
lifecycle: "active"
---

# Coastal protection and civil spaceflight at Wallops

Wallops Island in Virginia has a civil launch history, defence users and a September 2026 decision on proposed shoreline works. Following this one site makes it possible to test whether a public investment in protection and later flights for science or station logistics materialize in the same place. [Common baseline](./index.md)

## Tree overview

```text
2026 baseline (index)
├── 2031 · Wallops completes a new shoreline protection project: early-shoreline-work (80% | path 80%) [pending]
│   ├── 2051 · Late protection and a civil flight: early-work-late-work-and-flight (55% | path 44%) [pending] *
│   ├── 2051 · A civil flight without late protection work: early-work-flight-only (25% | path 20%) [pending] *
│   └── 2051 · No qualifying civil launch, whether or not shoreline work finishes: early-work-no-civil-flight (20% | path 16%) [pending] *
└── 2031 · No new protection campaign finishes by 2031: no-early-shoreline-work (20% | path 20%) [pending]
    ├── 2051 · Late protection and a civil flight: delayed-work-and-flight (35% | path 7%) [pending] *
    ├── 2051 · A civil flight without late protection work: delayed-flight-only (30% | path 6%) [pending] *
    └── 2051 · No qualifying civil launch, whether or not shoreline work finishes: delayed-no-civil-flight (35% | path 7%) [pending] *
```

A project under construction in 2031 follows the same branch as a project still awaiting funding. In the late window a launch can use earlier defences, and shoreline work can protect other users even if the civil customer flies elsewhere. The 51% is the chance of both late outcomes. The tree leaves the shoreline status open on the 23% of histories without a qualifying civil flight.

Across the two 2031 histories, the 2051 outcomes are **51%** for late shoreline works and a civil flight, **26%** for a civil flight without late works, and **23%** for no qualifying civil flight. The last outcome includes sites kept open for other users. These subjective joint estimates concern one launch site.

## Observable milestones

- **Shoreline work.** At Wallops Island a documented campaign completes sand nourishment, seawall construction or repair, or offshore breakwater work specifically protecting launch-range assets against coastal flooding or erosion. Require a dated completion or acceptance record. For 2031 count completions during 2027–2031. For 2051 count completions during 2042–2051, excluding already counted work. Studies, routine surveys and unexercised options do not count.
- **Civil flight.** In 2047–2051 at least one orbital-class flight originating at Wallops successfully places a civil science spacecraft on its intended initial trajectory, or cargo for a crewed station in its intended orbit. Private and public launch providers both qualify. Require a mission manifest and delivery report. Range support for a launch elsewhere, suborbital research and military-only flights are outside the test. [Shoreline works and flight precedent](../wiki/concepts/climate-adaptation-pressure.md)

If the records cannot distinguish the outcomes, score the fork `unresolved`.

## Near term

### 2031 — Another shoreline project is completed

- **Inherited path**: `index`
- **Question**: Does at least one new protection campaign finish in 2027–2031?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-shoreline-work` | Wallops completes a new shoreline protection project | 80% | 80% | `low` | `pending` | `active` |
| `no-early-shoreline-work` | No new protection campaign finishes by 2031 | 20% | 20% | `low` | `pending` | `active` |

Earlier federally funded campaigns and the Army Corps’ November 2026 breakwater presolicitation make another job likely. That package is estimated to take about 325 days once the notice to proceed is issued, so one completed package can qualify within 2027–2031 even if the rest of NASA’s seven-year plan continues later. Limited funding, later authorization or a decision to defer work based on beach surveys could put completion after 2031. [Project scale, schedule and funding](../wiki/concepts/climate-adaptation-pressure.md)

## Medium term

### 2051 — Late operations after early protection

- **Inherited path**: `early-shoreline-work`
- **Question**: Which combination of late shoreline protection and civil flights occurs?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-work-late-work-and-flight` | Late protection and a civil flight | 55% | 44% | `very-low` | `pending` | `active` |
| `early-work-flight-only` | A civil flight without late protection work | 25% | 20% | `very-low` | `pending` | `active` |
| `early-work-no-civil-flight` | No qualifying civil launch, whether or not shoreline work finishes | 20% | 16% | `very-low` | `pending` | `active` |

Timely completion signals a willingness to protect the site. Earlier campaigns used public funding, and a tenant lease offers another source of capital. Repeated work remains the largest single outcome because erosion can outpace protection away from the breakwaters. Allocate 80% to a late civil mission under this history. For a civil mission to return, a buyer also needs a working vehicle and a usable booking. NASA's Northrop Grumman cargo service continued from Florida after the older Wallops launcher retired. A future customer could likewise keep flying elsewhere while federal users continue funding Wallops. [Funding history, erosion and cargo precedent](../wiki/concepts/climate-adaptation-pressure.md)

### 2051 — Late operations after an early gap

- **Inherited path**: `no-early-shoreline-work`
- **Question**: After the missed early deadline, which late works and flights occur?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-work-and-flight` | Late protection and a civil flight | 35% | 7% | `very-low` | `pending` | `active` |
| `delayed-flight-only` | A civil flight without late protection work | 30% | 6% | `very-low` | `pending` | `active` |
| `delayed-no-civil-flight` | No qualifying civil launch, whether or not shoreline work finishes | 35% | 7% | `very-low` | `pending` | `active` |

A missed early deadline can mean quieter erosion or postponed works, so a later civil mission still carries 65% weight. A sustained loss of a customer or repeated repairs taking priority over mission integration would lower it. Closures and cargo diverted to another spaceport share the last outcome. [Observed project costs and users](../wiki/concepts/climate-adaptation-pressure.md)

## Dependencies and revision signals

Rocket Lab has named companies booking its Wallops-based Neutron, including civil observation customers ICEYE and Muon Space. Its November filing put debut in 2027 after a manufacturing issue. The bookings give a way to track civil demand for the site. Check which customer gets a confirmed Wallops slot, what service the payload provides, and whether it reaches its intended trajectory. Later flights still need their own records within the scoring window. [Neutron bookings and readiness](../wiki/concepts/climate-adaptation-pressure.md)

For 2031, check the specific funding account and contract obligation, the notice to proceed and the acceptance date. For later protection, compare surveys with the scope of funded follow-on work and check for recurrent funding through appropriations or lease receipts. A civil payload order that names Wallops, has a compatible launcher and has a usable slot strengthens the 2051 flight estimate. Rebooking at another range lowers it even if protection improves. The 80% versus 65% comparison treats early completion as a signal of continued investment in the site. These subjective estimates describe a conditional association and supply no attribution of storms to climate change. The user requested the climate dimension. The site, criteria and probabilities are our extrapolation. [Evidence and limitations](../wiki/concepts/climate-adaptation-pressure.md) · [Unresolved payer question](../open-questions.md)

## Revision history

- `2026-11-30` Corrected the distinction between a missed completion deadline and a decision not to build. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- `2026-11-29` Added named Neutron bookings and the vehicle readiness signal for civil flights. [Open questions research](../sessions/2026-11-29-open-questions-research.md)

- `2026-11-28` Created in the twenty-five-year reassessment. [Session record](../sessions/2026-11-28-space-exploration-stress-test.md)
- `2026-11-28` Added the construction schedule, documented payment channels and a civil cargo rebooking precedent. The evidence sharpens the conditions for revising each estimate, with the funding split and civil bookings still open. The existing subjective estimates carry forward. [Wallops funding session](../sessions/2026-11-28-wallops-shoreline-funding.md)
