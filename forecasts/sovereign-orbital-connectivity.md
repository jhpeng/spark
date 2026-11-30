---
title: "European public satellite connectivity"
id: "sovereign-orbital-connectivity"
period: "2026-11-28/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-30"
lifecycle: "active"
---

# European public satellite connectivity

A public agency responding to a flood can reserve satellite bandwidth without owning a spacecraft. Will Europe buy and keep that capacity collectively, and will it share it with partners outside the EU? The user requested a 25-year political and economic forecast. We chose European civil users as a case with an observable starting point, and assigned the thresholds and probabilities here. [Common baseline](./index.md) · [State-funded space industry](../wiki/society/state-funded-space-industry.md)

[Annual to year 5](#near-term) · [Every five years to year 25](#medium-term)

## Tree overview

The estimates are subjective. Across all paths, the chance of a follow-on delivery in 2037–2041 is 60% × 80% + 40% × 50% = **68%**. For 2050–2051 we use the same weights for histories with the same 2041 result. The chance of recurring access on both sides of the EU border is 68% × 70% + 32% × 35% = **58.8%**. A further **24.8%** has recurring EU use without a recurring external partner and **16.4%** lacks recurring EU use. These figures show the effect of the assumed procurement and access decisions.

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
    ├── 2041 · A new public order delivers civil service: funded-late (50% | path 20%) [pending]
    │   ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-funded-late (70% | path 14%) [pending]
    │   │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-funded-late (40% | path 5.6%) [pending] *
    │   │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-funded-late (60% | path 8.4%) [pending] *
    │   ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-funded-late (20% | path 4%) [pending] *
    │   └── 2051 · No EU member uses the service in both years: no-member-use-funded-late (10% | path 2%) [pending] *
    └── 2041 · No qualifying follow-on delivery by 2041: unfunded-late (50% | path 20%) [pending]
        ├── 2051 · An EU member and an external partner both use the service in both years: cross-border-unfunded-late (35% | path 7%) [pending]
        │   ├── 2051 · A recurring external user receives reserved capacity during a real emergency: external-crisis-unfunded-late (25% | path 1.75%) [pending] *
        │   └── 2051 · No qualifying emergency draw by a recurring external user: no-external-crisis-unfunded-late (75% | path 5.25%) [pending] *
        ├── 2051 · An EU member uses the service in both years without a recurring external partner: member-use-unfunded-late (35% | path 7%) [pending] *
        └── 2051 · No EU member uses the service in both years: no-member-use-unfunded-late (30% | path 6%) [pending] *
```

A partner can use the service in ordinary operations in both years and face no emergency. That history belongs in the no-draw branch even if its terminals and reserve allocation were ready. The 21.84% measures recurring cross-border use together with an actual draw. Estimating performance during emergencies would require counting eligible emergencies as the denominator.

Among recurring cross-border histories, those with a 2041 follow-on order carry 47.6% of all paths and those without carry 11.2%. We assign conditional crisis draws of 40% and 25% respectively. A later restart can leave less time to train staff, reserve capacity and equip terminals. These estimates combine readiness with the chance of a qualifying emergency. There is no observed frequency with which to calibrate them. Recurring cross-border service with a crisis draw therefore totals 47.6% × 40% + 11.2% × 25% = **21.84%**.

A delay in first civil use can be recovered with later appropriations. If its 2031 probability falls from 60% to 40%, holding the later conditional weights fixed gives 62% for a funded delivery in 2037–2041 and 56.7% for recurring EU and external use in 2050–2051. By contrast, halving the assumed chances of a crisis draw on both recurring-use histories cuts the joint estimate from 21.84% to 10.92%. For an external civil user the more informative records are the actual emergency, an applicable allocation and an accepted connection. A government can finance replacement satellites for security and still ration their bandwidth during a flood. [Eligibility, the crisis reserve and replacement demand](../wiki/society/pooled-satellite-connectivity.md)

## Observations at the evidence cutoff

- On 10 March 2026 the EU Agency for the Space Programme (EUSPA) reported that Cyprus had used Greek satellite capacity via GOVSATCOM, the EU hub pooling existing capacity from five states. Later in March the EU signed agreements allowing Norway and Iceland to join GOVSATCOM and IRIS². This identifies a real cross-border delivery and an agreed route for external partners to participate. [Pooled bandwidth and partner eligibility](../wiki/society/pooled-satellite-connectivity.md) · [EUSPA service report](https://www.euspa.europa.eu/pressroom/press-releases/cyprus-completes-first-operational-use-eu-govsatcom-hub-services-marking) · [March participation agreements](https://www.eeas.europa.eu/delegations/iceland/eu-boosts-space-cooperation-norway-and-iceland-secure-connectivity-agreement_en)
- The Commission signed the initial 12-year IRIS² concession in December 2024. Its August 2026 implementation agreement with SpaceRISE envisages 330 satellites in higher low Earth orbit and 18 in medium Earth orbit, with first launches in 2029 and initial services from 2030. EUSPA identifies €656 million committed by Poland and €500 million by Hungary, alongside future EU budget resources. Releasing those funds, accepting spacecraft and accrediting a terminal are distinct steps. [Implementation agreement and timetable](https://eu-space.europa.eu/news/observer-how-european-union-accelerating-and-reinforcing-iris2) · [Concession and national commitments](https://www.euspa.europa.eu/newsroom-events/news/commission-accelerates-iris2-deployment-enhanced-security-and-expanded)
- Eutelsat reported €297 million of low-orbit revenue for the year ended June 2026. Its planned IRIS² investment for 2027–2034 totals €3.39 billion across shared and commercial infrastructure. The revenue was earned on its existing business. The investment is a company projection. Other operators compete for the same civilian budgets. Maersk signed with Starlink in 2023 for a rollout to more than 330 owned vessels, and Hapag-Lloyd subsequently reported actual shipboard use in its 2025 annual report. These records identify an end use and a rival supplier. Future sales margins, renewal prices and replacement costs remain open. [Eutelsat results](https://www.eutelsat.com/media-press/media-centre/news/full-year-2025-26-results) · [Eutelsat annual filing, p. 22](https://www.eutelsat.com/system/files/2026-10/DOC_Group_URD-Eutelsat-2025-26_EN_261025.pdf) · [Maersk order](https://www.maersk.com/news/articles/2023/10/12/maersk-signs-deal-with-starlink-for-its-ocean-fleet) · [Hapag-Lloyd annual report, p. 133](https://www.hapag-lloyd.com/content/dam/website/downloads/ir/HLAG_FY_2025_EN.pdf)

- The GOVSATCOM implementing decision as consolidated in June 2025 requires contracted or agreed resources in the common pool to include a crisis reserve. The August 2026 IRIS² deployment agreement includes dedicated capacity for defence, security and emergency services. Security demand can sustain a network budget while the allocation record determines which civil users actually receive scarce capacity. [Crisis reserve and evidence of access](../wiki/society/pooled-satellite-connectivity.md) · [GOVSATCOM sharing and prioritisation rules](https://eur-lex.europa.eu/eli/dec_impl/2023/1055/2025-06-28/eng) · [IRIS² implementation agreement](https://eu-space.europa.eu/news/observer-how-european-union-accelerating-and-reinforcing-iris2)

## What counts

1. **First civil use by the end of 2031.** During 2027–2031 at least one EU member state's civilian public authority uses a governmental connectivity service carried by an operational spacecraft deployed for IRIS². Count routine duty or a real emergency. A demonstration, accreditation alone, or continued use of the older GOVSATCOM pool alone leaves this milestone unmet. There is no requirement to finish all 348 spacecraft.
2. **A funded follow-on delivers service by the end of 2041.** An EU institution or participating government commits fresh public money beyond the original concession obligations to continued operations of IRIS² or its EU-governed successor, and an EU country's civil authority takes delivery under that commitment in 2037–2041. An exercised option covering additional service can qualify. Identify the order, end user and service dates. A supplier change is allowed. The original award and unexercised options cannot establish a renewal.
3. **Which civil users return in both 2050 and 2051?** Count at least one operational use in each calendar year by civil authorities of the same country under the EU programme. Spacecraft deployed for IRIS² or its successor must carry the traffic. Classify countries by EU membership or external partner status in both years. First check for one EU member and one participating nonmember both passing the test. Otherwise distinguish at least one recurring EU member from no recurring EU member. Private retail subscriptions and purchases on national networks outside the EU programme remain meaningful alternatives. A regional network can serve both groups even if one public budget pays.
4. **An external partner draws on crisis capacity.** Where both a member and an external partner used the service in both 2050 and 2051, did a recurring external country’s civilian authority receive service from a formally designated EU programme crisis reserve or successor allocation during a named real emergency in either year? Record ordinary priority and exercises separately. Require an operations or acceptance record linking the incident, external user and reserve allocation. Confidential records that could change the answer leave the fork `unresolved`.
5. Resolve from service reports, user or procurement acceptance and budget or audit records. An anonymised report with no user country or no indication of the satellite capacity used can leave the fork `unresolved`. Evidence establishing the complement is required to score a missed milestone.

## Near term

### 2031 — First civil delivery from IRIS²

- **Inherited path**: `index`
- **Question**: Will a member state's civil authority use the new capacity during operations?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `civil-use` | An EU civil authority uses an IRIS² spacecraft | 60% | 60% | `low` | `pending` | `active` |
| `civil-delay` | No qualifying civil use by 2031 | 40% | 40% | `low` | `pending` | `active` |

- **`civil-use`**: The 2030 initial-service target leaves roughly one extra year, and a public-service hub and national customers already exist.
- **`civil-delay`**: Separate launch, ground and approval schedules can slip. The existing pool lets public users keep working during delays.
- **Validation & revision signals**: Check commissioning, operational accreditation and the end user's record of an actual link.

## Medium term

### 2041 — Renewal after early civil use

- **Inherited path**: `civil-use`
- **Question**: Will new public money deliver service beyond the initial concession obligations in 2037–2041?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `funded-early` | A new public order delivers civil service | 80% | 48% | `low` | `pending` | `active` |
| `unfunded-early` | No qualifying follow-on delivery by 2041 | 20% | 12% | `low` | `pending` | `active` |

- **`funded-early`**: Live terminals and trained staff give budget holders a reason to fund continuity.
- **`unfunded-early`**: Commercial substitutes or priority disputes can redirect budgets even after successful use.
- **Validation & revision signals**: Compare exercised orders with the original obligations and check that a civil user took delivery within the window.

### 2041 — Follow-on purchases after a delay

- **Inherited path**: `civil-delay`
- **Question**: Will new public money deliver service beyond the initial concession obligations in 2037–2041?
- **Deadline**: `2041-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `funded-late` | A new public order delivers civil service | 50% | 20% | `low` | `pending` | `active` |
| `unfunded-late` | No qualifying follow-on delivery by 2041 | 50% | 20% | `low` | `pending` | `active` |

- **`funded-late`**: The next decade leaves time to deliver a smaller system and earn a follow-on purchase. Governments may value collective control during crises.
- **`unfunded-late`**: Delayed capital spending can exhaust the budget for operations. A common purchasing hub buying older capacity could serve urgent demand.
- **Validation & revision signals**: Compare exercised orders with the original obligations and check that a civil user took delivery within the window.

### 2051 — Partner access after early use and renewal

- **Inherited path**: `funded-early`
- **Question**: Which countries' civil authorities use the EU-governed service in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-early` | An EU member and an external partner both use the service in both years | 70% | 33.6% | `very-low` | `pending` | `active` |
| `member-use-funded-early` | An EU member uses the service in both years without a recurring external partner | 20% | 9.6% | `very-low` | `pending` | `active` |
| `no-member-use-funded-early` | No EU member uses the service in both years | 10% | 4.8% | `very-low` | `pending` | `active` |

- **`cross-border-funded-early`**: A follow-on order keeps operators, ground access and partner arrangements in place. A nonmember can benefit without building its own fleet.
- **`member-use-funded-early`**: A member can keep using the system even if priorities or terminal costs discourage annual use by partners.
- **`no-member-use-funded-early`**: Replacement can still fail or civil authorities may shift to other networks even after one successful renewal.
- **Validation & revision signals**: Check eligibility, civil service receipts by country in each year and funded replacement capacity. Count a standing access agreement only when it is used.

### 2051 — Partner access after early use and a missed renewal milestone

- **Inherited path**: `unfunded-early`
- **Question**: Which countries' civil authorities use the EU-governed service in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-early` | An EU member and an external partner both use the service in both years | 35% | 4.2% | `very-low` | `pending` | `active` |
| `member-use-unfunded-early` | An EU member uses the service in both years without a recurring external partner | 35% | 4.2% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-early` | No EU member uses the service in both years | 30% | 3.6% | `very-low` | `pending` | `active` |

- **`cross-border-unfunded-early`**: Ten further years leave time for a smaller common service to attract both an EU member and an external partner.
- **`member-use-unfunded-early`**: A narrower restart can reserve capacity for member states or sell to external users only occasionally.
- **`no-member-use-unfunded-early`**: Persistent gaps in operating or replacement budgets make national or private alternatives more attractive.
- **Validation & revision signals**: Check eligibility, civil service receipts by country in each year and funded replacement capacity. Count a standing access agreement only when it is used.

### 2051 — Partner access after delayed use and a follow-on delivery

- **Inherited path**: `funded-late`
- **Question**: Which countries' civil authorities use the EU-governed service in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-late` | An EU member and an external partner both use the service in both years | 70% | 14% | `very-low` | `pending` | `active` |
| `member-use-funded-late` | An EU member uses the service in both years without a recurring external partner | 20% | 4% | `very-low` | `pending` | `active` |
| `no-member-use-funded-late` | No EU member uses the service in both years | 10% | 2% | `very-low` | `pending` | `active` |

- **`cross-border-funded-late`**: A follow-on order keeps operators, ground access and partner arrangements in place. A nonmember can benefit without building its own fleet.
- **`member-use-funded-late`**: A member can keep using the system even if priorities or terminal costs discourage annual use by partners.
- **`no-member-use-funded-late`**: Replacement can still fail or civil authorities may shift to other networks even after one successful renewal.
- **Validation & revision signals**: Check eligibility, civil service receipts by country in each year and funded replacement capacity. Count a standing access agreement only when it is used.

### 2051 — Partner access after delay and a missed renewal milestone

- **Inherited path**: `unfunded-late`
- **Question**: Which countries' civil authorities use the EU-governed service in both 2050 and 2051?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-late` | An EU member and an external partner both use the service in both years | 35% | 7% | `very-low` | `pending` | `active` |
| `member-use-unfunded-late` | An EU member uses the service in both years without a recurring external partner | 35% | 7% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-late` | No EU member uses the service in both years | 30% | 6% | `very-low` | `pending` | `active` |

- **`cross-border-unfunded-late`**: Ten further years leave time for a smaller common service to attract both an EU member and an external partner.
- **`member-use-unfunded-late`**: A narrower restart can reserve capacity for member states or sell to external users only occasionally.
- **`no-member-use-unfunded-late`**: Persistent gaps in operating or replacement budgets make national or private alternatives more attractive.
- **Validation & revision signals**: Check eligibility, civil service receipts by country in each year and funded replacement capacity. Count a standing access agreement only when it is used.

### 2051 — External crisis access after early use and a renewal

- **Inherited path**: `cross-border-funded-early`
- **Question**: Did a recurring external civil user draw on reserved capacity during a named emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-early` | A recurring external user receives reserved capacity during a real emergency | 40% | 13.44% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-early` | No qualifying emergency draw by a recurring external user | 60% | 20.16% | `very-low` | `pending` | `active` |

- **`external-crisis-funded-early`**: Follow-on funding can sustain trained external users and a reserve they can activate in a qualifying emergency.
- **`no-external-crisis-funded-early`**: Recurring users can rely on routine allocations or a national network during a crisis.
- **Validation & revision signals**: In 2046 inspect eligibility and priority for partner authorities. By 2051 match a reserve activation to delivered service.

### 2051 — External crisis access after early use and a missed renewal

- **Inherited path**: `cross-border-unfunded-early`
- **Question**: Did a recurring external civil user draw on reserved capacity during a named emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-early` | A recurring external user receives reserved capacity during a real emergency | 25% | 1.05% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-early` | No qualifying emergency draw by a recurring external user | 75% | 3.15% | `very-low` | `pending` | `active` |

- **`external-crisis-unfunded-early`**: A later restart can still give an external emergency authority access when it needs more capacity.
- **`no-external-crisis-unfunded-early`**: A restarted service could cover routine duty, or no qualifying emergency may occur during those two years.
- **Validation & revision signals**: In 2046 inspect eligibility and priority for partner authorities. By 2051 match a reserve activation to delivered service.

### 2051 — External crisis access after delayed use and a renewal

- **Inherited path**: `cross-border-funded-late`
- **Question**: Did a recurring external civil user draw on reserved capacity during a named emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-late` | A recurring external user receives reserved capacity during a real emergency | 40% | 5.6% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-late` | No qualifying emergency draw by a recurring external user | 60% | 8.4% | `very-low` | `pending` | `active` |

- **`external-crisis-funded-late`**: Follow-on funding can sustain trained external users and a reserve they can activate in a qualifying emergency.
- **`no-external-crisis-funded-late`**: Recurring users can rely on routine allocations or a national network during a crisis.
- **Validation & revision signals**: In 2046 inspect eligibility and priority for partner authorities. By 2051 match a reserve activation to delivered service.

### 2051 — External crisis access after delayed use and a missed renewal

- **Inherited path**: `cross-border-unfunded-late`
- **Question**: Did a recurring external civil user draw on reserved capacity during a named emergency?
- **Deadline**: `2051-12-31` · **Evidence cutoff**: `2026-11-28`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-late` | A recurring external user receives reserved capacity during a real emergency | 25% | 1.75% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-late` | No qualifying emergency draw by a recurring external user | 75% | 5.25% | `very-low` | `pending` | `active` |

- **`external-crisis-unfunded-late`**: A later restart can still give an external emergency authority access when it needs more capacity.
- **`no-external-crisis-unfunded-late`**: A restarted service could cover routine duty, or no qualifying emergency may occur during those two years.
- **Validation & revision signals**: In 2046 inspect eligibility and priority for partner authorities. By 2051 match a reserve activation to delivered service.

## Checks and dependencies

In 2029–2031 watch first launches, ground-terminal accreditation and the first civil service receipt separately. In 2036 identify obligations remaining under the original concession. In 2046 compare replacement orders and civil usage by country, including access when other users have priority. A country can buy resilient service nationally if a pooled network offers poor availability or limited eligibility. Satellite revenue can also grow without an EU order if providers find other customers.

**Replacement check.** At the planned 330-satellite higher-LEO fleet size, an illustrative mean service life of five to ten years would require about 33–66 replacements annually in a mature staggered fleet (330 divided by lifetime). The range is an assumption, not a measured IRIS² lifetime. A synchronized first generation could concentrate launches in fewer years. Check actual retirement ages, production slots, launch batches and who finances replacement. The access estimates do not assume either a particular fleet size in 2051 or profitable consumer broadband. [Fleet replacement and financing](../wiki/society/pooled-satellite-connectivity.md) · [Planned spacecraft count](https://eu-space.europa.eu/news/observer-how-european-union-accelerating-and-reinforcing-iris2) · [Physical constraints](../canon/laws.md) · [Open questions on buyers and cost recovery](../open-questions.md)

## Revision history

- `2026-11-30` Distinguished a reserve draw from readiness and identified the payer of the follow-on order. [Revision record](../sessions/2026-11-30-forecast-paths.md)

- **2026-11-28** Initial forecast of civil use, public renewal and recurring access for external partners. [Session record](../sessions/2026-11-28-space-events-to-2051.md)
- **2026-11-28** Retained first-use, renewal and cross-border weights. Added actual crisis-reserve access under all four recurring cross-border histories. [Reassessment](../sessions/2026-11-28-space-exploration-reassessment.md)

- **2026-11-28** Audited both funding histories, all recurring-use outcomes and crisis draws against the concession and partner access rules. Retained weights and added deployment and emergency-allocation sensitivities. [Session](../sessions/2026-11-28-space-exploration-stress-test.md)
