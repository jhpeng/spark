---
title: "From booster recovery to repeat orbital delivery"
kind: concept
era: null
status: draft
grounding: plausible
depends_on:
  - "[Reusing orbital launch stages](../tech/orbital-launch-stage-reuse.md)"
  - "[Using comparable projects to estimate a base rate](./reference-class-evidence.md)"
  - "[Physical laws](../../canon/laws.md)"
---

# From booster recovery to repeat orbital delivery

## Summary

A recovered first stage adds to orbital launch capacity when an operator can fly it again, reach the payload's agreed trajectory and repeat the service across a calendar year. Reaching that cadence requires hardware, launch slots and compatible payloads to be ready together. The gap between recovery and recurring delivery matters to customers who need several launches on a schedule. [Stage reuse and delivery records](../tech/orbital-launch-stage-reuse.md)

## Observed milestones

The comparison uses reported local flight dates and a cutoff of 2 December 2026. A qualifying delivery takes a payload to its agreed orbit or injection trajectory on a core recovered from an earlier orbital launch attempt. Count each successful launch once. Six deliveries in a calendar year is the comparison threshold. The dates for open intervals give elapsed days through the cutoff under the evidence available. [Counting rule and flight records](../tech/orbital-launch-stage-reuse.md)

| Programme | First recovery | Same-core reflight and delivery | Six qualifying deliveries in one calendar year |
|---|---|---|---|
| Falcon 9 | 21 December 2015. The specific core used on SES-10 was recovered on CRS-8 on 8 April 2016. [SpaceX chronology](https://www.spacex.com/mission/) · [CRS-8 recovery](https://www.youtube.com/watch?v=sYmQQn_ZSys) | SES-10 launched successfully on 30 March 2017, **465 days** after the programme's first recovery and **356 days** after recovery of the same core. The satellite began commercial service in May. [SES-10 mission kit](https://spacex.com.pl/files/2017-10/finalses10presskit.pdf#page=1) · [SES annual results](https://www.ses.com/sites/ses_v2/files/2018-02/180222_FY%202017_Press%20Release_FINAL_0.pdf#page=11) | SpaceX reported five reflown launches in 2017. Six matched civil and commercial missions establish the threshold by 7 August 2018. The elapsed time was at most **495 days** from the first qualifying delivery or **960 days** from the first programme recovery. The exact sixth launch remains open. [SpaceX testimony](https://science.house.gov/_cache/files/a/e/aedba5b7-5bc2-4a58-8ffb-f601ff937840/BFB682FE6A54888785F5CC396CA4EED0E1B72DE7F10606728ABF61DE2264A443.hhrg-115-sy16-wstate-hkoenigsmann-20180117.pdf#page=3) · [Six matched flights](../tech/orbital-launch-stage-reuse.md#falcon-9) |
| New Glenn | 13 November 2025 on NG-2. [Blue Origin flight report](https://www.blueorigin.com/news/new-glenn-launches-nasa-escapade-lands-fully-reusable-booster) | NG-3 flew the same core on 19 April 2026, **157 days** later, and left BlueBird 7 below its agreed orbit. A first qualifying delivery remained unverified **384 days** after recovery. [NG-3 core assignment](https://www.blueorigin.com/news/new-glenn-ng-3-mission) · [NG-3 flight](https://www.blueorigin.com/missions/ng-3) · [AST SpaceMobile's orbital outcome](https://www.sec.gov/Archives/edgar/data/1780312/000149315226018012/ex99-1.htm) | Unverified through the cutoff. [New Glenn records](../tech/orbital-launch-stage-reuse.md#new-glenn) |
| Long March 10B | 10 July 2026. [CASC flight report](https://www.spacechina.com/n25/n2014789/n2014804/c4646845/content.html) | A qualifying delivery remained unverified **145 days** after recovery. CASC stated a reuse target. [CASC flight report](https://www.spacechina.com/n25/n2014789/n2014804/c4646845/content.html) · [CASC launch list](https://file.spacechina.com/n25/n142/n152/n657792/c3556658/content.html) | Unverified through the cutoff. [Long March 10B records](../tech/orbital-launch-stage-reuse.md#long-march-10b-and-zhuque-3) |
| Zhuque-3 | 19 August 2026 on Y2, **259 days** after the unsuccessful Y1 recovery attempt on 3 December 2025. [LandSpace Y1 report](https://www.landspace.com/news-detail.html?itemid=66) · [LandSpace Y2 report](https://www.landspace.com/news-detail.html?itemid=76) | A qualifying delivery remained unverified **105 days** after the Y2 recovery. LandSpace reported reuse of the recovered stage as subsequent work. [LandSpace Y2 report](https://www.landspace.com/news-detail.html?itemid=76) | Unverified through the cutoff. [Zhuque-3 records](../tech/orbital-launch-stage-reuse.md#long-march-10b-and-zhuque-3) |

The observed intervals measure different events and have unequal follow-up. The cases were selected from programmes with documented recoveries. One fleet has a verified six-delivery year, and several histories remain open. Falcon's timing illustrates a feasible path. Estimating a success frequency would require a defined population, comparable follow-up and evidence on stalled or cancelled programmes. [Reference-class method](./reference-class-evidence.md) · [Flyvbjerg, 2006](https://www.pmi.org/learning/library/nobel-project-management-reference-class-forecasting-8068)

## Validation

Let *R*, *U*, *S* and *D* count annual opportunities to fly a ready recovered core, fly an available upper stage, use a launch site and carry a compatible payload mission, respectively. A rideshare occupies one mission slot. Each qualifying delivery needs one opportunity of each kind and hardware capable of delivering the payload to the agreed trajectory. The annual count is therefore at most `min(R, U, S, D)`. The realised count can be lower when opportunities occur at incompatible times, when a launch slot cannot serve the agreed trajectory or when a flight fails. [Physical laws](../../canon/laws.md)

| Illustrative assumptions | Calculation | Annual upper bound |
|---|---|---|
| Eight recovered-core opportunities, seven upper-stage opportunities, eight site slots and seven payload missions | `min(8, 7, 8, 7)` | 7 |
| A site outage removes three slots with no replacement within the year | `min(8, 7, 8 − 3, 7)` | 5 |
| Separately, losing a major buyer removes three compatible missions with no replacement within the year | `min(8, 7, 8, 7 − 3)` | 4 |

Either loss can put six deliveries out of reach in that year. A shared outage can delay several planned launches at once, as Blue Origin's May 2026 pad accident and subsequent restoration illustrate. The table uses assumed losses. [Blue Origin pad recovery report](https://www.blueorigin.com/news/new-glenn-return-to-flight)

## Consequences

An external constellation customer can fund several launches in a campaign. A vertically integrated operator can instead allocate flights to deploy its own constellation. Either can help a fleet accumulate repeated service, provided compatible payloads arrive in time. Where one buyer fills much of the manifest, a pause in its deployment can leave several ready slots unused. Access for a different buyer depends on spare slots suited to its mission and on the operator's willingness to sell them. [Iridium campaign report](https://investor.iridium.com/2019-01-11-Iridium-Completes-Historic-Satellite-Launch-Campaign) · [SpaceX September-quarter filing](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm) · [Stage reuse and buyer access](../tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)

## Open questions

- Which completed flights identify the recovered core and confirm delivery to the agreed trajectory? Match dated launch records with customer acceptance or orbital evidence before adding a mission to a calendar-year tally. [Flight records](../tech/orbital-launch-stage-reuse.md)
- Which funded payloads, accepted reservations and usable site and upper-stage opportunities fall in the same calendar year? Compare those records and actual deliveries to test whether a fleet can sustain the cadence through a disruption. [Launch service procurement](../society/launch-service-procurement.md) · [Stage reuse and buyer access](../tech/orbital-launch-stage-reuse.md#what-launch-cadence-tells-a-customer)
