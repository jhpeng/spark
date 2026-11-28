---
title: Orbital data centers
kind: tech
era: null
status: draft
grounding: speculative
depends_on:
  - "[canon/laws](../../canon/laws.md)"
---

# Orbital data centers

## Summary

Orbital data centers combine computing hardware, power collection, heat rejection, and communications to serve paying customers on Earth from orbit. This candidate engineering architecture could provide early demand for space transport, assembly, and maintenance without first requiring a large off-world population. Competitive lifetime cost, scalable engineering, and a suitable workload have not been established for the proposed industrial scale.

## Reasoning

### Scope and branches

The physical accounting below applies wherever this architecture is considered; no branch assumes that it is deployed automatically. Large-scale deployment remains `speculative` in each of these conditional applications:

- `ai-industrial-expansion`: customers in [wiki/concepts/ai-driven-industrial-demand](../concepts/ai-driven-industrial-demand.md) purchase enough useful computing to justify orbital investment after terrestrial and local-device alternatives are compared.
- `earth-development-limits`: [wiki/concepts/earth-development-limits](../concepts/earth-development-limits.md) constrains additional terrestrial environmental loads while explicitly permitting qualifying off-world facilities. Policy must count Earth-side manufacturing, launch, replacement, and disposal rather than merely moving the operating address.
- `climate-adaptation-pressure`: the demand described in [wiki/concepts/climate-adaptation-pressure](../concepts/climate-adaptation-pressure.md) may include computing services, but adaptation needs do not by themselves establish an orbital advantage.
- `state-funded-expansion`: public procurement in [wiki/society/state-funded-space-industry](../society/state-funded-space-industry.md) could fund early services or research. Continuing subsidy and independent commercial demand are distinct possibilities.

These applications are optional combinations, not inherited premises across branches. `earth-centered-development`, discussed in [wiki/concepts/space-expansion-motives](../concepts/space-expansion-motives.md), remains possible if terrestrial efficiency, supply, or changed consumption removes the advantage.

### Customer and business case

Cloud operators or specialist providers would finance facilities using investment and customer contracts; governments could be early purchasers. Customers buy applications or useful compute, not necessarily knowledge of the servers' location. Sending information rather than bulk physical products back to Earth may suit this business, provided communication capacity, latency, reliability, and data-handling requirements are met.

The comparison is lifetime cost per delivered useful workload, including financing, power and thermal equipment, launch, communications, radiation-related faults, maintenance, hardware replacement, and disposal. Earlier availability could have value where terrestrial capacity is delayed, but faster orbital construction is itself an unverified assumption. Cheap compute alone does not establish superior models, software, or customer service.

Repeat orders might support assembly and repair services, then selected local material production. Such a supply chain must retain an external paying purpose; a mine and transport operator cannot justify each other solely by exchanging orders. Advanced processors could continue to come from Earth even if some bulky structures are eventually made elsewhere.

## Validation

### Physics: power and heat

Use an illustrative **10 MW computing load**, not an approved specification. At Earth's solar distance, incident sunlight normal to the rays is approximately **1,361 W/m²**. Assuming **30% electrical conversion efficiency**, uninterrupted illumination, and no other losses:

**A_solar = 10,000,000 / (1,361 × 0.30) ≈ 24,500 m².**

