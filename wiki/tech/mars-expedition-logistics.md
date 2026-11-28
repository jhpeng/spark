---
title: Mars expedition logistics
kind: tech
era: null
status: draft
grounding: plausible
depends_on:
  - "[Spaceflight life support](./spaceflight-life-support.md)"
---

# Mars expedition logistics

## Summary

A crewed Mars expedition must land usable equipment, keep it serviceable between shipments, and, for a round trip, lift the crew off the surface. A communications relay can serve robotic missions years before anyone commits to paying for crew transport.

## Validation

**Landing cargo.** NASA’s December 2024 architecture compared robotic landings of about one tonne of payload with at least 75 tonnes delivered in total for a short crewed surface mission in its reference case. A 2020 engineering study simulated landers carrying 20 tonnes. If each flight delivers at most 10 useful tonnes, delivering 75 tonnes requires at least eight successful landings. A 20-tonne capacity gives a minimum of four. An indivisible habitat can exceed a lander’s capacity even when the total mass budget closes. Landing on the airless Moon cannot exercise the Mars atmospheric-entry phase. [NASA architecture, §3.4.5.2.1](https://www.nasa.gov/wp-content/uploads/2024/12/esdmd-001-add-rev-b.pdf) · [Mars landing study](https://ntrs.nasa.gov/citations/20200002905)

**Dispatch and contact.** Low-energy Earth–Mars departure opportunities recur about every 26 months. Skipping one puts roughly 52 months between dispatches on that schedule, before adding transit time. NASA rover operators report one-way radio delays of about 4–22 minutes. A reply therefore takes at least 8–44 minutes depending on planetary positions. Critical repairs need people or equipment on site, available spares and authority to act. [NASA trajectory assumptions](https://ntrs.nasa.gov/api/citations/20200001715/downloads/20200001715.pdf) · [NASA rover operations](https://www.nasa.gov/podcasts/on-a-mission/how-to-drive-a-mars-rover-s4e8/)

**Time after landing.** In NASA’s December 2024 architecture, a low-energy conjunction-class mission typically spends 300–500 days at Mars with transits of 180–300 days each way. If surface arrival starts that stay, the return takes roughly 480–800 days *after* touchdown. An expedition landing on 1 January 2050 has 729 days until 31 December 2051, inside that range. A shorter stay can require a higher-energy trajectory. An actual mission plan needs its own orbital dates and vehicle performance. [NASA architecture, trajectory classes](https://www.nasa.gov/wp-content/uploads/2024/12/esdmd-001-add-rev-b.pdf)

**Who buys the link.** On 1 September 2026 NASA awarded Blue Origin a fixed-price contract for a Mars telecommunications orbiter with a maximum potential value of about $700 million. NASA expected the network to enter service by 2030. An expedition still needs to establish its allocated relay time and usable capacity when science missions also need the link. [NASA contract announcement](https://www.nasa.gov/news-release/nasa-selects-blue-origin-as-mars-telecommunications-network-provider/)

**Return propellant.** NASA’s 2024 ascent study compares bringing propellant from Earth with producing it on Mars before the crew arrives. In 2023 NASA reported that MOXIE had produced 122 g of oxygen from atmospheric carbon dioxide in 16 runs on Mars. One tonne of oxygen would equal about 1,000,000/122 ≈ 8,200 times the entire demonstration output, before storage losses. An ascent vehicle also needs fuel, sufficient power for any local production, an accepted inventory and a flight-ready return system. [NASA ascent study](https://www.nasa.gov/wp-content/uploads/2024/12/acr24-mars-ascent-propellant-considerations.pdf) · [MOXIE mission result](https://www.nasa.gov/solar-system/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/)
