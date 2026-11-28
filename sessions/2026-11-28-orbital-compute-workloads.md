---
date: 2026-11-28
topic: Independent and shared computing workloads in orbit
---

# Session: Independent and shared computing workloads in orbit

## Ideas discussed

- The user asked for an autonomous extension of an important existing inference. The orbital computing forecast already measures paid installed capacity in use across one operator. This session asks what kinds of work that fleet could deliver.
- Adaspace disclosed on 25 November 2026 that the China Academy of Information and Communications Technology tested its satellites in orbit. The filing reports training and inference on Qwen3-32B, a 45-minute 33-second training run and cooling designed to support a 10 kW-class payload. A separate prospectus identifies SenseTime orders for the development of two satellites. These are observations about a flight test and equipment procurement. [Flight evidence and equipment orders](../wiki/tech/orbital-data-centers.md)
- Agent extrapolation. A fleet can build a repeat market one satellite at a time if a customer can stage inputs and each job fits on one spacecraft. At 10 kW of installed IT capacity per spacecraft and 50% paid utilisation, 200 spacecraft supply an average paid load of 1 MW. Buyers could finance replacements with recurring orders. [Fleet sizing](../wiki/tech/orbital-data-centers.md#independent-jobs-and-training-across-satellites)
- Agent extrapolation. Training that synchronises work across spacecraft adds link wait and fault recovery to the cost of a delivered result. For an illustrative step with 10 seconds of computation and 100 GB of required serial transfer, a 100 Gbit/s link would leave at most 56% of the step for computation. At 800 Gbit/s with the same assumptions the bound is 91%. The first rate comes from a two-satellite flight test and the second from a short ground-bench link. Measurement must cover the full topology and recovery over a customer job. [Physical checks and the terrestrial training precedent](../wiki/tech/orbital-data-centers.md#independent-jobs-and-training-across-satellites)

## Decisions

- The extrapolation applies to orbital computing as an optional part of the existing industrial and public-support branches. Either class of work can coexist with the other or stay on Earth. Under the [physical laws](../canon/laws.md), energy, radiation and light-speed limits still apply. The [2026 timeline](../canon/timeline.md) places no additional constraint on the comparison.
- The milestones and conditional estimates carry forward. Flight and equipment evidence makes a candidate supply path more concrete. The estimates still depend on repeat end-customer payments, actual paid utilisation and delivery costs.

## Entries created or changed

- [Orbital data centers](../wiki/tech/orbital-data-centers.md) updated as a draft with the flight evidence and the two engineering checks.
- [Orbital computing forecast](../forecasts/orbital-computing-market.md) updated with a route to the 2051 gate through independent jobs and a test for sustained shared jobs.
- [Open questions](../open-questions.md) updated with the separate evidence needed for repeat standalone work and paid work spanning spacecraft.

## Open questions raised

- Which terrestrial customers can stage inputs and accept repeat paid batches, and at what delivered cost relative to ground supply?
- Which processors and spacecraft participated in an accepted shared job? What do the sustained link rates, failed steps and restart times imply for the cost to reach the same model quality?
