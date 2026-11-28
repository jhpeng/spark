---
date: 2026-11-28
topic: Winter power for lunar industry
---

# Session: Winter power for lunar industry

## Ideas discussed

- **Inherited user premise.** An initial South Pole outpost can share infrastructure with later factories. The existing draft considers a fission park, solar and storage, and supply from orbit.
- **Observed procurement and modeled terrain.** NASA announced early solar and storage component awards on 7 November 2026 and sought a 20 kWe reactor on 23 November. A published illumination model finds 112 hours of uninterrupted shadow at a brighter Connecting Ridge point and 66 hours at a Shackleton rim point with lower mean illumination. NASA's 150-hour benchmark comes from a mobility survival case. Stationary generation depends on the chosen array site and recharge profile. [Procurement and primary research](../wiki/tech/lunar-south-pole-industrial-power.md)
- **Agent extrapolation and physical validation.** An isolated 40 kW load over the 150-hour stress case requires 6 MWh at the load. A separate source that delivers 20 kW throughout halves that requirement. Supplying 500 kW needs 75 MWh. The assumed 50 kW standby case uses 7.5 MWh when most production can pause. Real storage allowances depend on usable capacity, conversion and distribution losses, aging and reserve policy. Successive shadows can strain the store when a short recharge separates them. [Winter power balances](../wiki/tech/lunar-south-pole-industrial-power.md)
- **Agent extrapolation and adoption.** An outpost sponsor could buy continuous service for essential systems, with industrial customers buying interruptible supply. In the existing dry-regolith production model, ten tonnes per year would take about 2,430 operating hours at 100 kW. Actual operations need enough usable production time after accounting for restart and storage losses. A shared grid can reduce landed storage and can expose several users to a single feeder failure. A customer that needs steady industrial power has reason to fund reserves and repairs. [Batch production example](../wiki/tech/lunar-south-pole-industrial-power.md)

## Decisions

- Apply this reasoning to `lunar-local-supply` and the industrial extensions of `state-funded-expansion` and commercial demand branches. The power balances use ordinary conservation of energy and apply to alternate generation architectures within those scopes. The canon timeline establishes the present-day location of humans, which is consistent with this future scenario. [Known physics](../canon/laws.md) · [Canon timeline](../canon/timeline.md)
- Use winter power available at the customer connection as revision evidence for the 2041 pilot and 2046 industrial park. A plant can have substantial output on an interruptible schedule. The forecast evaluates both continuous power and accepted production. The terrain models and procurement steps inform the existing estimates, whose positive outcomes require several joint conditions. [Lunar industry milestones](../forecasts/lunar-expansion.md#lunar-industry-milestones)

## Entries created or changed

- [South Pole industrial zoning and hybrid power](../wiki/tech/lunar-south-pole-industrial-power.md) — updated draft and Taiwan Traditional Chinese counterpart.
- [Lunar expansion](../forecasts/lunar-expansion.md) — added revision evidence to the 2041 and 2046 industrial forks in both languages.

## Open questions

- The [megawatt power question](../open-questions.md#can-a-megawatt-lunar-power-system-secure-authorization-supply-and-sustained-industrial-demand) now specifies the observations needed to distinguish fitted capacity, power available in shadow and backup service. The relevant field records include power at the user connection, recharge, restart time, and which party pays for reserve capacity and repairs.
