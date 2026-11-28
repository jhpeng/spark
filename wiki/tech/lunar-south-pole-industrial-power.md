---
title: Lunar South Pole industrial zoning and hybrid power architecture
kind: tech
era: null
status: draft
grounding: speculative
depends_on:
  - "[canon/laws](../../canon/laws.md)"
  - "[wiki/concepts/lunar-base-development](../concepts/lunar-base-development.md)"
  - "[wiki/tech/lunar-resource-utilization](./lunar-resource-utilization.md)"
---

# Lunar South Pole industrial zoning and hybrid power architecture

## Summary

A 1 MWe plant would need 50 times the electrical output specified for NASA's proposed 20 kWe Lunar Reactor-1. The gap depends on the product, the process and the share of power reserved for the outpost. This draft explores a radial zoning model expanding from an initial South Pole beachhead, combining a megawatt-class nuclear power park as baseload, orbital laser power beaming for shadowed extraction sites, and regolith thermal energy storage for direct heat buffering.

## Reasoning

### Epistemic provenance and scope

- **Observed procurement** — On 23 November 2026 NASA sought proposals for LR-1, a 20 kWe fission system. The target is launch readiness by 2030 and at least five years of operation after deployment. Bids are due 21 December 2026. The earlier Fission Surface Power study examined a 40 kWe concept. [NASA LR-1 solicitation announcement](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/) · [Earlier NASA FSP study](https://www.nasa.gov/exploration-systems-development-mission-directorate/fission-surface-power/)
- **Site-dependent limits** — Local terrain and array height determine the time spent in shadow. NASA's 2023 Lunar Surface Data Book uses a winter case of about 150 continuous hours without sunlight for selected southern ridges. A surface system drawing a steady 10 kW then needs 1.5 MWh of usable stored electricity or another source. A unit shut down for the night has a different requirement. JAXA confirmed in August 2024 that SLIM survived three lunar nights and resumed contact. Continuous power delivery to a customer remains a separate test. [NASA data book §6.3](https://ntrs.nasa.gov/citations/20230007818) · [JAXA mission results](https://global.jaxa.jp/press/2024/08/20240826-1_e.html)
- **User premises:** Early factories expand outward from NASA's South Pole outpost as an existing beachhead rather than duplicating baseline communications, navigation, and landing infrastructure elsewhere from scratch; a nuclear power park is a primary candidate; solar plus thermal storage remains uncertain; and atmosphere-free orbital optical or electromagnetic power beaming from lunar orbit is evaluated alongside them.
- **Agent extrapolations:** Radial four-zone spatial layout; quantitative 1 MWe comparison across nuclear, solar-thermal, and orbital-beaming architectures; nuclear waste-heat co-generation for ice baking and feedstock preheating; diffraction-limit divergence favoring orbital near-IR lasers over microwaves; dual-use directed-energy governance risks; and a long-term South Pole saturation ceiling that may spin off heavy metallurgy and mass drivers to flat, high-titanium mare plains.

This entry is a candidate `tech` architecture for `lunar-local-supply` and industrial extensions of `state-funded-expansion` or commercial demand branches. It does not assume polar water ice is a verified commercial reserve, nor does it establish a deployment date or customer contract.

### Radial expansion around a South Pole beachhead

Because heavy lander rocket plumes accelerate lunar regolith horizontally at 1–2+ km/s, polar sunlight casts kilometer-long shadows from vertical towers, and fission reactors require radiation separation, a growing industrial base must separate functions spatially:

1. **Core outpost zone (illuminated ridge):** Existing government/partner habitats, communications relays, and initial 10–100 kW vertical solar towers.
2. **Shared landing and cargo zone (1–3 km away, behind terrain or blast berms):** Sintered regolith landing pads and blast walls ("Factory #0" civil works) protecting power and optical surfaces from plume ejecta.
3. **Nuclear industrial park (0.5–1.5 km from habitats, sited in a shallow crater or regolith-bermed trench):** Megawatt-class fission reactors paired with 24/7 high-temperature oxygen/metal furnaces, using local regolith for radiation shielding.
4. **PSR extraction annex (5–20 km away, if ice deposits prove viable):** Cryogenic mining pits supplied via high-voltage aluminum cables (HVDC) or orbital laser beaming rather than placing crewed maintenance inside 40 K craters.

### Hybrid power roles (1 MWe → 10+ MWe scale)

Rather than forcing one power technology to solve every load, the three candidates play distinct physical roles:

| Architecture | Assigned role | Key advantages | Primary bottlenecks | Grounding |
|---|---|---|---|---|
| **Nuclear power park** | 24/7 industrial baseload (1–10+ MWe) | Continuous power prevents furnace thermal shock; tiny fuel mass; compact high-temp radiators; 650 K waste heat can co-generate process heat for ice baking or regolith preheating. | Earth-launched enriched uranium (HALEU) approval and supply dependency; 10–15 yr reactor refueling or radioactive decommissioning zones. | `plausible` |
| **Orbital laser beaming (ELFO constellation)** | Remote PSR pit power & eclipse backup | Zero atmospheric attenuation; 1 m orbital optics focus near-IR laser to a ~13 m spot from 5,000 km; avoids 10 km cliffside cables; >85% ground efficiency if used for direct thermal heating. | Requires 3–6+ satellite constellation in Elliptical Lunar Frozen Orbits (no lunar-synchronous orbit); ~25–36% orbit-to-ground electrical efficiency creates large orbital and surface radiator loads; severe dual-use weaponization/safety governance scrutiny. | `speculative` |
| **Solar + regolith thermal storage (TES)** | Direct thermal buffering (not main electricity) | Local regolith mass (~2,300 t per 400 MWh_th) avoids battery imports; useful for keeping pipelines, habitats, and furnaces warm during 100-hr polar eclipses. | Very low regolith thermal conductivity requires heavy embedded heat-exchanger networks; 25% heat-to-electric conversion forces 2–3× solar array oversizing on crowded polar ridges. | `plausible` (direct heat) / `speculative` (MW electric) |

If later factories achieve local production of low-efficiency (10–15%) lunar silicon photovoltaics, daytime batch loads (crushing, sintering) could shift to local solar to reduce Earth uranium dependence.

### Long-term South Pole saturation fork

The proposed **10–50 MWe** range is a scenario assumption. Deciding whether to open a mare site requires a cost per tonne delivered to the same customer. Let the second site add an annual fixed cost for power, maintenance and logistics. If richer ore saves money on each tonne after including intersite freight, dividing the added annual cost by that saving gives the annual tonnage needed to break even. If freight absorbs the full saving, increasing tonnage alone cannot justify the move. Site assays and customer orders would allow the calculation. [Grade sensitivity in the oxygen production model](https://doi.org/10.1073/pnas.2306146122)

A mature South Pole beachhead may therefore remain a logistics, water, and research hub while spinning off a second-phase automated nuclear heavy-industry annex on flat, high-titanium mare plains (e.g., for ilmenite oxygen, iron/titanium metallurgy, direct Earth line-of-sight, and mass drivers).

## Validation

### 1. Electric power for liquid oxygen from dry regolith

Leger et al. modeled the chain from excavating regolith containing **10% ilmenite by mass** through hydrogen reduction, electrolysis, liquefaction and storage. Their 2025 estimate was **24.3 ± 5.8 kWh per kilogram of liquid oxygen**. Ore grade, beneficiation and the choice of process matter. Applying the central estimate to a specific site requires evidence about its feedstock. [Production model, published 18 February 2025](https://doi.org/10.1073/pnas.2306146122)

- At that energy intensity, producing **10 tonnes/year** would consume 243 MWh/year, averaging **27.7 kW**. A hypothetical LR-1 delivering its full rated 20 kW for 8,760 hours would provide 175.2 MWh. Habitats, rovers and communications would also draw on that supply. Daytime solar process power or a smaller pilot plant could fit a different budget.
- Applying the same intensity to **500 tonnes of liquid oxygen/year** gives 12.15 GWh/year or **1.39 MW** on average. These linear comparisons illustrate energy scale. They assume equal efficiency across plant sizes and exclude reserve capacity, outages and transfer losses beyond storage. They do not apply to an equivalent mass of unrefined metal or ice.

### 2. Nuclear power park (1 MWe baseline)

For NASA missions, NPR 8715.26A took effect on 28 July 2026. It defines a tiered process for nuclear flight safety analysis, review and launch authorization. The LR-1 solicitation also requires compliance with DOE nuclear operating safety standards. These give a concrete review path for a proposed flight. Repeated deployments still need funded missions, and a lunar operator would need arrangements for end-of-life custody. [NASA nuclear flight safety requirements](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_8715_026A_&page_name=main) · [LR-1 solicitation announcement](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/)

Assume **1 MWe** continuous output at **28% thermal-to-electric efficiency** → **3.57 MWth** total thermal power and **2.57 MWth** waste heat.

- **Fuel mass over 10 years:** Total thermal energy = $3.57 \times 10^6\text{ W} \times 3.156 \times 10^8\text{ s} \approx 1.127 \times 10^{15}\text{ J}$ ($1,127\text{ TJ}$). Using U-235 fission energy (~82 TJ/kg), fissioned U-235 mass is $1,127 / 82 \approx \mathbf{13.7\text{ kg}}$. At 5–10% burnup of 20% HALEU fuel, total core fuel mass is only **~0.7–1.4 tonnes** for a decade of 24/7 operation. System mass (excluding local regolith shielding) is roughly **20–50 tonnes/MWe**.
- **Radiator area:** Using Stefan–Boltzmann radiation $q = \varepsilon \sigma (T_{\text{rad}}^4 - T_{\text{env}}^4)$ with $\sigma = 5.67 \times 10^{-8}\text{ W m}^{-2}\text{ K}^{-4}$, $\varepsilon = 0.85$, $T_{\text{rad}} = 650\text{ K}$, and polar/shaded sink $T_{\text{env}} = 250\text{ K}$:
  $q \approx 0.85 \times 5.67 \times 10^{-8} \times (650^4 - 250^4) \approx \mathbf{8.4\text{ kW/m}^2}$ per side (~16.8 kW/m² two-sided).
  Rejecting 2.57 MWth requires **~153 m²** (two-sided) or **~306 m²** (one-sided).
- **Co-generation:** Rejecting 2.57 MWth at 650 K (377°C) directly supplies low-to-medium grade thermal energy for polar ice sublimation (150–300°C) or regolith preheating.

### 3. Solar + regolith thermal energy storage vs. batteries (1 MWe across 100-hr polar eclipse)

- **Battery benchmark:** 100 kW × 100 hr = 10 MWh. At 150–200 Wh/kg system-level Li-ion specific energy, batteries alone weigh **50–67 tonnes per 100 kW** (500–670 tonnes per 1 MWe; and 177–236 tonnes per 100 kW across an equatorial 354-hr night).
- **Regolith TES:** Using average specific heat $c_p \approx 0.9\text{ kJ/(kg}\cdot\text{K)}$ across $\Delta T = 700\text{ K}$ (500 K → 1,200 K), stored thermal energy is $0.9 \times 700 = \mathbf{630\text{ kJ/kg} \approx 0.175\text{ kWh}_{\text{th}}\text{/kg}}$.
  For **100 MWh_e** at 25% thermal-to-electric conversion → **400 MWh_th** required → $400,000 / 0.175 \approx \mathbf{2,286\text{ tonnes}}$ of sintered regolith (~10.5 m cube at 2.0 t/m³). While locally abundant, loose regolith thermal conductivity (~$0.01\text{ W/(m}\cdot\text{K)}$; sintered ~0.5–1.5 W/(m·K)) makes rapid charging/discharging difficult without heavy metallic heat exchangers, and recharging requires 2–3× oversized solar arrays on constrained polar ridges.

### 4. Orbital power beaming diffraction and efficiency (from $L = 5,000\text{ km}$ ELFO)

Because the Moon has no atmosphere, optical and millimeter-wave transmission suffers zero atmospheric absorption, leaving **diffraction** ($d_{\text{spot}} \approx 2.44 \lambda L / D_{\text{tx}}$) as the primary beam-size limit:

- **35 GHz microwave ($\lambda = 8.57\text{ mm}$), $D_{\text{tx}} = 100\text{ m}$ dish:**
  $d_{\text{spot}} \approx 2.44 \times 0.00857 \times 5 \times 10^6 / 100 \approx \mathbf{1,045\text{ m}}$ (~1 km rectenna; at 2.45 GHz, ~15 km) — impractical on narrow polar ridges.
- **1.06 µm near-IR laser ($\lambda = 1.06 \times 10^{-6}\text{ m}$), $D_{\text{tx}} = 1\text{ m}$ mirror:**
  $d_{\text{spot}} \approx 2.44 \times 1.06 \times 10^{-6} \times 5 \times 10^6 / 1.0 \approx \mathbf{12.9\text{ m}}$ — fits easily inside a PSR mining pit.
- **Efficiency and waste heat:** Orbital electrical-to-laser (~50–60%) × ground laser-tuned PV (~50–60%) yields **~25–36%** bus-to-bus electrical efficiency. Delivering **1 MWe** on the surface requires **~3–4 MWe** orbital solar generation, **~1.5–2 MW** orbital radiator rejection, and **~1 MW** low-temperature surface radiator rejection (roughly **~935–1,870 m²** at 350 K). Direct laser-to-thermal heating (skipping ground PV) raises ground absorption efficiency to **>85%**.
- **Comparison with surface HVDC cable:** Transmitting 100 kW over 10 km (20 km conductor) at 10 kV (10 A) with 2% loss ($R = 20\ \Omega$) using aluminum ($\rho \approx 2.8 \times 10^{-8}\ \Omega\cdot\text{m}$, density 2,700 kg/m³) requires $28\text{ mm}^2$ cross-section and only **~1.5 tonnes** of aluminum conductor (plus insulation and ruggedized deployment), making surface cables competitive for fixed short-to-medium PSR routes.

### Consistency and sources

Checked [canon/laws](../../canon/laws.md), [canon/timeline](../../canon/timeline.md), [wiki/concepts/lunar-base-development](../concepts/lunar-base-development.md), [wiki/tech/lunar-resource-utilization](./lunar-resource-utilization.md), and [wiki/concepts/geopolitical-drivers-of-space-expansion](../concepts/geopolitical-drivers-of-space-expansion.md). No canon conflict; all estimates are conditional design bounds, not approved dates or financial viability proofs.

- Sources: [NASA: Fission Surface Power](https://www.nasa.gov/tdm/fission-surface-power/), [NASA: Moon fact sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html), [NASA: south polar environment](https://www.nasa.gov/reference/moonbase-environment/), [USGS: lunar resource assessment](https://pubs.usgs.gov/circ/1507/cir1507.pdf), [OpenStax: diffraction and Stefan–Boltzmann radiation](https://openstax.org/subjects/science).

## Consequences

- Piggybacking on an existing South Pole outpost lowers Stage 0–1 startup costs but forces strict radial zoning for rocket plumes, horizontal shadows, and nuclear shielding.
- Fission could supply a continuous industrial load. Whether it saves landed mass depends on the site's darkness, the load during those hours, and the delivered mass and lifetime of each system. Using waste heat for ice extraction also requires a practical heat-transfer route.
- Lack of a lunar atmosphere makes **ELFO orbital laser beaming** physically superior to microwaves for powering shadowed craters, while introducing dual-use directed-energy governance tensions ([wiki/concepts/geopolitical-drivers-of-space-expansion](../concepts/geopolitical-drivers-of-space-expansion.md)).
- South Pole topographic and geochemical limits create a plausible long-term split between a polar logistics/water hub and a flat high-titanium mare heavy-industry annex ([wiki/tech/lunar-earth-cargo-system](./lunar-earth-cargo-system.md)).

## Open questions

- What regulatory, launch-safety, robotic refueling, and decommissioning frameworks make MW-class HALEU nuclear parks acceptable and sustainable on the Moon?
- For PSR power delivery, at what distance, terrain grade, and power level does an ELFO orbital laser constellation outperform ruggedized surface HVDC aluminum cables after accounting for orbital mass, thermal rejection, and dual-use safety governance?
- At what industrial throughput (MW or tonnes/year) do South Pole ridge congestion, terrain, and iron/titanium scarcity justify opening a separate high-titanium mare industrial park?

These checks are tracked in [open-questions](../../open-questions.md).
