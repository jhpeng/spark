---
title: "European public satellite connectivity"
id: "sovereign-orbital-connectivity"
period: "2026-11-28/2051-12-31"
evidence_cutoff: "2026-12-10"
updated: "2026-12-10"
lifecycle: "active"
---

# European public satellite connectivity

A public agency responding to a flood can reserve satellite bandwidth without owning a spacecraft. Will Europe buy and keep that capacity collectively, and will it share it with partners outside the EU? The user requested a 25-year political and economic forecast. We chose European civil users as a case with an observable starting point, and assigned the thresholds and probabilities here. [Common baseline](./index.md) · [State-funded space industry](../wiki/society/state-funded-space-industry.md)

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term)

## Tree overview

We estimate a **60%** chance that a member state’s civil authority uses an operational IRIS² spacecraft by the end of 2031. If that window closes without a qualifying delivery, the chance of first use by the end of 2036 is **60% conditional on the miss**. This makes first use by 2036 an **84%** prospect across all histories (60% + 40% × 60%). The estimates are judgments. The user selected civil service as the question.

```text
2026 baseline (index)
├── 2031 · An EU civil authority uses an IRIS² spacecraft: civil-use (60% | path 60%) [pending]
│   ├── 2041 · A new public order delivers civil service: funded-early (80% | path 48%) [pending]
│   │   ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-funded-early (70% | path 33.6%) [pending]
│   │   │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-funded-early (40% | path 13.44%) [pending] *
│   │   │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-funded-early (60% | path 20.16%) [pending] *
│   │   ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-funded-early (20% | path 9.6%) [pending] *
│   │   └── 2051 · No EU member uses the service in both years: no-member-use-funded-early (10% | path 4.8%) [pending] *
│   └── 2041 · No qualifying follow-on delivery by 2041: unfunded-early (20% | path 12%) [pending]
│       ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-unfunded-early (35% | path 4.2%) [pending]
│       │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-unfunded-early (25% | path 1.05%) [pending] *
│       │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-unfunded-early (75% | path 3.15%) [pending] *
│       ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-unfunded-early (35% | path 4.2%) [pending] *
│       └── 2051 · No EU member uses the service in both years: no-member-use-unfunded-early (30% | path 3.6%) [pending] *
└── 2031 · No qualifying civil use by 2031: civil-delay (40% | path 40%) [pending]
    ├── 2036 · First qualifying civil use during 2032–2036: civil-recovery-2036 (60% | path 24%) [pending]
    │   ├── 2041 · A new public order delivers civil service: funded-recovered (70% | path 16.8%) [pending]
    │   │   ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-funded-recovered (70% | path 11.76%) [pending]
    │   │   │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-funded-recovered (40% | path 4.704%) [pending] *
    │   │   │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-funded-recovered (60% | path 7.056%) [pending] *
    │   │   ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-funded-recovered (20% | path 3.36%) [pending] *
    │   │   └── 2051 · No EU member uses the service in both years: no-member-use-funded-recovered (10% | path 1.68%) [pending] *
    │   └── 2041 · No qualifying follow-on delivery by 2041: unfunded-recovered (30% | path 7.2%) [pending]
    │       ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-unfunded-recovered (35% | path 2.52%) [pending]
    │       │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-unfunded-recovered (25% | path 0.63%) [pending] *
    │       │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-unfunded-recovered (75% | path 1.89%) [pending] *
    │       ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-unfunded-recovered (35% | path 2.52%) [pending] *
    │       └── 2051 · No EU member uses the service in both years: no-member-use-unfunded-recovered (30% | path 2.16%) [pending] *
    └── 2036 · No qualifying civil use by the end of 2036: civil-delay-2036 (40% | path 16%) [pending]
        ├── 2041 · A new public order delivers civil service: funded-still-delayed (25% | path 4%) [pending]
        │   ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-funded-still-delayed (70% | path 2.8%) [pending]
        │   │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-funded-still-delayed (40% | path 1.12%) [pending] *
        │   │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-funded-still-delayed (60% | path 1.68%) [pending] *
        │   ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-funded-still-delayed (20% | path 0.8%) [pending] *
        │   └── 2051 · No EU member uses the service in both years: no-member-use-funded-still-delayed (10% | path 0.4%) [pending] *
        └── 2041 · No qualifying follow-on delivery by 2041: unfunded-still-delayed (75% | path 12%) [pending]
            ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-unfunded-still-delayed (35% | path 4.2%) [pending]
            │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-unfunded-still-delayed (25% | path 1.05%) [pending] *
            │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-unfunded-still-delayed (75% | path 3.15%) [pending] *
            ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-unfunded-still-delayed (35% | path 4.2%) [pending] *
            └── 2051 · No EU member uses the service in both years: no-member-use-unfunded-still-delayed (30% | path 3.6%) [pending] *
```

