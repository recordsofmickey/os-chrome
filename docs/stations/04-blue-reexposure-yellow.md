# Station 04: Blue re-exposure and yellow developer

Status: **stub**. Steps 8 to 10 of the [process sequence](../02-process-sequence.md).

## Purpose

Make the remaining silver halide in the top, blue-sensitive layer developable, then develop it into yellow dye.

- `[KNOWN]` Blue light is applied from the emulsion (top) side. The yellow filter layer, now opaque, keeps it from reaching the middle layer [R1].
- `[KNOWN]` Stray light hitting the base side must be avoided [R1].
- `[KNOWN]` The yellow developer works like the cyan developer, with a yellow coupler [R1].

## Re-exposure

- `[KNOWN]` Printed through the emulsion surface with a blue glass filter. Too much light gives unwanted yellow dye in the magenta layer; too little leaves yellow-layer silver halide unexposed. Optimum intensity must be set and controlled per printer [R4-3].
- `[KNOWN]` Filter: Fish-Schurman LB3 (nominal 2.2 mm). Dose: **230 µW·s/cm²** [R6].
- `[KNOWN]` Cousins reported that LB3 was no longer available to him in 2021 and used 5 mm SCHOTT BG25 at 230 µW·s/cm² in his Super 8 trial [R27].
- `[KNOWN]` SCHOTT's BG25 datasheet gives internal transmittance for a 1 mm reference thickness [R31]. It does not give the total transmission of Cousins's 5 mm sample or the original LB3.
- `[KNOWN]` Kodak's service manual shows a separate heat-absorbing glass in the blue printer [R32, pp. 61–62].
- `[KNOWN]` The yellow filter layer blocks blue light from the green layer, but not stray blue light entering through the base. Underprinting leaves yellow-layer silver halide that then develops in the magenta developer [R6].
- `[KNOWN]` Same closed-loop lamp control as the red printer [R6].
- `[KNOWN]` Yellow developer: 3:00 at 37.8 ±0.06 °C, then wash 2:00 at 38 ±1 °C. Two-part solution; replenishment 44.3 mL/ft² of each part [R4-4] [R4-5].
- `[SPECULATIVE]` Narrowband blue LED array, around 450 nm, emulsion side only, with baffles against light reaching the base side. This is a candidate for testing, not a match to the K-Lab spectrum or dose. Assess it at the film plane and check for yellow dye in the magenta layer.
- `[SPECULATIVE]` Photodiode feedback, dose tied to line speed.

## Chemistry

- `[KNOWN]` K-14M yellow developer was a two-part solution; Part B was a separate kit that had to be warmed and dissolved [R4-4].
- `[KNOWN]` Patent R7 covers specific yellow developer compositions, with a diffusible acylacetanilide yellow coupler [R7].
- `[KNOWN]` Patent R7 gives a complete yellow developer with an α-pivalyl-acetanilide coupler at 2.0 g/L. See the [reference process](../reference-process-us3658525.md).
- `[INFERRED]` A separately packaged Part B suggests a coupler that is hard to keep dissolved or stable once mixed.

## Process parameters

To be documented.

## Hardware

- `[SPECULATIVE]` Same pattern as [station 03](03-red-reexposure-cyan.md).

## Process control

- `[SPECULATIVE]` Blue density on the control strip.

## Hazards

See [safety-and-waste.md](../safety-and-waste.md).

## Open questions

See [open-questions.md](../open-questions.md#colour-developers).
