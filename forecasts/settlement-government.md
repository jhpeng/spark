---
title: "Who can make binding rules for an off-Earth settlement?"
id: "settlement-government"
period: "2026-11-28/2076-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-30"
lifecycle: "active"
---

# Who can make binding rules for an off-Earth settlement?

An operator might sell every seat to a station while an Earth agency decides who may live there. We track two observable changes worldwide. Does a privately operated habitat become someone's home? Does a company ever exercise delegated public authority over a resident outside its workforce? Both questions allow any operator, including firms still to be founded. [Common baseline](./index.md) · [Company government and its alternatives](../wiki/society/company-government.md)

[Every five years to year 25](#medium-term) · [Every 25 years to year 125](#long-term)

## Tree overview

```text
2026 baseline (index)
├── 2051 · Someone makes a privately operated habitat their primary home for a full year: resident-by-2051 (20% | path 20%) [pending]
│   ├── 2076 · A company applies delegated public authority to a resident outside its workforce: company-rule-after-residence (30% | path 6%) [pending] *
│   └── 2076 · No company exercises the specified power: no-company-rule-after-residence (70% | path 14%) [pending] *
└── 2051 · No qualifying year of residence: no-resident-by-2051 (80% | path 80%) [pending]
    ├── 2076 · A company applies delegated public authority to a resident outside its workforce: company-rule-after-delay (5% | path 4%) [pending] *
    └── 2076 · No company exercises the specified power: no-company-rule-after-delay (95% | path 76%) [pending] *
```

The 5% branch after a 2051 miss includes two developments by 2076. A site first meets the residence test and a company there then uses a public power over a nonemployee. The remaining 95% includes a town with residents governed by a public council as well as histories where nobody establishes a home. It cannot measure the chance that a town forms.

## Evidence and resolution

- **Residence.** At an orbital or surface habitat beyond Earth operated by a private company, at least one person completes 12 consecutive months using it as their primary home under an open-ended or renewable residential arrangement. An employee or dependent can qualify. Require a residence record or attestation as well as evidence of actual occupancy. A mission extension or a succession of crew rotations alone establishes duty time. NASA's completed Ax-4 mission and Vast's proposed two-week Haven-1 visits give examples of what mission records can show. [Station visits and residence records](../wiki/society/space-station-occupancy.md) · [NASA mission record](https://www.nasa.gov/humans-in-space/fourth-nasa-enabled-private-flight-to-space-station-completes-safely/) · [Vast habitat design](https://www.vastspace.com/haven-1)
- **Delegated civil authority.** At a habitat that has met the residence test by the date of the decision, a public instrument authorises a company to set a generally binding rule on continued residence or a compulsory settlement-wide levy. Require the instrument, the company's rule and a documented application to at least one resident outside its workforce. A rent invoice, a safety order during an incident, a corporate officer acting as an elected mayor, or a company collecting a fee set entirely by the government would each leave the test unmet. The company may face judicial review. Starbase illustrates why identifying the office in which someone acts matters. [Delegated authority and company towns](../wiki/society/company-government.md) · [Starbase city officials](https://www.starbase.texas.gov/city-commission-and-staff) · [Outer Space Treaty, Articles VI and VIII](https://treaties.un.org/doc/Publication/UNTS/Volume%20610/volume-610-I-8843-English.pdf)
- Count events after the evidence cutoff and through the stated deadline, even if the habitat later closes or the authority changes hands. The two milestones may occur at different sites, provided the site exercising civil authority also meets the residence test. Resolve a negative from sufficient coverage of candidate habitats and their governing arrangements. Material gaps leave the pair `unresolved`.

## Medium term

### 2051 — A private habitat becomes a primary home

- **Inherited path**: `index`
- **Question**: Has someone completed a qualifying year of residence?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `resident-by-2051` | Someone makes a privately operated habitat their primary home for a full year | 20% | 20% | `low` | `pending` | `active` |
| `no-resident-by-2051` | No qualifying year of residence | 80% | 80% | `low` | `pending` | `active` |

- **`resident-by-2051`**: One site and one resident suffice. A wealthy household or a sponsor seeking experienced on-site staff could cover a berth and a return trip well before a self-sufficient settlement exists.
- **`no-resident-by-2051`**: Current buyers commission visits. Keeping successive crews healthy, supplied and insured already requires repeated spending. A rotation lets a sponsor buy the same work without promising an ongoing home. The 20% is a subjective allowance for a change in what buyers fund over 25 years. The [commercial services forecast](./commercial-space-services.md) measures a paid visit and revenue separately.
- **Validation & revision signals**: Look for renewable residential terms, actual stays, medical cover, return seats and the right to remain after an assignment. For a household using the habitat as its home, check how long independent life support can last after the loss of the primary operator and who can restore services or evacuate the household before that time expires. [Migration contracts and exit rights](../wiki/society/migration-contracts-and-resident-rights.md)

## Long term

### 2076 — Public authority after early residence

- **Inherited path**: `resident-by-2051`
- **Question**: Has any qualifying company set and applied a public rule by the deadline?
- **Deadline**: `2076-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `company-rule-after-residence` | A company applies delegated public authority to a resident outside its workforce | 30% | 6% | `low` | `pending` | `active` |
| `no-company-rule-after-residence` | No company exercises the specified power | 70% | 14% | `low` | `pending` | `active` |

- **`company-rule-after-residence`**: A public sponsor could delegate levy-setting to the operator responsible for common life-support costs. An early household gives time for other employers, nonemployee residents and disputes to emerge.
- **`no-company-rule-after-residence`**: A state or a resident council could set the charges itself. Norway's Longyearbyen gradually acquired families and a public council after decades of dependence on a mining company. A single historical case identifies an alternative without supplying a frequency. [Company-town precedents](../wiki/society/company-government.md) · [Norwegian government white paper, section 2.3](https://www.regjeringen.no/en/documents/meld.-st.-32-20152016/id2499962/?ch=2)
- **Validation & revision signals**: Check who can change the rule, whether a nonemployee is bound, and where the affected resident can appeal.

### 2076 — Public authority after a late start

- **Inherited path**: `no-resident-by-2051`
- **Question**: Has a later qualifying settlement seen a company set and apply a public rule by the deadline?
- **Deadline**: `2076-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `company-rule-after-delay` | A company applies delegated public authority to a resident outside its workforce | 5% | 4% | `low` | `pending` | `active` |
| `no-company-rule-after-delay` | No company exercises the specified power | 95% | 76% | `low` | `pending` | `active` |

- **`company-rule-after-delay`**: A new concession could fund both homes and local administration from the outset. A company would still have to exercise the power after the habitat met the residence test.
- **`no-company-rule-after-delay`**: The 25 years remaining must accommodate both milestones. Continuing automation, rotation or direct public administration can occupy that whole period.
- **Validation & revision signals**: Look for funded homes, an enacted delegation and an actual decision. Trace who takes over essential services if the operator fails. [Resident-run institutions](../wiki/society/community-led-settlement.md) · [Unresolved checks](../open-questions.md)

## Interpretation and revision

With these subjective weights the chance of the specified exercise of public authority by 2076 is 20% × 30% + 80% × 5% = **10%**. The denominator includes futures with no settlement. Informal control over a resident's life, resident-led government and international recognition each need different evidence. There is no historical off-Earth sample against which to calibrate these priors. [Conditional and joint probabilities](../wiki/concepts/conditional-and-joint-probability.md)

Since 2017 covered seafarers facing abandonment have had direct claims on financial security for essentials and repatriation. Public regulators in California kept the Sativa water system in service under temporary management before permanent ownership transferred. At the ISS, the replacement for a leaking Soyuz docked about 73 days after detection, with the station still operating. A household relying on an exit guarantee needs a claim that covers its members, usable supplies through pickup and seats it can actually board. A sponsor or council that can appoint a funded on-site operator may instead keep some or all households safely in place while ownership and disputes are settled. Such authority to keep services running can make long leases viable. Evidence of a rule governing a nonemployee's right to stay still comes from the public instrument and a documented decision. [Financial guarantees, interim operation and alternative transport](../wiki/society/migration-contracts-and-resident-rights.md)

## Revision history

- `2026-11-30` Restated the joint residence-and-authority condition after a delayed first residence. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- `2026-11-28` Added a way to check whether independently controlled reserves cover a handover or evacuation after operator failure. Retained the estimates because the cases show how to verify arrangements without establishing their prevalence in off-Earth residence. [Resident service continuity session](../sessions/2026-11-28-resident-service-continuity.md)

- `2026-11-28` Reviewed all three forks against the withdrawal and transport evidence and retained their estimates. [Stress test](../sessions/2026-11-28-space-exploration-stress-test.md)

- `2026-11-28` Opened this tree in response to the user's commercial-empire hypothesis. Our thresholds, dates and probabilities are analytical choices. The Starmind licence already enters the [orbital computing evidence](../wiki/tech/orbital-data-centers.md). It supplies no observation of residents or of delegated civil power. [Session record](../sessions/2026-11-28-company-government.md)
