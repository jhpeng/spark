---
title: Mars relay resilience
kind: tech
era: null
status: draft
grounding: established
depends_on:
  - "[Comparing independently led planetary missions](../concepts/independent-planetary-mission-records.md)"
---

# Mars relay resilience

## Summary

When a Mars orbiter fails, another orbiter can carry rover data if the rover can still transmit. To verify that a particular observation got through after a missed pass, match the rover’s original booking to the pass that took over the work, the new measurement and its receipt on Earth. The [mission records](../concepts/independent-planetary-mission-records.md) show why this distinction matters when [planning a Mars expedition](./mars-expedition-logistics.md) that will share relay time with robotic missions.

## Which link failed?

A pass is an opportunity for contact as the orbiter flies overhead. A booking commits that time to a rover. A relay session starts when the radios connect. Earth reception is a separate step. The cases below use public records through 12 December 2026. [NASA’s definitions of a pass, relay session and downlink](https://science.nasa.gov/mars/mars-relay-network/)

### MAVEN lost contact

**Operations.** NASA lost contact with MAVEN on 6 December 2025. On 15 December it reported that Curiosity and Perseverance had adjusted their plans while NASA arranged extra passes over the next two weeks with Mars Odyssey, Mars Reconnaissance Orbiter (MRO) and ESA’s ExoMars Trace Gas Orbiter (TGO). NASA later confirmed that other orbiters took over MAVEN’s relay work. [December arrangements](https://science.nasa.gov/blogs/maven/2025/12/15/nasa-continues-maven-spacecraft-recontact-efforts/) · [Network results](https://science.nasa.gov/mars/mars-relay-network/)

NASA declared the mission over on [3 June 2026](https://www.nasa.gov/news-release/nasa-says-farewell-to-maven-mars-mission-hosts-media-call-today/). In its [17 July report, §§1 and 6.3](https://assets.science.nasa.gov/content/dam/science/psd/mars/maven/MAVEN%20ARB%20Final%20Reprt%20-%20cleared%20by%20URS.pdf), the review board judged that an unexpected computer restart likely activated an inertial sensor giving false rotation rates. In trying to correct the apparent motion, MAVEN spun faster. Its panels faced away from the Sun and the battery drained. Limited telemetry left the cause uncertain.

**What reached Earth?** Curiosity used Mastcam to look for MAVEN on 16 and 20 December 2025. [NASA reported no detection on 23 December](https://science.nasa.gov/blogs/maven/2025/12/23/nasa-works-maven-spacecraft-issue-ahead-of-solar-conjunction/). That dates the availability of a search result. The reports leave the first missed MAVEN booking and its rover unidentified. We still need the time of that pass, the replacement assignment and a record showing which pass carried the search images. Their exact Earth receipt times remain unknown.

### Odyssey lost a second reaction wheel

**Operations.** Odyssey was in safe mode from 4 to 6 November 2026. A second wheel had stopped. That left two working wheels, one short of the three needed to control orientation without relying solely on thrusters. The team relied on thrusters and initially estimated one to two months of hydrazine remained. [NASA’s 19 November update](https://science.nasa.gov/blogs/mars/2026/11/19/nasas-perseverance-odyssey-teams-investigate-technical-issues/) gave the last week of November as a target for resuming science and relay service. Tank pressure fell on 6 December, indicating little fuel remained. [NASA reported on 8 December](https://science.nasa.gov/blogs/mars/2026/12/08/nasas-2001-mars-odyssey-ceases-operations-perseverance-returns-to-science/) that it sent end-of-mission commands on 7 December. [Operator Lockheed Martin’s 9 December report](https://news.lockheedmartin.com/2026-12-09-Lockheed-Martin-Celebrates-Record-Breaking-25-Year-Mars-Odyssey-Mission) confirms the 7 December shutdown.

**What reached Earth?** Curiosity’s hand lens camera [photographed crystals on 7 November](https://science.nasa.gov/blog/curiosity-blog-sols-5063-5069-rocks-and-chips/). The [image record](https://mars.nasa.gov/rss/api/?feed=raw_images&category=msl&feedtype=json&id=5067MH0009180001804584C00_DXXX) gives a receipt date of 8 November. A fresh observation therefore reached Earth during the investigation. The first missed Odyssey booking, the rover involved and any replacement allocation remain unknown. The restart target and shutdown date cannot date that missed pass. The image could have travelled on an existing booking, and its route remains unknown.

### Perseverance’s relay radios

**Operations.** On 30 October 2026 the rover’s primary ultra-high-frequency (UHF) radio stopped reporting to its computer. The backup transmitted at about half the expected power. Engineers suspended routine use of both and reserved the slower direct X-band link to Earth for diagnostics. Science and imaging paused. The team hoped to restart science by the end of November. [NASA, 19 November](https://science.nasa.gov/blogs/mars/2026/11/19/nasas-perseverance-odyssey-teams-investigate-technical-issues/)

Science resumed on **1 December** with limited use of the backup radio. NASA estimated it could send 70–80% of normal data volume at half power. A full relay test with MRO on **3 December** preceded limited use of the primary. Normal use of the primary resumed on **9 December**. [NASA, 8 December](https://science.nasa.gov/blogs/mars/2026/12/08/nasas-2001-mars-odyssey-ceases-operations-perseverance-returns-to-science/) · [NASA, 11 December](https://science.nasa.gov/blogs/mars/2026/12/11/nasas-perseverance-returns-to-normal-radio-operations/)

**What reached Earth?** NASA’s 11 December update includes a [rear left hazard camera image from 9 December](https://mars.nasa.gov/mars2020/multimedia/raw-images/RLF_2063_0850083706_722ECM_N0930254RHAZ02420_01_295J), so Earth had it by publication. The [Sol 2063 image record](https://mars.nasa.gov/rss/api/?feed=raw_images&category=mars2020,ingenuity&feedtype=json&id=RLF_2063_0850083706_722ECM_N0930254RHAZ02420_01_295J) gives acquisition at 10:47:32 UTC and `date_received` at 12:54:02 UTC on 9 December. For both rovers the catalogue field leaves the precise time of antenna reception open. The image’s scientific purpose, radio and route remain unverified. The radio switch and MRO test leave open whether a booked orbiter pass was lost or another orbiter carried this image in its place.

## When can a partner take over?

**How many orbiters are regulars?** On [4 September 2018, Curiosity’s team](https://science.nasa.gov/blog/sols-2159-2162-lots-of-bits/) named both MRO and Odyssey as its usual relays. Extra time on MAVEN and TGO helped clear a backlog of images as the team prepared for InSight’s arrival. The account identifies two regular providers but gives no evidence that a missed booking forced the switch.

**Who buys the service?** On 1 September 2026 [NASA announced a contract with Blue Origin](https://www.nasa.gov/news-release/nasa-selects-blue-origin-as-mars-telecommunications-network-provider/) worth up to about $700 million. NASA requires delivery of the orbiter by 31 December 2028. Its Space Communications and Navigation program manages the network and aims to start service at Mars by 2030. [US award 80GSFC26C0032](https://api.usaspending.gov/api/v2/awards/CONT_AWD_80GSFC26C0032_8000_-NONE-_-NONE-/), signed on 31 August and updated on 26 October, covers design, development, integration, launch and continuous communications in orbit. The current performance period runs from 1 September 2026 through 31 December 2030 (`end_date`). The record also lists 31 December 2035 as a possible end date (`potential_end_date`). That field alone establishes no commitment through 2035. Blue Origin’s operating role and NASA’s target leave open commissioning, who controls individual allocations, whose traffic takes priority and what support a later mission can secure.

**Who assigns the pass?** The Mars Relay Network Office coordinates the existing network. A service agreement describes planned services and frequency. Even with a partner, the user pays for compatibility tests. Each new pairing normally tests the selected radio modes in both directions and the full path through both ground systems. This cost rule leaves the division of operating costs open. [JPL handbook, 27 April 2026, §§2.1, 4.1 and 4.4](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)

[NASA’s participation guide, 1 July 2025, §§3.4 and 6.6](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Participation%20Guide%20-%20v1%20%28release%201%20Jul%202025%29%20%281%29.pdf) describes about a working week of radio tests per pair, with preparation and troubleshooting taking extra time. Teams typically rehearse operations after testing the interfaces. A successor team could reuse specifications and experience. A different spacecraft still needs compatibility checks and a commitment for the pass.

1. [NASA’s Mars Relay Operations Service, 28 August 2026](https://ammos.nasa.gov/maros/) predicts when the two spacecraft can see each other and how much data they could exchange.
2. The rover team requests a pass. Short-range planning resolves scheduling conflicts. The operations service supports both the user’s request and the orbiter team’s subsequent commitment. Since 2025 rover teams have been able to request changes or new emergency passes from TGO until the last nominal uplink time. Emergency passes must avoid periods closed to relays. [Handbook, §3.4.7 p. 3-85, §§4.1–4.5 and Fig. 4-1](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)
3. Teams upload commands, then check the actual transfer at successive points along the route. Even with TGO and an ESA antenna, a NASA rover can still depend on NASA’s Deep Space Network (DSN) for processing and distribution. [Delivery tracking](https://ammos.nasa.gov/maros/) · [Handbook, §2.1 and Fig. 3-31](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)

Radio compatibility depends on direction and mode. On 22 November 2016 TGO received data from Curiosity and Opportunity at fixed rates. [ESA reported on 3 February 2017](https://blogs.esa.int/rocketscience/2017/02/03/update-on-tgo-data-relay/) that tests of adaptive rates and of sending files to the rovers were still ahead.

On [3 March 2015 ESA described a quarterly test](https://blogs.esa.int/mex/2015/03/03/esas-mars-express-transmits-commands-to-nasa-rover/) with Curiosity. The teams had prepared commands for Mars Express to send to the rover. They planned to record the reply. This is evidence of joint engineering work. The plan identifies no science product received on Earth.

### How did Phoenix switch relays?

In the [5 June 2008 JPL teleconference](https://www.jpl.nasa.gov/audio/nasa-phoenix-media-telecon-june-5/), the team described moving most Phoenix commands and telemetry to Odyssey while investigating an MRO radio fault. On 4 June Odyssey itself entered safe mode. The sol 10 commands failed to reach the lander. MRO then returned about 22 Mbit from Phoenix and sent commands to change its relay plan. The team also confirmed that the sol 11 plan reached Phoenix through MRO. Both orbiters served the same NASA programme. The return volume leaves unidentified any fresh science product, its acquisition time and the end of its reception on Earth.

[JPL’s August 2010 report, §§4.2.2.3 and 5.3](https://descanso.jpl.nasa.gov/DPSummary/PhxArticle_--RC101013DocX_COMPRESSED_AcronFixBU.pdf) describes planned use of both orbiters and **860 supported passes in 157 Martian days**, about 5.5 per day. A short mission can use relays intensively. The report gives no census of all lost bookings. [NASA’s 2025 guide, §6.5](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Participation%20Guide%20-%20v1%20%28release%201%20Jul%202025%29%20%281%29.pdf) says teams rarely request emergency support. Rovers already spread bookings across orbiters, and often cannot react fast enough to use an extra pass. Existing time might cover a loss without a new request. Neither the pass count nor the rarity of requests measures how often users lose a booking over five years or obtain science through a substitute partner.

### Why send data directly to Earth?

Odyssey entered safe mode on 2 April 2005 and resumed routine UHF service by 7 April. Spirit and Opportunity used direct X-band returns. Switching to Mars Global Surveyor would have required rebuilding command sequences and accepting a one-second dropout every 16 seconds. [JPL, October 2005, §7.5.1](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf)

A ground failure can also cost a rover a pass. [JPL (§7.5.2)](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf) reports that on 14 September 2005 the team lost one Odyssey return from each rover to a DSN fibre outage. Odyssey had discarded the transmitted files, so recovering them would compete with new data on the next rover transmission. On [2 September 2016](https://science.nasa.gov/blog/sols-1450-1453-communication-challenges/) Curiosity’s team reported losing an Odyssey pass to a DSN problem. Without images of the work area they deferred moving the arm.

### Which observation reached Earth through a partner?

**Completed operation.** On 6 October 2012, early morning in central Europe, Curiosity transmitted to Mars Express for 15 minutes. Hours later the orbiter began sending the data to Earth via ESA’s 35 m antenna at New Norcia, Australia. ESA made them available to JPL. [ESA’s operations report](https://www.esa.int/articles/about-us/directorates/operations/esa-ground-stations/fostering-curiosity-mars-express-relays-rocky-images) and [NASA’s Rocknest 3 image release](https://science.nasa.gov/photojournal/mars-rock-rocknest-3-imaged-by-curiositys-chemcam/), both dated 26 November, identify two ChemCam Remote Micro-Imager (RMI) views taken before and after measurements at five spots. This scheduled demonstration proves partner delivery. These records do not show that a lost booking forced the switch.

**Two acquisition dates.** NASA and [ESA’s 5 October plan](https://blogs.esa.int/mex/2012/10/05/mars-express-to-relay-first-science-data-from-mars-curiosity/) give 3 October, three calendar days before the pass. ESA’s operations report and [26 November mission account](https://blogs.esa.int/mex/2012/11/26/fostering-curiosity-mars-express-relays-first-science-data/) give 4 October, two calendar days before it. Both accounts identify the same pair. The archive times below resolve the acquisition day for the matched records.

## When were surface users active?

| Five-year window | Evidence of activity on Mars |
|---|---|
| 2002–06 | [Spirit and Opportunity returned data directly in April 2005.](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf) |
| 2007–11 | [Phoenix began sending weather reports within four days of landing on 25 May 2008.](https://science.nasa.gov/mission/mars-phoenix/) |
| 2012–16 | [Curiosity imaged Rocknest 3 in October 2012.](https://science.nasa.gov/photojournal/mars-rock-rocknest-3-imaged-by-curiositys-chemcam/) |
| 2017–21 | [Opportunity’s last signal reached Earth on 10 June 2018.](https://science.nasa.gov/mission/mer-opportunity/) |
| 2022–26 | Perseverance [resumed science on 1 December 2026](https://science.nasa.gov/blogs/mars/2026/12/08/nasas-2001-mars-odyssey-ceases-operations-perseverance-returns-to-science/) and [normal primary radio use on 9 December](https://science.nasa.gov/blogs/mars/2026/12/11/nasas-perseverance-returns-to-normal-radio-operations/). |

As of 12 December 2026, four windows had closed and the fifth remained open. One dated record suffices to show activity within a window. Long missions and recurring NASA funding decisions link the windows. For example, NASA reviewed extensions for Opportunity and Curiosity in [2014, pp. 4, 12 and 17](https://assets.science.nasa.gov/content/dam/science/psd/resources/senior-review/PMSR14_NASA_Response_Tagged.pdf) and again considered Curiosity alongside its relay providers in [2019](https://assets.science.nasa.gov/content/dam/science/psd/resources/senior-review/PMSR19_NASA_Response_Tagged.pdf). To estimate how often bookings fail and observations reach Earth, track every user consistently, including those without a backup. Record bookings, causes of losses, stalled and failed attempts and Earth receipts.

## Validation

### Time from acquisition to Earth

**Our archive match.** [Blaney et al. (2014), Table 1](https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/750da573-8cb9-4249-8d5b-4440096ebf98/content#page=3) identify the five Rocknest 3 spots on sol 57 as sequence `ccam01057`. We match the pair to the [sol 57 archive](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/data/sol00057/) by `SEQUENCE_ID` and instrument `CHEMCAM_RMI`. The operator accounts identify Mars Express. Product IDs and timestamps alone cannot identify the carrier or the particular pass that delivered the data.

The [July 2020 Planetary Data System dictionary](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/document/pdsdd.ful) defines `START_TIME` as the start of the observation and `EARTH_RECEIVED_STOP_TIME` as the end of telemetry reception. Both are UTC. Subtracting the first from the second gives the following intervals.

| Image label | Start, 3 Oct 2012 | Reception ended, 6 Oct 2012 | Elapsed |
|---|---|---|---|
| [First, CR0_402549448](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/data/sol00057/cr0_402549448edr_f0043474ccam01057m1.lbl) | 15:20:26.424 | 00:59:46.604 | 57.66 h |
| [Second, CR0_402549984](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/data/sol00057/cr0_402549984edr_f0043474ccam01057m1.lbl) | 15:29:22.367 | 01:00:23.470 | 57.52 h |

Both acquisitions fall on **3 October**. The elapsed time includes waiting for a pass, the rover transmission, waiting for Earth tracking and the downlink. It already includes the one-way light time, [roughly 4–22 minutes depending on distance](https://www.nasa.gov/podcasts/on-a-mission/how-to-drive-a-mars-rover-s4e8/). Processing for the science team and publication come later. [Handbook, §4.2](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)

### How much could the direct link carry?

[JPL’s April 2005 plan, §7.5.1](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf) allowed about 12.7 Mbit in 90 minutes with a 34 m station. Reserving about 7 Mbit for critical engineering data left at most **12.7 − 7 ≈ 5.7 Mbit** for science and any further overhead. A **hypothetical 5 Mbit observation** leaves only **5.7 − 5 ≈ 0.7 Mbit** for that overhead. The available bits in one contact limit the return. Routine UHF science alone ran to tens of Mbit. Direct contact could help keep a rover working while leaving most science queued. It gives no evidence of partner delivery.

### How much traffic did TGO carry?

[NASA’s relay table, updated 10 December 2026](https://science.nasa.gov/mars/mars-relay-network/), reports February–May averages of 107.3 Mb/day for Odyssey, 850.6 for MRO, 0 for MAVEN and 2,228.1 for TGO. NASA lists Mars Express as a backup without a volume estimate. The reported averages sum to 3,186.0 Mb/day. TGO’s share was **2,228.1 ÷ 3,186.0 ≈ 69.9%**.

These figures combine science and engineering traffic and predate Odyssey’s wheel failure. Measured usage alone cannot give maximum capacity, spare bandwidth at the next pass or the chance of recovering a missed observation. As [Perseverance’s pause](https://science.nasa.gov/blogs/mars/2026/11/19/nasas-perseverance-odyssey-teams-investigate-technical-issues/) illustrates, operators may give diagnostics priority because they need to establish which equipment they can safely use before committing it to more science.

## Consequences

**Conditional on continued rover operations.** A recurring buyer could spread testing costs over many passes and reserve backup time to reduce the risk of delays like the one Curiosity faced when images of its work area failed to arrive. [NASA’s 2019 review](https://assets.science.nasa.gov/content/dam/science/psd/resources/senior-review/PMSR19_NASA_Response_Tagged.pdf) gave MRO relay support high priority within its budget. A tighter budget could instead limit testing, and [the orbiter’s own science schedule](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf) can compete for time. If the operator denies the rover priority, the rover may have to wait for another pass even if the radios are compatible.
