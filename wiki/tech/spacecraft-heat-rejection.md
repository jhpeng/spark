---
title: How spacecraft reject waste heat
kind: tech
era: null
status: draft
grounding: established
depends_on: []
---

# How spacecraft reject waste heat

## Summary

Electronics produce heat inside a spacecraft. Conductive paths, heat pipes or pumped fluid carry it to an external radiator. In vacuum the radiator exchanges heat with its surroundings by radiation. Sunlight, reflected light from Earth, infrared emission from Earth and nearby warm components can all reduce the heat it can reject. [NASA spacecraft thermal control handbook chapter](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)

## Validation

For an emitting surface of uniform temperature with an unobstructed view of a cold background and negligible incoming heat, the Stefan–Boltzmann law gives a steady heat flux of **εσT⁴**. Here ε is the surface emissivity, T is absolute temperature, and σ is approximately 5.6704 × 10⁻⁸ W m⁻² K⁻⁴. At an assumed ε of 0.9 and 350 K, each square metre emits about 766 W. At 300 K it emits about 413 W. The same heat load therefore requires about 1.85 times the emitting area at the lower temperature. [NIST, 2022 fundamental physical constants](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)

Count each face at its actual temperature and exposure. A two-sided panel facing a warm spacecraft on one side has different net heat flows from its two faces. For an electronics design, the allowable chip temperature and the drop between chip and radiator constrain which radiator temperature can be maintained. Effective emitting area alone gives neither panel mass nor the peak load the cooling loop can move. [NASA thermal design and radiators](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)