### What changes after a delay?

Across all histories, an EU public follow-on order delivers in 2037–2041 with **68.8%** probability. Early users contribute 0.60 × 0.80 = 0.48. Recovered users contribute 0.40 × 0.60 × 0.70 = 0.168. The remaining histories contribute 0.40 × 0.40 × 0.25 = 0.04. The three contributions sum to 0.688, up from 0.68. For the cohort missing 2031 the 2041 estimate is now 52% (0.60 × 0.70 + 0.40 × 0.25), previously 50%. The small change in that average hides a 45-point difference between the two new branches. [Conditional probability](../wiki/concepts/conditional-and-joint-probability.md)

| Outcome across all paths | Calculation under the new weights | Previous | Current |
|---|---|---:|---:|
| Follow-on purchase delivers | 0.48 + 0.168 + 0.04 | 68% | 68.8% |
| Recurring member and external use | 0.688 × 0.70 + 0.312 × 0.35 | 58.8% | 59.08% |
| Recurring member use only | 0.688 × 0.20 + 0.312 × 0.35 | 24.8% | 24.68% |
| No recurring member use | 0.688 × 0.10 + 0.312 × 0.30 | 16.4% | 16.24% |
| Recurring cross-border use and an external crisis draw | 0.688 × 0.70 × 0.40 + 0.312 × 0.35 × 0.25 | 21.84% | 21.994% |

The access categories sum to 100%. The crisis draw is a subset of recurring cross-border use. Its weight includes the chance of a qualifying emergency in either year. Assessing reliability **given** an emergency would require a different denominator. The decimals show the arithmetic of coarse judgments.

**Does early use matter beyond renewal?** The central estimate treats the 2041 funding outcome as sufficient for 2051 access. Among recurring cross-border users, it likewise transfers the crisis weights within each funding outcome. A funded late starter could still have fewer trained external users. To test this, on the 4% path with no use through 2036 followed by a purchase, vary cross-border use from 70% down to 50% and allocate the difference to recurring member-only use. This illustrative 20-point penalty keeps cross-border use above the 35% assumed after a missed purchase. At 50%, overall cross-border use falls to 58.28%, member-only use rises to 25.48%, and the joint crisis draw falls to 21.674%. The 70% cross-border average for funded histories alone cannot bound this small subgroup more narrowly than 0–100%: the subgroup’s entire 4% would fit inside either the 48.16% funded cross-border mass or the 20.64% funded mass without recurring cross-border use. These mathematical limits and the 50–70% scenario range answer different questions. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md) · [Conditional probability](../wiki/concepts/conditional-and-joint-probability.md)

**Sensitivity.** Holding the other conditional estimates fixed, lowering the commissioned share of genuine 2031 misses from one half to one quarter gives recovery of 50% and follow-on delivery of 67%. Lowering the recovered group's follow-on chance from 70% to 50% instead gives 64% overall. If early use falls from 60% to 40%, the new tree gives 63.2% for a follow-on delivery and 57.12% for recurring cross-border use. Halving the two conditional crisis-draw chances gives a joint draw of 10.997%. Each change tests one assumption at a time. [Conditional probability](../wiki/concepts/conditional-and-joint-probability.md)

## Observations at the evidence cutoff

