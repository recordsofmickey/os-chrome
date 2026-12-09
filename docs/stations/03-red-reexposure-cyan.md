# Station 03: Red re-exposure and cyan developer

Status: **stub**. Steps 5 to 7 of the [process sequence](../02-process-sequence.md).

## Purpose

Make the remaining (undeveloped) silver halide in the bottom, red-sensitive layer developable, then develop it into cyan dye.

- `[KNOWN]` Red light is applied through the base [R1].
- `[KNOWN]` The cyan developer contains a colour developing agent and a cyan coupler, both colourless in solution. Oxidised developer reacts with the coupler to form cyan dye in the layer [R1].

## Re-exposure

- `[KNOWN]` Printed through the base with a red glass filter. All red-layer silver halide must be exposed without exposing the blue and green layers. Some green-sensitive layers have slight red sensitivity, so red intensity must be accurately controlled [R4-3].
- `[KNOWN]` Cyan developer: 2:00 at 37.8 ±0.06 °C, then wash 2:00 at 38 ±1 °C. Replenishment 92.1 mL/ft² [R4-5].
- `[SPECULATIVE]` Narrowband red LED array, around 650 nm, across the full film width, on the base side.
- `[SPECULATIVE]` Photodiode feedback to hold dose constant; dose tied to line speed.
- `[INFERRED]` Dose must be high enough to fully fog the red layer, while wavelength must stay outside the sensitivity of the other two layers.

## Chemistry

To be documented. Key unknowns: which colour developing agent, which coupler, and how to keep a coupler stable in solution.

## Process parameters

To be documented.

## Hardware

- `[SPECULATIVE]` Light-tight re-exposure box between the wash and the cyan tank, then the same tank design as the [first developer](02-first-developer.md).
- `[SPECULATIVE]` Squeegee plus short spray rinse at the exit to keep cyan developer out of the yellow tank.

## Process control

- `[SPECULATIVE]` Red density on the control strip.

## Hazards

Colour developing agents are skin sensitisers. See [safety-and-waste.md](../safety-and-waste.md).

## Open questions

See [open-questions.md](../open-questions.md#colour-developers).