This is effective illuminated panel area. It excludes auxiliary loads, power conversion losses, storage, degradation, shadowing, pointing losses, and backup capacity. Continuous sunlight is an orbit-dependent design choice, not a general property of orbit. [NASA: solar irradiance](https://data.giss.nasa.gov/modelforce/solar.irradiance/)

Assume approximately **10 MW becomes onboard waste heat**, radiator temperature **350 K** (about **77°C**), emissivity **0.9**, and an unobstructed view of a cold sink with negligible incident heat. The idealized radiation balance is **P = εσAT⁴**, with **σ = 5.670374419 × 10⁻⁸ W m⁻² K⁻⁴**:

**A_radiator = 10,000,000 / (0.9 × 5.670374419 × 10⁻⁸ × 350⁴) ≈ 13,100 m².**

This is total effective emitting surface area, not planar footprint. Both faces count only if both actually radiate under the assumed thermal and view conditions. Real design must include absorbed sunlight and Earth radiation, view factors, transport of heat from processors, temperature differences, auxiliary heat, redundancy, and degradation. Vacuum provides no external air for convective heat rejection; a complete thermal system remains necessary. The area calculation does not establish deployable mass or reliability. [NASA: thermal control](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/), [NIST: Stefan–Boltzmann constant](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)

No orbit, shielding, communications architecture, or maintenance route is selected. Radiation exposure, full latency, collision risk, power interruptions, and transport budgets therefore remain unquantified rather than passed checks.

### Delivering a paid megawatt

A steady 1 MW of IT load uses 1 MW × 8,760 hours = **8.76 GWh** in a 365-day year. At the illumination and panel efficiency above, it needs roughly **2,450 m²** of panels. At emissivity 0.9 the required radiating area grows from **1,310 m² at 350 K** to **2,420 m² at 300 K** because emitted power per unit area varies as T⁴. These are ideal areas across all spacecraft and exclude storage, auxiliary loads and Earth heating. [NIST physical constants](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf) · [Radiative heat rejection](./spacecraft-heat-rejection.md)

Google's 2025 study modeled a five-year spacecraft. Launch at $200/kg or $3,600/kg added about $810 or $14,700 per installed kW-year respectively in its example. The study compared these figures with $570–3,000 per kW-year for terrestrial electricity. For a paid workload, divide installed-capacity cost by the fraction actually used to deliver paid jobs. With an illustrative 50% utilisation, 1 average paid MW takes 2 installed MW, and launch alone costs $1,620 or $29,400 per average paid kW-year. Hardware, ground links, operations, financing, failed work and replacement also enter the cost per accepted result. [Google system study, section 4.4 and table 1](https://services.google.com/fh/files/misc/suncatcher_paper.pdf)

### Engineering precedents and limits

Google's Project Suncatcher studies solar-powered satellites carrying tensor processing units (TPUs) and communicating over optical links. Google reported launching its first prototype on October 1, 2026 and receiving a model response from its TPU later that month. It identified thermal and radiation testing as the next work, with two interconnected satellites targeted for 2027. Starcloud separately reported demonstrating AI tasks on an NVIDIA H100 in orbit in 2025. Scaling up depends on how many chips can complete useful work between failures, how much power their interconnect consumes and when replacements can fly. [Google system design](https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/) · [Google flight report](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/) · [Starcloud-1](https://www.starcloud.com/starcloud-1)

Google’s first prototype was built in partnership with Planet and launched by SpaceX. On 19 November 2026 Google announced that it had booked Blue Origin to launch additional satellites with roughly a rack of computing capacity per spacecraft, targeting early 2029. In a separate October 2025 agreement, Crusoe and Starcloud planned to offer GPU time to cloud customers. The launch booking and distribution agreement each name a supplier. Neither discloses completed jobs paid for by independent customers. [Google and Planet flight record](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/) · [Google–Blue Origin launch announcement](https://blog.google/innovation-and-ai/models-and-research/google-research/blue-origin-project-suncatcher-partnership/) · [Crusoe agreement](https://www.crusoe.ai/resources/newsroom/crusoe-to-become-first-cloud-operator-in-space-through-partnership-with-starcloud)

An uncrewed relay can also host processing hardware. In October 2026 Axiom Space reported that its two compute nodes, funded with a Texas Space Commission grant, had communicated with each other and the ground on Kepler's satellites. Profitability depends on who pays for processing, replacement and link time after the grant. [Axiom and Kepler flight report](https://www.axiomspace.com/release/axiom-space-kepler-ready-orbital-computing-for-quantum-era)

On November 25, 2026 the US Federal Communications Commission conditionally granted part of SpaceX’s application for Starmind, a constellation of up to one million orbital data-center satellites. The grant licenses backup and emergency radio links for telemetry, tracking and command. SpaceX plans to carry routine traffic over optical links, including links to Starlink. Before deploying a satellite that will operate above 600 km, SpaceX must submit a license modification with its final orbital debris mitigation plan. [FCC order DA 26-1273, grant conditions and paragraph 11](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf)

The license requires satellites in their assigned orbits and operating by November 25 of each milestone year. One is due in 2033, 100,000 in 2035, 500,000 in 2038 and the full million in 2040. Starting from zero at the grant date, the final milestone alone would require a net gain averaging about 196 operating satellites a day over 14 years. The operator’s semiannual deployment reports provide a way to track actual progress. [FCC order, conditions 6 and 10](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf)

An independent customer’s repeat order, the available compute hours actually delivered and the full cost per useful result would provide evidence for a commercial service. Counting it as a customer for lunar industry would additionally require a purchase of a specified lunar product for delivery to a named orbit at a cost competitive with Earth launch.

When the inputs come from an onboard sensor, producing the image in orbit can save downlink capacity. This advantage disappears for jobs whose inputs must first be uploaded from Earth. [Onboard processing and measured QPS-SAR savings](./onboard-earth-observation-processing.md)

### Consistency and environmental accounting

During [sessions/2026-11-19-drivers-of-space-expansion](../../sessions/2026-11-19-drivers-of-space-expansion.md), checked [canon/laws](../../canon/laws.md), [canon/timeline](../../canon/timeline.md), and related repository entries. Energy conservation, radiative cooling, light-speed limits, and orbital transport costs are retained; no canon deployment or date is added. The existing [wiki/tech/orbital-transportation-network](./orbital-transportation-network.md) and [wiki/tech/modular-orbital-accelerator](./modular-orbital-accelerator.md) remain independent speculative proposals, not required infrastructure or proven cost reductions.

Moving operation off Earth does not eliminate Earth-side emissions or licensing. For example, US satellite rules include orbital-debris and end-of-mission requirements. A branch claiming environmental benefit must compare complete lifecycles and define where energy is used and waste heat is rejected. [FCC: satellite rules](https://docs.fcc.gov/public/attachments/FCC-25-69A1.pdf)

## Consequences

- Recurring demand could finance transport, assembly, repair, and selected material production, if their full costs are competitive.
- One provider could gain bargaining power if public services depend on both its computing and its links to Earth. An uncrewed constellation can serve those customers from orbit. Governing residents would also require a reason and means to sustain a settlement, and authority over public decisions there. [Company government](../society/company-government.md)
- Early operators may gain customer relationships and operational experience; competitors, standardization, or stranded investment remain possible. Policy-driven competition is developed in [wiki/concepts/earth-development-limits](../concepts/earth-development-limits.md).
- Ground-based efficiency, local inference, improved power supply, or weaker demand can leave computing primarily on Earth.

## Open questions

- For the applicable branches above, which paying workloads tolerate orbital communications, and what utilization and contracts support investment?
- Which orbit, power, thermal, shielding, fault-recovery, and servicing design meets the required availability and hardware replacement cycle?
- Does lifetime cost per useful workload beat terrestrial upgrades, local computing, and legally available alternative capacity?
- Under `earth-development-limits`, what is the complete lifecycle environmental burden and how is it counted against the agreement?
- Which services or materials could be supplied locally at a genuine advantage, without assuming the existing accelerator proposal works?

These unresolved checks are tracked in [open-questions](../../open-questions.md).