- On 16 December 2024 the Commission announced a 12-year concession aiming for service by 2030. The August 2026 implementation agreement assigned operations and pilot-terminal work. Spain announced gateway selection on 30 November. On 1 December EUSPA described a 2029 first-launch plan and the existing hub as the future route to IRIS². These milestones precede acceptance by a civil user. [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md)
- By 10 March 2026 Cyprus had used older capacity supplied by Greece through GOVSATCOM. The pool received capacity from five member states. Agreements later that month made Norway and Iceland eligible partners. A working alternative matters to a buyer waiting for new capacity. Under the first pool term the crisis margin is zero and provider contracts exclude a crisis reserve. The general crisis-margin provision and IRIS² plans for emergency capacity each leave an actual future external draw to be established separately. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)
- The two 2015 European Data Relay System agreements shared a buyer and infrastructure. Sentinel service opened 21 calendar months after signing. First Columbus use came 2,507–2,523 days after signing. The Commission later confirmed a 2021 award and Sentinel downlink use. The relationship of that award to an original option remains open. These cases illustrate commissioning and budget sequences. A frequency estimate needs comparable entrants followed through cancellation, delivery or the observation cutoff. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md) · [Reference-class evidence](../wiki/concepts/reference-class-evidence.md)
- Eutelsat reported €297 million of low-orbit revenue in the year ended June 2026 and projected €3.39 billion of IRIS² investments across shared and commercial infrastructure for 2027–2034. Private subscriptions compete for civil customers. Maersk placed a fleet order and Hapag-Lloyd reported shipboard use. Those records leave renewal prices, margins and replacement funding open. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

## What counts

1. **First civil use.** For 2027–2031, and for 2032–2036 after a confirmed miss, match an EU member state's civil authority, the service date, routine duty or a real emergency, and carriage by operational IRIS² spacecraft in one delivery. A single confirmed route suffices. A later publication can establish the date of use. A flood authority and operator identifying the same commissioned IRIS² connection would qualify. Cyprus’s older Greek capacity establishes pooled use alone. A technical test establishes readiness even when it carries real imagery. An unidentified carrier on a mixed-capacity hub receipt leaves attribution unresolved. To score a miss, require a complete accounting across all eligible users and dates, or an authoritative programme-wide first-service date that excludes every qualifying use in the window. A single nonqualifying receipt and a gap in publication each leave the programme result open. [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md)
2. **A funded follow-on delivers.** On each of the three histories, match a fresh public obligation by an EU institution or participating government beyond the original concession to civil service accepted in 2037–2041 by an EU member state's authority on IRIS² or its EU-governed successor. Supplier changes and exercised options adding service can qualify. Identify the original scope, new money, covered service, customer and delivery date. An original obligation paid late can deliver first use while missing renewal. A qualifying new order could itself deliver first use after 2036. To establish a miss, an authoritative accounting covering all eligible buyers, obligations and in-window deliveries must establish that none met both tests, for example a final programme audit documenting only original-scope deliveries. An appropriation alone, a single failed order, or withheld acceptance records leave the overall result unresolved unless other evidence settles it. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md) · [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md)

3. **Which civil users return in both 2050 and 2051?** Count at least one operational use in each calendar year by civil authorities of the same country under the EU programme. Spacecraft deployed for IRIS² or its successor must carry the traffic. Classify countries by EU membership or external partner status in both years. First check for one EU member and one participating nonmember both passing the test. Otherwise distinguish at least one recurring EU member from no recurring EU member. Private retail subscriptions and purchases on national networks outside the EU programme remain meaningful alternatives. A regional network can serve both groups even if one public budget pays.
4. **An external partner draws on crisis capacity.** Where both a member and an external partner used the service in both 2050 and 2051, did a recurring external country’s civilian authority receive service from a formally designated EU programme crisis reserve or successor allocation during a named real emergency in either year? Record ordinary priority and exercises separately. Require an operations or acceptance record linking the incident, external user and reserve allocation. Confidential records that could change the answer leave the fork `unresolved`.
5. Resolve from service reports, user or procurement acceptance and budget or audit records. An anonymised report with no user country or no indication of the satellite capacity used can leave the fork `unresolved`. Evidence establishing the complement is required to score a missed milestone.

## Near term

### 2031 — First civil delivery from IRIS²

- **Inherited path**: `index`
- **Question**: Will a member state’s civil authority receive a qualifying service in this window?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `civil-use` | An EU civil authority uses an IRIS² spacecraft | 60% | 60% | `low` | `pending` | `active` |
| `civil-delay` | No qualifying civil use by 2031 | 40% | 40% | `low` | `pending` | `active` |

