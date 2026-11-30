---
title: "Mars surface samples and international laboratory access"
id: "mars-sample-return"
period: "2027-01-01/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-30"
lifecycle: "active"
---

# Mars surface samples and international laboratory access

Which space programme might bring material back from the surface of Mars, and who would get to examine it? The user set the horizon. The dates, thresholds and weights below are our judgments. [Common baseline](./index.md)

## Tree overview

```text
2026 baseline (index)
├── 2036 · Earth receives a Mars surface sample: sample-in-custody (60% | path 60%) [pending]
│   ├── 2051 · A foreign institution examines a sample: foreign-examination-after-early-return (65% | path 39%) [pending] *
│   └── 2051 · No qualifying foreign examination: domestic-only-after-early-return (35% | path 21%) [pending] *
└── 2036 · No qualifying sample reaches custody: sample-still-outstanding (40% | path 40%) [pending]
    ├── 2051 · A Mars surface sample reaches Earth custody in 2037–2051: late-sample-in-custody (50% | path 20%) [pending]
    │   ├── 2051 · A foreign institution measures a returned sample: late-return-foreign-examination (40% | path 8%) [pending] *
    │   └── 2051 · No foreign institution has measured a returned sample: late-return-no-foreign-examination (60% | path 12%) [pending] *
    └── 2051 · No qualifying sample reaches Earth by 2051: no-return-through-2051 (50% | path 20%) [pending] *
```

By 2051 the branches give **80%** for a robotic surface sample in custody on Earth and **47%** for both a return and an examination by a foreign institution (39 + 8). A return with no such examination accounts for **33%**, and no return for **20%**.

## Observable milestones

- **Return.** One or more robotic missions collect material on Mars itself and deliver it into documented custody on Earth after the cutoff. Material cached before the cutoff qualifies. Require a mission recovery record and a curator’s confirmation of nonzero Martian material. A cached tube on Mars, a meteorite found on Earth, a returned empty capsule and a sample collected on Phobos each fail a different part of this test.
- **Foreign examination.** A laboratory or investigator affiliated with an institution outside the state or states with final authority over the sample makes an instrument measurement on a physical portion of a qualifying sample on Earth. For a joint custodian, use the founding instrument or custody agreement to identify the states with decision rights. Access inside an authorized host facility qualifies. Require the sample identifier, institution and measurement record. Record the date and site when available to distinguish work in the receiving facility from work following a transfer. Coauthorship based only on shared data and a provisional loan agreement are insufficient. Across several returns, any qualifying case counts. [Collection, custody and access precedents](../wiki/tech/mars-surface-sample-return.md)

If the records cannot distinguish the outcomes, score the fork `unresolved`.

## Medium term

### 2036 — A robotic sample reaches Earth

- **Inherited path**: `index`
- **Question**: By the deadline has a curator received a qualifying sample?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `sample-in-custody` | Earth receives a Mars surface sample | 60% | 60% | `low` | `pending` | `active` |
| `sample-still-outstanding` | No qualifying sample reaches custody | 40% | 40% | `low` | `pending` | `active` |

CNSA’s 2026 target of about 2031 leaves roughly five years before scoring, enough for a delay or revised launch opportunity. Its selected instruments and architecture make return credible. The first Mars ascent and orbital handoff still have to work, and NASA’s July FY2026 spending plan listed $35 million while GAO reported its programme entering closeout. Those facts put success modestly above even. [Mission and funding evidence](../wiki/tech/mars-surface-sample-return.md)

### 2051 — Laboratory access after an early return

- **Inherited path**: `sample-in-custody`
- **Question**: Has a foreign institution examined any qualifying sample by 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `foreign-examination-after-early-return` | A foreign institution examines a sample | 65% | 39% | `low` | `pending` | `active` |
| `domestic-only-after-early-return` | No qualifying foreign examination | 35% | 21% | `low` | `pending` | `active` |

At least fifteen years separate receipt and the deadline. Tianwen-3's chief scientist described conditional international access, and the team's facility proposal provides for early measurements and later outside allocation. A custodian could admit an outside team with approved instrument time while retaining the material. Lunar loans show that later transfers can also provide access. Both routes depend on specific research permissions and funding for the recipient. A custodian may reserve the available sample or instrument time for its own teams. [Access plans and lunar precedents](../wiki/tech/mars-surface-sample-return.md)

### 2051 — Does a sample reach Earth after the 2036 miss?

- **Inherited path**: `sample-still-outstanding`
- **Question**: Does a curator receive a qualifying sample by the end of 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-sample-in-custody` | A Mars surface sample reaches Earth custody in 2037–2051 | 50% | 20% | `very-low` | `pending` | `active` |
| `no-return-through-2051` | No qualifying sample reaches Earth by 2051 | 50% | 20% | `very-low` | `pending` | `active` |

- **`late-sample-in-custody`**: A redesigned mission or a new programme has another fifteen years to deliver.
- **`no-return-through-2051`**: A long cancellation or another mission that fails to deliver Martian material would leave laboratories without a sample. The previous estimate gives recovery and continued absence equal weight on this history.
- **Validation & revision signals**: Check the recovery record and the curator’s confirmation of physical receipt.

### 2051 — Laboratory access after a late return

- **Inherited path**: `late-sample-in-custody`
- **Question**: Has an institution outside the custodian states already measured a physical sample by the same deadline?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `late-return-foreign-examination` | A foreign institution measures a returned sample | 40% | 8% | `very-low` | `pending` | `active` |
| `late-return-no-foreign-examination` | No foreign institution has measured a returned sample | 60% | 12% | `very-low` | `pending` | `active` |

Two fifths of late returns allow time for foreign examination, compared with 65% on the early-return route. If a 2050 return were followed by two to five years of receiving-facility work and the custodian waited until it finished before distributing any material, off-site access would start in 2052–2055 or later. NASA's study includes early science within that phase. A host that has already selected and equipped an approved outside team could record its first measurement at the facility before the deadline. [Facility timing and science proposal](../wiki/tech/mars-surface-sample-return.md)

## Dependencies and revision signals

Revisit after a funded flight award, launcher departure, surface collection, orbital handoff and custody confirmation. For the access forks, look for a ground science call defining eligible institutions and funded instrument time, and track the first sample allocation and completed measurement separately. Holding later conditionals fixed, lowering the 2036 return estimate from 60% to 40% reduces 2051 receipt from 80% to 70% and foreign examination from 47% to 38%. The tree assumes neither a crew landing nor a private buyer. [Sample-return evidence](../wiki/tech/mars-surface-sample-return.md) · [Open questions](../open-questions.md)

## Revision history

- `2026-11-30` Made late physical return an explicit parent of laboratory access. The former joint outcomes retain their 8% and 12% contributions. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- `2026-11-29` Added evidence on the timing, funding and permissions for foreign measurements at the receiving facility or after a transfer. [Session record](../sessions/2026-11-29-mars-sample-access.md)
- `2026-11-28` Created in the twenty-five-year reassessment. [Session record](../sessions/2026-11-28-space-exploration-stress-test.md)
