---
title: Spaceflight life support and resupply
kind: tech
era: null
status: draft
grounding: established
depends_on:
  - "[Physical laws](../../canon/laws.md)"
---

# Spaceflight life support and resupply

## Summary

Water recovery and oxygen regeneration reduce what a crew needs delivered. A resupply plan must account for the material lost, the spare parts used to keep the equipment working, and the longest gap between deliveries.

## Validation

**Water recovery in flight.** In 2023 NASA reported that the International Space Station achieved 98% water recovery with the brine processor in operation. In their February 2023–February 2024 record the water-system engineers counted six brine-filter replacements. They also observed degraded performance after about 500 hours in an experimental purge pump and separator assembly. A planner can use those records to identify maintenance tasks, then size stocks for the actual mission hardware, operating hours and repair ability. [NASA flight result](https://www.nasa.gov/missions/station/nasa-achieves-water-recovery-milestone-on-international-space-station/) · [Engineering team’s 2024 report](https://ntrs.nasa.gov/citations/20240005472)

**Crew oxygen.** NASA’s 2022 life-support reference gives 0.895 kg of metabolic oxygen per crew member per day for its cabin activity profile. Six crew over a year would consume 6 × 365 × 0.895 = 1,960 kg. NASA’s 2025 architecture assumed at least four people on the surface of Mars. If four people had to stay another 790 days, their gross uptake would be 4 × 790 × 0.895 ≈ 2,828 kg. To size the required oxygen delivery, subtract regenerated oxygen and account for leaks, airlock and suit losses, and outages. The ISS water recovery fraction applies to the water stream and cannot be substituted for the fraction of oxygen regenerated. [NASA life support baseline, Table 3-31](https://ntrs.nasa.gov/api/citations/20210024855/downloads/BVAD_2.15.22-final.pdf) · [NASA crew planning assumption](https://www.nasa.gov/wp-content/uploads/2025/12/2025-architecture-update-for-publication.pdf)