Retain 60/40. The first-use threshold needs one working route and one authorised user. The original 2030 service ambition, the operating hub and the November gateway selection favour that outcome. The December update still projected first launches for 2029 and progressive service thereafter. Neither selection nor an accredited pilot terminal establishes spacecraft acceptance or civil duty. The existing pool gives a user somewhere else to turn. These advances clarify the route without independently shortening its schedule. Revise on actual commissioning and a matched user receipt. [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md) · [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

## Medium term

### 2036 — First civil service after missing 2031

- **Inherited path**: `index` → `civil-delay`
- **Question**: Will a member state’s civil authority receive a qualifying service in this window?
- **Deadline**: `2036-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `civil-recovery-2036` | First qualifying civil use during 2032–2036 | 60% | 24% | `low` | `pending` | `active` |
| `civil-delay-2036` | No qualifying civil use by the end of 2036 | 40% | 16% | `low` | `pending` | `active` |

Among actual 2031 misses, assume half have at least one IRIS² spacecraft commissioned for the government service. In this half, assign 80% recovery in five years: an access approval, terminal, allocation or customer can finish while other vehicles remain in deployment. In the other half no such spacecraft is commissioned, including cases that also lack users or ground access. Assign 40% recovery because both usable capacity and an accepted civil delivery still have to follow. Thus 0.50 × 0.80 + 0.50 × 0.40 = 0.60. The equal split expresses ignorance of relative prevalence. A missing receipt alone cannot identify a true miss or its cause. The Sentinel relay took 176 days from a test image to service, while Columbus first used the same infrastructure nearly seven years after agreement. Those related cases illustrate distinct lags. They cannot supply these frequencies. Revise the partition from commissioning closeouts and the conditional rates from comparable cohorts followed from contract signature. [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md) · [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md) · [Reference-class evidence](../wiki/concepts/reference-class-evidence.md)

### 2041 — Follow-on delivery after early civil use

- **Inherited path**: `index` → `civil-use`
- **Question**: Will a new public obligation deliver civil service in 2037–2041?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `funded-early` | A new public order delivers civil service | 80% | 48% | `low` | `pending` | `active` |
| `unfunded-early` | No qualifying follow-on delivery by 2041 | 20% | 12% | `low` | `pending` | `active` |

Retain 80% given early use. A buyer relying on trained staff and working terminals has years to plan continuity. The remaining 20% allows for original obligations still meeting demand or competing capacity winning the budget. The Copernicus award illustrates continued procurement but its relationship to the original option is unknown. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md) · [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md)

### 2041 — Follow-on delivery after first use in 2032–2036

- **Inherited path**: `index` → `civil-delay` → `civil-recovery-2036`
- **Question**: Will a new public obligation deliver civil service in 2037–2041?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `funded-recovered` | A new public order delivers civil service | 70% | 16.8% | `low` | `pending` | `active` |
| `unfunded-recovered` | No qualifying follow-on delivery by 2041 | 30% | 7.2% | `low` | `pending` | `active` |

Assign 70% given recovery. A civil user now has a service worth maintaining, but may have less operating experience at the next budget decision. The remaining 30% covers new service still owed under the concession and a buyer keeping its established pooled supply. Check whether a signed order adds service, then match its delivery. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md) · [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md)

### 2041 — Follow-on delivery after no civil use through 2036

- **Inherited path**: `index` → `civil-delay` → `civil-delay-2036`
- **Question**: Will a new public obligation deliver civil service in 2037–2041?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `funded-still-delayed` | A new public order delivers civil service | 25% | 4% | `low` | `pending` | `active` |
| `unfunded-still-delayed` | No qualifying follow-on delivery by 2041 | 75% | 12% | `low` | `pending` | `active` |

Assign 25% after two missed use windows. A smaller EU-governed service or supplier change could still attract fresh money and deliver the first civil use during 2037–2041. Assign 75% to the complement: continuing delays, older pooled supply and delivery still owed under the original agreement can each keep a new order from qualifying. Track the first accepted connection and what paid for it. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md) · [Commissioning records](../wiki/tech/governmental-satellite-service-commissioning.md)

### 2051 — Partner access after early civil use with a follow-on delivery

- **Inherited path**: `index` → `civil-use` → `funded-early`
- **Question**: Which civil users recur in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-early` | An EU member and an external partner both use the service in both years | 70% | 33.6% | `very-low` | `pending` | `active` |
| `member-use-funded-early` | An EU member uses the service in both years without a recurring external partner | 20% | 9.6% | `very-low` | `pending` | `active` |
| `no-member-use-funded-early` | No EU member uses the service in both years | 10% | 4.8% | `very-low` | `pending` | `active` |

Given a delivered follow-on, operating capacity and repeated bookings support a returning partner (70%). Partner costs or priority disputes could leave recurring member use alone (20%). Replacement or demand could still lapse (10%). Check eligibility and dated receipts in both years. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — External crisis access after early civil use with a follow-on delivery

- **Inherited path**: `index` → `civil-use` → `funded-early` → `cross-border-funded-early`
- **Question**: Did a recurring external civil user receive a crisis allocation during an actual emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-early` | A recurring external user receives reserved capacity during a real emergency | 40% | 13.44% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-early` | No qualifying emergency draw by a recurring external user | 60% | 20.16% | `very-low` | `pending` | `active` |

With a 2041 delivery, continuity can support training and an eligible reserve. Given recurring cross-border use, assign 40% to a named emergency with actual delivery and 60% to other histories, including ordinary allocations and no emergency. Check the incident and activation together. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — Partner access after early civil use without a follow-on delivery

- **Inherited path**: `index` → `civil-use` → `unfunded-early`
- **Question**: Which civil users recur in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-early` | An EU member and an external partner both use the service in both years | 35% | 4.2% | `very-low` | `pending` | `active` |
| `member-use-unfunded-early` | An EU member uses the service in both years without a recurring external partner | 35% | 4.2% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-early` | No EU member uses the service in both years | 30% | 3.6% | `very-low` | `pending` | `active` |

Without a qualifying 2041 order, a later restart could serve both groups (35%) or focus on member demand (35%). Continued funding gaps or national substitutes could leave no recurring member (30%). Check replacement purchases and service receipts by country. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — External crisis access after early civil use without a follow-on delivery

- **Inherited path**: `index` → `civil-use` → `unfunded-early` → `cross-border-unfunded-early`
- **Question**: Did a recurring external civil user receive a crisis allocation during an actual emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-early` | A recurring external user receives reserved capacity during a real emergency | 25% | 1.05% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-early` | No qualifying emergency draw by a recurring external user | 75% | 3.15% | `very-low` | `pending` | `active` |

A later restart leaves less time to equip partners and establish a reserve. Given recurring cross-border use, assign 25% to a qualifying emergency delivery and 75% to other histories, including ordinary allocations and no emergency. Check the incident and activation together. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — Partner access after first use in 2032–2036 with a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-recovery-2036` → `funded-recovered`
- **Question**: Which civil users recur in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-recovered` | An EU member and an external partner both use the service in both years | 70% | 11.76% | `very-low` | `pending` | `active` |
| `member-use-funded-recovered` | An EU member uses the service in both years without a recurring external partner | 20% | 3.36% | `very-low` | `pending` | `active` |
| `no-member-use-funded-recovered` | No EU member uses the service in both years | 10% | 1.68% | `very-low` | `pending` | `active` |

Given a delivered follow-on, operating capacity and repeated bookings support a returning partner (70%). Partner costs or priority disputes could leave recurring member use alone (20%). Replacement or demand could still lapse (10%). Check eligibility and dated receipts in both years. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — External crisis access after first use in 2032–2036 with a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-recovery-2036` → `funded-recovered` → `cross-border-funded-recovered`
- **Question**: Did a recurring external civil user receive a crisis allocation during an actual emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-recovered` | A recurring external user receives reserved capacity during a real emergency | 40% | 4.704% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-recovered` | No qualifying emergency draw by a recurring external user | 60% | 7.056% | `very-low` | `pending` | `active` |

With a 2041 delivery, continuity can support training and an eligible reserve. Given recurring cross-border use, assign 40% to a named emergency with actual delivery and 60% to other histories, including ordinary allocations and no emergency. Check the incident and activation together. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — Partner access after first use in 2032–2036 without a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-recovery-2036` → `unfunded-recovered`
- **Question**: Which civil users recur in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-recovered` | An EU member and an external partner both use the service in both years | 35% | 2.52% | `very-low` | `pending` | `active` |
| `member-use-unfunded-recovered` | An EU member uses the service in both years without a recurring external partner | 35% | 2.52% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-recovered` | No EU member uses the service in both years | 30% | 2.16% | `very-low` | `pending` | `active` |

Without a qualifying 2041 order, a later restart could serve both groups (35%) or focus on member demand (35%). Continued funding gaps or national substitutes could leave no recurring member (30%). Check replacement purchases and service receipts by country. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — External crisis access after first use in 2032–2036 without a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-recovery-2036` → `unfunded-recovered` → `cross-border-unfunded-recovered`
- **Question**: Did a recurring external civil user receive a crisis allocation during an actual emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-recovered` | A recurring external user receives reserved capacity during a real emergency | 25% | 0.63% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-recovered` | No qualifying emergency draw by a recurring external user | 75% | 1.89% | `very-low` | `pending` | `active` |

A later restart leaves less time to equip partners and establish a reserve. Given recurring cross-border use, assign 25% to a qualifying emergency delivery and 75% to other histories, including ordinary allocations and no emergency. Check the incident and activation together. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — Partner access after no civil use through 2036 with a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-delay-2036` → `funded-still-delayed`
- **Question**: Which civil users recur in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-still-delayed` | An EU member and an external partner both use the service in both years | 70% | 2.8% | `very-low` | `pending` | `active` |
| `member-use-funded-still-delayed` | An EU member uses the service in both years without a recurring external partner | 20% | 0.8% | `very-low` | `pending` | `active` |
| `no-member-use-funded-still-delayed` | No EU member uses the service in both years | 10% | 0.4% | `very-low` | `pending` | `active` |

Given a delivered follow-on, operating capacity and repeated bookings support a returning partner (70%). Partner costs or priority disputes could leave recurring member use alone (20%). Replacement or demand could still lapse (10%). Check eligibility and dated receipts in both years. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — External crisis access after no civil use through 2036 with a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-delay-2036` → `funded-still-delayed` → `cross-border-funded-still-delayed`
- **Question**: Did a recurring external civil user receive a crisis allocation during an actual emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-still-delayed` | A recurring external user receives reserved capacity during a real emergency | 40% | 1.12% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-still-delayed` | No qualifying emergency draw by a recurring external user | 60% | 1.68% | `very-low` | `pending` | `active` |

With a 2041 delivery, continuity can support training and an eligible reserve. Given recurring cross-border use, assign 40% to a named emergency with actual delivery and 60% to other histories, including ordinary allocations and no emergency. Check the incident and activation together. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — Partner access after no civil use through 2036 without a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-delay-2036` → `unfunded-still-delayed`
- **Question**: Which civil users recur in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-still-delayed` | An EU member and an external partner both use the service in both years | 35% | 4.2% | `very-low` | `pending` | `active` |
| `member-use-unfunded-still-delayed` | An EU member uses the service in both years without a recurring external partner | 35% | 4.2% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-still-delayed` | No EU member uses the service in both years | 30% | 3.6% | `very-low` | `pending` | `active` |

Without a qualifying 2041 order, a later restart could serve both groups (35%) or focus on member demand (35%). Continued funding gaps or national substitutes could leave no recurring member (30%). Check replacement purchases and service receipts by country. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

### 2051 — External crisis access after no civil use through 2036 without a follow-on delivery

- **Inherited path**: `index` → `civil-delay` → `civil-delay-2036` → `unfunded-still-delayed` → `cross-border-unfunded-still-delayed`
- **Question**: Did a recurring external civil user receive a crisis allocation during an actual emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-12-10`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-still-delayed` | A recurring external user receives reserved capacity during a real emergency | 25% | 1.05% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-still-delayed` | No qualifying emergency draw by a recurring external user | 75% | 3.15% | `very-low` | `pending` | `active` |

A later restart leaves less time to equip partners and establish a reserve. Given recurring cross-border use, assign 25% to a qualifying emergency delivery and 75% to other histories, including ordinary allocations and no emergency. Check the incident and activation together. [Pooling and procurement records](../wiki/society/pooled-satellite-connectivity.md)

## Checks and dependencies

In 2029–2031 watch first launches, ground-terminal accreditation and the first civil service receipt separately. In 2036 identify obligations remaining under the original concession. In 2046 compare replacement orders and civil usage by country, including access when other users have priority. A country can buy resilient service nationally if a pooled network offers poor availability or limited eligibility. Satellite revenue can also grow without an EU order if providers find other customers.

**Replacement check.** At the planned 330-satellite higher-LEO fleet size, an illustrative mean service life of five to ten years would require about 33–66 replacements annually in a mature staggered fleet (330 divided by lifetime). The range is an assumption, not a measured IRIS² lifetime. A synchronized first generation could concentrate launches in fewer years. Check actual retirement ages, production slots, launch batches and who finances replacement. The access estimates do not assume either a particular fleet size in 2051 or profitable consumer broadband. [Fleet replacement and financing](../wiki/society/pooled-satellite-connectivity.md) · [Physical constraints](../canon/laws.md) · [Open questions on buyers and cost recovery](../open-questions.md)

## Revision history

**2026-12-10.** Retained the 2031 estimate and the early 2041 and 2051 conditionals. The new first-use rules specify how to establish an affirmative miss. The old 2031 delay led directly to a 50/50 purchase fork because it covered every degree of delay together. The new 2036 fork separates recovered and still-delayed histories and assigns separate 2041 estimates. The 2051 access and crisis criteria continue under each history. The table preserves the retired 28 November estimates (payer clarified on 30 November). Its IDs are outside active sums. Each 2041 successor inherits the corresponding 2036 result, each access successor its matching purchase, and each crisis successor its matching cross-border parent. [Session record](../sessions/2026-12-10-iris2-civil-service.md)

| Retired outcome and previous parent | Condition measured | Former conditional / path | Active successors |
|---|---|---:|---|
| `funded-late` ← `civil-delay` | A new public order delivers civil service | 50% / 20% | `funded-recovered`, `funded-still-delayed` |
| `unfunded-late` ← `civil-delay` | No qualifying follow-on delivery by 2041 | 50% / 20% | `unfunded-recovered`, `unfunded-still-delayed` |
| `cross-border-funded-late` ← `funded-late` | An EU member and an external partner both use the service in both years | 70% / 14% | `cross-border-funded-recovered`, `cross-border-funded-still-delayed` |
| `member-use-funded-late` ← `funded-late` | An EU member uses the service in both years without a recurring external partner | 20% / 4% | `member-use-funded-recovered`, `member-use-funded-still-delayed` |
| `no-member-use-funded-late` ← `funded-late` | No EU member uses the service in both years | 10% / 2% | `no-member-use-funded-recovered`, `no-member-use-funded-still-delayed` |
| `cross-border-unfunded-late` ← `unfunded-late` | An EU member and an external partner both use the service in both years | 35% / 7% | `cross-border-unfunded-recovered`, `cross-border-unfunded-still-delayed` |
| `member-use-unfunded-late` ← `unfunded-late` | An EU member uses the service in both years without a recurring external partner | 35% / 7% | `member-use-unfunded-recovered`, `member-use-unfunded-still-delayed` |
| `no-member-use-unfunded-late` ← `unfunded-late` | No EU member uses the service in both years | 30% / 6% | `no-member-use-unfunded-recovered`, `no-member-use-unfunded-still-delayed` |
| `external-crisis-funded-late` ← `cross-border-funded-late` | A recurring external user receives reserved capacity during a real emergency | 40% / 5.6% | `external-crisis-funded-recovered`, `external-crisis-funded-still-delayed` |
| `no-external-crisis-funded-late` ← `cross-border-funded-late` | No qualifying emergency draw by a recurring external user | 60% / 8.4% | `no-external-crisis-funded-recovered`, `no-external-crisis-funded-still-delayed` |
| `external-crisis-unfunded-late` ← `cross-border-unfunded-late` | A recurring external user receives reserved capacity during a real emergency | 25% / 1.75% | `external-crisis-unfunded-recovered`, `external-crisis-unfunded-still-delayed` |
| `no-external-crisis-unfunded-late` ← `cross-border-unfunded-late` | No qualifying emergency draw by a recurring external user | 75% / 5.25% | `no-external-crisis-unfunded-recovered`, `no-external-crisis-unfunded-still-delayed` |

- `2026-11-30` Distinguished a reserve draw from readiness and identified the payer of the follow-on order. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- **2026-11-28** Initial forecast of civil use, public renewal and recurring access for external partners. [Session record](../sessions/2026-11-28-space-events-to-2051.md)
- **2026-11-28** Retained first-use, renewal and cross-border weights. Added actual crisis-reserve access under all four recurring cross-border histories. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- **2026-11-28** Audited both funding histories, all recurring-use outcomes and crisis draws against the concession and partner access rules. Retained weights and added deployment and emergency-allocation sensitivities. [Session](../sessions/2026-11-28-space-exploration-stress-test.md)
