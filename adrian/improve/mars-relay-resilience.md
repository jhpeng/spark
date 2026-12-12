# Mars relay resilience improvements

- **Previous iteration:** 004-mars-relay-resilience
- **Agent sector medians** — Evidence grounding 5, Probability coherence 5, Calibration 3, Causal depth 4, Resolvability 5, Integration 4, Topic leverage 5. Calibration was lowest at 3/5. Visualization was unscored because published 3D scenes were unavailable.
- **Human review** — `approve` for the revised results after `changes: fix R3, R4 and R6`. All six requirements passed. The reviewer supplied no sector scores.
- **Calibration** — No outcomes were due on 12 December 2026. No resolved outcome had a pre-deadline snapshot, so there was no Brier score or prior miss to address.

### I1 — Estimate lost bookings and partner returns from the same incidents

The [relay records](../../wiki/tech/mars-relay-resilience.md) show traffic redistribution after MAVEN, Odyssey’s shutdown and Perseverance’s radio recovery. None links a cancelled commitment to a partner’s timely return. Seek operator schedules, cancellation causes, effective funding or access withdrawals, replacement assignments and Earth telemetry records for these incidents and comparable five-year windows. Include users without backups, denied requests and failed transfers. Count each history once. Use the records to reassess `missed-pass-after-partner` (54%) and `missed-pass-after-no-partner` (35%), then `outage-science-after-partner` (60%) and `outage-science-after-no-partner` (40%) among histories with losses. Retain uncertainty where records are incomplete.

Preserve the [November comparison](../../forecasts/international-space-exploration.md#revision-history) by testing a sole December 2046 loss still affecting an active user in 2047, any regular provider and documented takeover in an existing slot. Verify the public operator or commercial allocator. Match fresh post-onset acquisition, relay during that interruption and Earth receipt within 720 hours inclusive, with acquisition and receipt in 2047–2051 UTC. Catalogue dates alone leave receipt uncertain. Missing delivery evidence can leave a confirmed loss intact. **Sectors** Ca, G, R. **Size** 3–4 tickets.

### I2 — Vary booking duration, annual risk and partner access together

After `mars-partner-relay`, replacing three sustained years with two cuts loss from 54% to 44.17%. Keeping three years and reducing annual risk from ⅓ to ¼ gives 44.18%. Both reverse the [outlook](../../forecasts/index.md) to no loss. The [published scenarios](../../forecasts/international-space-exploration.md#what-would-change-the-result) hold average access fixed when changing sustained use. At 50% sustained use in both histories, reweighting access by the share of sustained users among losses changes joint success from 23.75% to 21.93%.

Publish the coupled tests under both early histories, including changes to the shorter campaigns. Vary delivery after access as well. At 80% delivery, 62.5% access ties the early recovery choice and 60% access selects failure at 48% recovery. Report the six paths, total loss, joint success and recovery given loss separately. Recheck the timeline’s transfer to the early sample subset, where the existing totals permit 23.33–90% loss and, under the assumed loss share, 33.33–100% recovery. **Sectors** Ca, D, Co, I. **Size** 2 tickets.

### I3 — Test simultaneous demand when the busiest or only compatible relay fails

The Trace Gas Orbiter (TGO) carried 69.9% of reported mixed traffic in February–May 2026. Spare capacity and the frequency of sole-partner failure remain unknown. Among losses after early partner science, 75% access allows at most 25% with the sole compatible partner unavailable throughout. If 10% of the 87.5% sustained-use group face separate refusals, that ceiling falls to 16.25%. Check overlap before subtracting refusals.

Use [operator records and agreements](../../wiki/tech/mars-relay-resilience.md) to compare concurrent requests with and without TGO. Identify operating cost shares separately from test fees, funded priority, competing science, slot control, replacement radio tests and actual decisions. Estimate access under both 2036 histories, including engineering cooperation without early science. Revisit the assumed 80% delivery after access with timed successes and failures. **Sectors** D, Ca, G. **Size** 2–3 tickets.

### I4 — Separate no active mission from uninterrupted service

The [2051 no-loss outcomes](../../forecasts/international-space-exploration.md) combine 10% inactivity with 36% active without loss after early partner science, and 30% with 35% without early science. Surface activity in five historical windows draws on long missions and shared funding. For the deferred activity fork, track funded missions through cancellation, landing, extension and shutdown. Test the 90% / 70% activity assumptions, split out confirmed absence under each 2036 history and distinguish an active user with no commitments from one whose bookings all worked. Recompute downstream paths and the outlook. **Sectors** Ca, D, L. **Size** 2–3 tickets.

### I5 — Measure full service restoration after the first returned observation

The [timely delivery test](../../forecasts/international-space-exploration.md#how-to-score-a-mars-relay-interruption-in-2047-2051) needs one measurement. A 2005 direct link left about 5.7 Mbit after engineering while routine science required tens of Mbit. For the deferred restoration forecast, obtain scheduled science volume, engineering priority, actual deliveries, discarded files and backlog by date. Define a sustained throughput target and a backlog clearance deadline. Compare restoration after timely partner return with restoration via domestic or direct links when partner delivery misses. **Sectors** D, R, L. **Size** 2–3 tickets.

### I6 — Test delivery during shared ground processing failure

An ESA orbiter and antenna can still rely on NASA processing. Ground-only failures fall outside the booked orbiter loss test. For the [deferred ground outage](../../open-questions.md#can-separately-led-exploration-programs-keep-operating-when-shared-support-is-unavailable), map shared functions, identify an independent processor and match a dated outage to a delivered observation while the shared function was unavailable. Use the 2005 network loss and 2016 Curiosity delay as comparisons. Define a separate forecast with an observable handoff, deadline and evidence for failure. **Sectors** D, G, R. **Size** 2–3 tickets.

### I7 — Score the latest eligible Mars relay revision

The [prediction ledger](../predictions.tsv) holds two 12 December 2026 versions of `missed-pass-after-no-partner` and its complement. A simulated resolution selected 28% / 72% over the revised 35% / 65% because the reader takes the first tied date. Before scoring, change the tie rule to select the last eligible revision on that date and the matching child paths (3.5% / 5.25%). Test the tie with fictional results outside the real ledger and retain both vintages. In the [English](../../forecasts/international-space-exploration.md#evidence-and-assumptions) and [Taiwan editions](../../forecasts-tw/international-space-exploration.md), distinguish the 134 snapshots before revision from the 138 after it or remove the volatile count. **Sectors** Ca, I. **Size** 1–2 tickets.

### I8 — Restore the 2036 relay explanations in both inspectors

The shared 2036 paragraph appears in [English](../../forecasts/international-space-exploration.md) and [Taiwan Traditional Chinese](../../forecasts-tw/international-space-exploration.md), but the `mars-partner-relay` and `no-mars-partner-relay` inspector fields are empty in each. Format the rationale and 2031 review signals using the forecast template. Verify service lives, replacements and signed allocations appear when either outcome is selected. Check all ten relay outcomes in each rendered edition, preserving the 75% / 25% estimates and November cutoff for 2036. **Sectors** I, R. **Size** 1 ticket.
