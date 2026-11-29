---
title: "Onboard processing of Earth observations"
kind: tech
era: null
status: draft
grounding: established
depends_on:
  - "[Known physical laws](../../canon/laws.md)"
---

# Onboard processing of Earth observations

## Summary

An Earth-observation satellite can turn sensor readings into a useful product before transmitting it. Forming a radar image or extracting the location of a fire can save downlink time when a buyer needs a small result quickly. Buyers that need the original measurements still need the larger data transfer.

## Validation

- **Radar imaging.** Japan’s August 2024 evaluation records onboard image formation and compression on two QPS-SAR satellites. The resulting data volume was about 1/1,000 of the original in that demonstration. At the same link rate and excluding overhead, a product that small needs about 0.1% of the transmission time. Image formation, waiting for ground contact and delivery to the user take additional time. [JAXA FY2023 evaluation, printed p. 105](https://www.jaxa.jp/about/finance/pdf/2023dokuhouhyoukakekka.pdf#page=106)
- **Cloud screening.** ESA reported in 2020 that Φ-sat-1 distinguished cloudy and clear scenes in orbit. Its successor Φsat-2 completed commissioning and began science operations in July 2025. Filtering can save bandwidth, but a misclassified scene may be lost to an investigator. [Φ-sat-1 flight results](https://indico.esa.int/event/338/contributions/5692/) · [ESA Φsat-2 commissioning record](https://www.esa.int/articles/phsat-2-begins-science-phase-for-ai-earth-images)
- **Fire detection.** Greece used EU recovery funds for its national system. In July 2026 ESA reported first imagery from its four fire-monitoring satellites. In a separate closed beta, OroraTech described detecting fires onboard eight of its own satellites. The first record identifies a public purchaser and delivered imagery. The second describes how alerts are produced. A repeat purchase or price per accepted alert would require buyer records. [ESA first-light report](https://www.esa.int/Applications/Observing_the_Earth/Hellenic_Fire_System_achieves_first_light) · [OroraTech beta documentation](https://help.ororatech.com/nrt-data-beta-info)
- **Users and timing.** In September 2023 the Forestry Corporation of New South Wales and OroraTech announced an extended contract for service including early fire detection and on-demand tasking. The announcement gives no acceptance or price record for an alert produced onboard. In a separate pilot used by Copernicus emergency-mapping analysts, OroraTech reported a FOREST-09 detection of the Laveno Mombello fire at 15:28 UTC and confirmation from Aqua 15 minutes later. The observation times reflect different satellite passes. The time saved by onboard processing would require its own processing and alert-receipt timestamps. [New South Wales extension](https://ororatech.com/resources/news-blog/ororatech-forestry-corporation-new-south-wales-contract-win) · [Laveno case report](https://ororatech.com/resources/news-blog/otc-p1-proving-early-detection-in-the-real-world-the-laveno-fire)
- **Downlink alternatives and programme risk.** In November 2026 OroraTech announced an order for ten more hosted sensors on Kepler satellites and demonstrated a live thermal stream over the current system. Sending imagery promptly over a relay can reduce the wait for ground processing. Canada's government terminated Spire's separate WildFireSat constellation development contract in April 2026 for convenience. The contract's C$71.8 million amount included tax and assumed all milestones had been met. An order for spacecraft or hosted payloads and an accepted, paid alert answer different purchasing questions. [Hosted sensor order and relay demo](https://ororatech.com/resources/news-blog/ororatech-books-10-more-thermal-payloads-on-kepler-s-tranche-2-taking-its-hosted-fleet-on-the-optical-relay-operator-to-15) · [Spire termination filing](https://www.sec.gov/Archives/edgar/data/1816017/000119312526177130/spir-20260423.htm)

To compare this service with ground processing, measure the interval from observation to an actionable alert, downlink capacity saved, missed or false alerts, and the full cost per accepted result. Ground-origin computing has a different link budget because the customer must send the inputs into orbit. [Orbital data centers](./orbital-data-centers.md)
