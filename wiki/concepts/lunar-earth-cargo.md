---
title: Lunar–Earth cargo and export production
kind: concept
era: null
status: draft
grounding: speculative
depends_on:
  - "[canon/laws](../../canon/laws.md)"
---

# Lunar–Earth cargo and export production

## Summary

If lunar industry is intended to serve customers on Earth's surface, affordable end-to-end delivery should be validated alongside pilot production, before committing to large export factories. Returning lunar material is demonstrated; routine, low-cost industrial freight is a separate engineering and economic claim. This branch explores a transport-led development path without assuming a particular lunar export commodity or launcher has already become competitive.

## Reasoning

### Branch `lunar-earth-export`

- **Assumptions:** a specified Earth customer or public purchaser values a lunar product enough to support its delivered cost; lunar production and a repeatable return service can meet quality, throughput, and reliability requirements; early development has funding.
- **Divergence:** production and return logistics are co-developed through small deliveries before major export capacity is built. The first integrated infrastructure may include cargo preparation and recovery services rather than a large refinery.
- **Actors and payers:** research agencies or equipment developers may buy initial sample, test-material, or failed-component returns. Later product customers, producers, freight operators, and investors can finance capacity against credible demand. Early scientific returns do not establish a bulk commodity market.
- **Dependencies:** known physics, feasible lunar production, suitable cargo handling, departure, navigation, reentry, and ground recovery. The initial outpost in [wiki/concepts/lunar-base-development](./lunar-base-development.md) is an optional support premise. No mature local-propellant industry, orbital depot, or accelerator is assumed.
- **Optional motive combinations:** explicitly adopt `state-funded-expansion` for public demonstrations, `ai-industrial-expansion` for its paying demand, or `earth-development-limits` for its policy and lifecycle conditions only when those mechanisms are needed. None is automatic; restrictions do not themselves make a returned physical product environmentally preferable.
- **Grounding:** `speculative` for economical, sustained industrial export. Small scientific returns establish reachability, not the full commercial service.
- **Consequences:** freight interfaces and demonstrated delivery costs can guide plant scale and product form. Insufficient volume, poor product economics, recovery overhead, or unreliable equipment can stop expansion even when individual returns succeed.

### A staged path

1. Establish repeatable small returns for independently funded science and equipment evaluation, using existing mission transport where practical.
2. Run pilot production and return representative products for Earth-side quality checks. Measure cost per accepted delivered kilogram, including containers, rejected output, and recovery.
3. Compare expanded rocket service, reusable transport where practical, and fixed electromagnetic launch infrastructure against credible traffic. Producers and carriers can invest together; public buyers may purchase initial capacity.
4. Expand export factories and freight capacity together once the complete delivery case supports them. Cargo preparation, standard containers, inspection, dispatch, and Earth-side recovery can precede a large refinery.

This order is a candidate, not a requirement to finish a giant launcher before any production exists. Cheap transport alone cannot identify a worthwhile product or create demand. Regolith, water, and oxygen useful locally in [wiki/tech/lunar-resource-utilization](../tech/lunar-resource-utilization.md) are not automatically attractive Earth imports.

### Candidate engineering

[wiki/tech/lunar-earth-cargo-system](../tech/lunar-earth-cargo-system.md) compares surface departure, transfer navigation, and Earth reentry and recovery, including rocket and fixed electromagnetic-launcher options. The export-development path does not assume either architecture has been validated.

## Validation

### Return capability and commercial service

Demonstrated returns, prototypes, and departure/arrival energy checks are collected in [wiki/tech/lunar-earth-cargo-system](../tech/lunar-earth-cargo-system.md). These engineering results cannot alone establish a sustained export market, freight price, or investment return.

### A named Earth buyer for helium-3

In September 2025 cryogenics manufacturer Bluefors announced an agreement with Interlune for up to 10,000 litres of helium-3 per year for 2028–2037. Dilution refrigeration supplies an end use even if fusion-power demand never develops. The announcement gives a ceiling. A guaranteed minimum, price, lunar-origin acceptance and repeat delivery remain to be established from contracts and receipts. The same supplier reported separating helium-3 from terrestrial helium in July 2026. Compare both sources at the buyer's specified purity and delivery point. A terrestrial sale would meet a customer's need while leaving lunar export economics untested. [Bluefors purchase announcement](https://bluefors.com/press-releases/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/) · [Interlune terrestrial demonstration](https://www.interlune.space/press-release/interlune-produces-pure-helium-3-from-domestic-helium-using-novel-cryogenic-technology)

In May 2025 Interlune named Maybell Quantum as another dilution refrigeration buyer and described thousands of litres for annual delivery in 2029–2035, without giving the price or specifying that its accepted gas must come from the Moon. The supplier also reported a three-litre lunar-origin agreement with the US Department of Energy with delivery on Earth by April 2029. A receipt for the latter would test a small lunar supply chain. A recurring bulk contract would also need published evidence of volume, accepted purity and origin, and price. [Maybell announcement](https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3) · [Interlune account of the DOE agreement](https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement)

**Feed throughput.** A 2024 analysis of Chang'e-5 material measured an average helium-4 volume of 0.1985 cm³ STP per gram of soil and a mean helium-3 to helium-4 ratio of 4.20 × 10⁻⁴. Multiplying gives about 0.083 litres STP of helium-3 per tonne. If a mine had that grade and the buyer's litres refer to the same gas conditions, 10,000 litres/year would require about **120,000 tonnes of feed at perfect recovery**, or **240,000 tonnes at an assumed 50% overall yield** from feed to accepted gas. After the latter losses each tonne yields about 0.042 accepted litres, which limits allowable processing cost per tonne once a buyer price and freight cost are known. The sample comes from one collection site. A deposit, its usable grade, and mining costs still require field and operating records. [Zhang et al., §3](https://doi.org/10.1016/j.epsl.2024.118725)

### Consistency and economic test

Checked [canon/laws](../../canon/laws.md), [canon/timeline](../../canon/timeline.md), motive entries, [wiki/tech/orbital-transportation-network](../tech/orbital-transportation-network.md), and its accelerator during [sessions/2026-11-19-lunar-bases-and-cargo](../../sessions/2026-11-19-lunar-bases-and-cargo.md). No approved route, export commodity, or deployment date conflicts. This branch neither relocates the existing orbital-accelerator draft nor assumes it is available, and it does not adopt the separate military branch.

No complete trajectory, trip duration, power and thermal budget, cargo survival rate, equipment lifetime, or shipping price has been established. Compare total production and delivery cost per accepted product with the customer's alternatives, including terrestrial production, recycling, and substitutes. Account for utilization, capital recovery, imported transport hardware, recovery losses, and sustained demand; low launch energy alone cannot settle that comparison.

## Consequences

- Return logistics can be an early research and commercial service with its own customers.
- Producer and carrier investments can proceed together rather than assuming either a complete industrial market or a complete low-cost route already exists.
- A lunar export site and an Earth-side recovery operation form one supply chain; optimizing only departure can misidentify the main cost.
- Viable local lunar supply, exports to orbital facilities, and exports to Earth's surface can coexist or diverge without replacing one another.

## Open questions

- For `lunar-earth-export`, which product, purchaser, delivered specification, and sustained volume justify the whole chain?
- Which [cargo system](../tech/lunar-earth-cargo-system.md) can deliver the cost, specifications, and reliability accepted by product customers?
- Who finances demonstrations and initial capacity, and what happens if product demand or public support ends?

These checks are tracked in [open-questions](../../open-questions.md).
