# What we know so far

A summary of what the sources in this project add up to, as of December 2026. Details and sources are on the linked pages.

## 1. It has been done, also at home

Kodachrome has been processed in colour at least five times since the last commercial line closed in 2011: Stephen Frizza (2012), Kelly-Shane Fuller (2017 to 2020), Paweł Pająk (2019), VSCO (around 2018 to 2020) and Adrian Cousins (2021), the last one in a kitchen with a Lomo tank. See [prior work](prior-work.md).

It's laborious and the results vary, but "impossible" is not true.

## 2. A simplified process already exists

The home recreations share the same simplifications:

| Simplification | Instead of (K-14M) | Evidence |
|---|---|---|
| White light before the magenta developer | Chemical fogging agent | Pająk, Fuller, Cousins, and the 1938 patent [R11] [R26] [R27] [R28] |
| Colour development at 20 °C with longer times | 37.8 °C ±0.06 | Cousins [R27] |
| Ferricyanide bleach and fix, or a C-41 bleach-fix | Conditioner, ferric EDTA bleach, fix | Pająk, Cousins [R11] [R27] |
| Hand tank, film taken off the spiral for re-exposure | Continuous machine | Cousins [R27] |

Cousins' sequence is effectively the minimal process: see [prior work](prior-work.md#adrian-cousins-2021-r27).

## 3. Cousins reported using Kodak's nominal doses with a different optical setup

`[KNOWN]` In his 2021 Super 8 trial, Cousins reported red 1000 µW·s/cm² through 5 mm Kopp 2403 and blue 230 µW·s/cm² through 5 mm SCHOTT BG25 [R27]. Those are the same numerical doses as in the K-Lab theory guide [R6].

`[INFERRED]` Equal energy per unit area does not show that the spectra or film-layer exposures match. See the [red](stations/03-red-reexposure-cyan.md#re-exposure) and [blue](stations/04-blue-reexposure-yellow.md#re-exposure) stations.

## 4. Colour is easy, the Kodachrome look isn't

Everyone got colour with simple, available couplers. Nobody reported the look of Kodachrome 64:

- Pająk: colour clearly present, but far from the look he wanted [R11].
- Fuller: wrong balance, some wrong colours, thin slides at first [R26].
- VSCO: even after two years, the result needed digital contrast and channel corrections [R25].

This confirms the project's starting point: **the dyes, so the couplers, decide the look.** See [principles](00-principles.md#the-reference-kodachrome-64).

Coupler sets that are documented and buyable:

| Source | Cyan | Magenta | Yellow |
|---|---|---|---|
| 1938 patent [R28], used by Cousins | 2-Phenylphenol | 1-Phenyl-3-methyl-5-pyrazolone | Acetoacetanilide |
| Pająk 2019 [R11] | 1-Naphthol | 4-Nitrophenylacetonitrile | p-Chloroacetoacetanilide |

## 5. The recurring practical problems

- **Density and contrast:** thin slides and low D-max (VSCO, Fuller) [R25] [R26].
- **Base fog and roll-to-roll variation** from aged film (Fuller) [R26].
- **Chemistry that doesn't keep:** colour developers mixed as one-shot solutions (Frizza, and couplers added just before use by Pająk and Cousins) [R11] [R12] [R27].

## 6. Nobody measured against a target

Every attempt was judged by eye or corrected digitally. None published dye curves or densities next to Kodachrome 64. That is the gap this project can fill: shared formulas plus a measurable reference (data sheet E-88) [R5], now on [Kodachrome 64 reference curves](kodachrome-64-reference.md), with a [compare tool](tools/compare.md) for test results.

## What's left

The process question is largely answered. The open work comes down to:

1. **Which couplers get closest to the Kodachrome 64 dyes.** [Issue #5](https://github.com/recordsofmickey/os-chrome/issues/5) (the reference curves) and [issue #21](https://github.com/recordsofmickey/os-chrome/issues/21) (coupler tests on black-and-white film).
2. **How to raise D-max and contrast.**
3. **How to control fog on old film.**
4. **New coupler-free film**, for anything beyond expired stock. See [getting film](film.md).
