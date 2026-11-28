---
title: "Coastal protection and civil spaceflight at Wallops"
id: "coastal-spaceports"
period: "2027-01-01/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# Coastal protection and civil spaceflight at Wallops

Wallops Island in Virginia has a civil launch history, defence users and a September 2026 decision on proposed shoreline works. Following this one site makes it possible to test whether a public investment in protection and later flights for science or station logistics materialize in the same place. [Common baseline](./index.md)

## Tree overview

```text
2026 baseline (index)
├── 2031 · A new protection campaign finishes: early-shoreline-work (80% | path 80%) [pending]
│   ├── 2051 · Late protection and a civil flight: early-work-late-work-and-flight (55% | path 44%) [pending] *
│   ├── 2051 · A civil flight without late protection work: early-work-flight-only (25% | path 20%) [pending] *
│   └── 2051 · No qualifying civil flight: early-work-no-civil-flight (20% | path 16%) [pending] *
└── 2031 · No new protection campaign finishes by 2031: no-early-shoreline-work (20% | path 20%) [pending]
    ├── 2051 · Late protection and a civil flight: delayed-work-and-flight (35% | path 7%) [pending] *
    ├── 2051 · A civil flight without late protection work: delayed-flight-only (30% | path 6%) [pending] *
    └── 2051 · No qualifying civil flight: delayed-no-civil-flight (35% | path 7%) [pending] *
```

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
| `early-shoreline-work` | A new protection campaign finishes | 80% | 80% | `low` | `pending` | `active` |
| `no-early-shoreline-work` | No new protection campaign finishes by 2031 | 20% | 20% | `low` | `pending` | `active` |

Past construction, several public beneficiaries and the Army Corps’ November 2026 presolicitation for new breakwaters make another job likely. NASA assessed a seven-year implementation window, longer than the five-year scoring window. Delayed funding or an acceptable monitored beach profile can put completion after 2031. [NASA’s project sequence](../wiki/concepts/climate-adaptation-pressure.md)

## Medium term

### 2051 — Late operations after early protection

- **Inherited path**: `early-shoreline-work`
- **Question**: Which combination of late shoreline protection and civil flights occurs?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `early-work-late-work-and-flight` | Late protection and a civil flight | 55% | 44% | `very-low` | `pending` | `active` |
| `early-work-flight-only` | A civil flight without late protection work | 25% | 20% | `very-low` | `pending` | `active` |
| `early-work-no-civil-flight` | No qualifying civil flight | 20% | 16% | `very-low` | `pending` | `active` |

Timely work suggests the tenants can share a capital decision. Allocate 80% to a late civil mission under that history. Repeated work as the coast changes is the largest single outcome. A durable barrier could also last through the final decade, or a new station could purchase its cargo launches elsewhere even as navy or suborbital users maintain the site. [Protection and who benefits](../wiki/concepts/climate-adaptation-pressure.md)

### 2051 — Late operations after an early gap

- **Inherited path**: `no-early-shoreline-work`
- **Question**: After the missed early deadline, which late works and flights occur?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `delayed-work-and-flight` | Late protection and a civil flight | 35% | 7% | `very-low` | `pending` | `active` |
| `delayed-flight-only` | A civil flight without late protection work | 30% | 6% | `very-low` | `pending` | `active` |
| `delayed-no-civil-flight` | No qualifying civil flight | 35% | 7% | `very-low` | `pending` | `active` |

A missed early deadline can mean quieter erosion or postponed works, so a later civil mission still carries 65% weight. A sustained loss of a customer or repeated repairs taking priority over mission integration would lower it. Closures and cargo diverted to another spaceport share the last outcome. [Observed project costs and users](../wiki/concepts/climate-adaptation-pressure.md)

## Dependencies and revision signals

Check shoreline surveys against funded works, the completion date, civil payload commitments, and the flight record. If another cargo launcher or site wins the customer, update the flight estimate even with good coastal protection. The 80% versus 65% comparison conditions on an early spending decision, which also reveals continued demand. It cannot identify the causal effect of construction or the fraction of storms attributable to climate change. The user requested the climate dimension. The site, criteria and probabilities are our extrapolation. [Evidence and limitations](../wiki/concepts/climate-adaptation-pressure.md) · [Unresolved payer question](../open-questions.md)

## Revision history

- `2026-11-28` Created in the twenty-five-year reassessment. [Session record](../sessions/2026-11-28-space-exploration-stress-test.md)
