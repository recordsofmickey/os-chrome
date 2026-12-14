# Station 03: Red re-exposure and cyan developer

Status: **stub**. Steps 5 to 7 of the [process sequence](../02-process-sequence.md).

## Purpose

Make the remaining (undeveloped) silver halide in the bottom, red-sensitive layer developable, then develop it into cyan dye.

- `[KNOWN]` Red light is applied through the base [R1].
- `[KNOWN]` The cyan developer contains a colour developing agent and a cyan coupler, both colourless in solution. Oxidised developer reacts with the coupler to form cyan dye in the layer [R1].

## Re-exposure

- `[KNOWN]` Printed through the base with a red glass filter. All red-layer silver halide must be exposed without exposing the blue and green layers. Some green-sensitive layers have slight red sensitivity, so red intensity must be accurately controlled [R4-3].
- `[KNOWN]` Filter: Corning 2403 (nominal 2.5 mm) or Fish-Schurman IR15 (nominal 1.4 mm). Dose: **1000 µW·s/cm²** [R6].
- `[KNOWN]` In his 2021 Super 8 trial, Adrian Cousins reported using 1000 µW·s/cm² through a 5 mm Kopp 2403 filter [R27].
- `[KNOWN]` The historical Corning transmission table includes 2403 [R29]. Kopp publishes a separate 2403 curve and lists a nominal thickness range of 1.4–4.6 mm [R30]. Neither source is a measurement of Cousins's 5 mm sample.
- `[KNOWN]` Kodak's service manual shows opal glass and two heat-absorbing glasses separate from the red colour filter [R32, pp. 57–60, 63–64].
- `[KNOWN]` Each printer has a lamp, lamphouse and photodetector. An embedded computer measures the delivered exposure and adjusts lamp voltage to hit the setpoint. At power-up the lamps sweep from lowest to highest voltage to build a voltage table [R6].
- `[KNOWN]` An air squeegee dries the film surface just before the red printer [R6].
- `[KNOWN]` Cyan developer: 2:00 at 37.8 ±0.06 °C, then wash 2:00 at 38 ±1 °C. Replenishment 92.1 mL/ft² [R4-5].
- `[SPECULATIVE]` Narrowband red LED array, around 650 nm, across the full film width, on the base side. This is a candidate for testing, not a match to the K-Lab spectrum or dose. Assess it at the film plane and check for unwanted exposure in the other layers.
- `[SPECULATIVE]` Photodiode feedback to hold dose constant; dose tied to line speed.
- `[INFERRED]` Dose must be high enough to fully fog the red layer, while wavelength must stay outside the sensitivity of the other two layers.

## Chemistry

K-14M formulas are unknown. Closest documented source: a Kodak patent on colour developers for reversal processing with the couplers in solution [R7]:

- `[KNOWN]` Developing agents: N-alkyl-N-alkoxyalkyl-p-phenylenediamines, for example N-ethyl-N-methoxyethyl-3-methyl-p-phenylenediamine [R7].
- `[KNOWN]` Cyan couplers in the examples: a naphthamide (naphthol) coupler and phenol couplers [R7].
- `[KNOWN]` Solvents and additives to keep couplers dissolved, such as hexylene glycol and polyoxyethylene; pH range 10 to 14 [R7].
- `[INFERRED]` That this patent describes Kodachrome chemistry comes from a forum post [R10], not from the patent. Treat as a strong lead.

- `[KNOWN]` Patent R7 gives a complete cyan developer for coupler-free film, including a named naphthol cyan coupler at 1.65 g/L. See the [reference process](../reference-process-us3658525.md).

Key unknowns: the exact K-14M agent and coupler, and how the published formula behaves at 37.8 °C.

- `[KNOWN]` Aeration of the cyan developer causes high red density in the yellow and magenta patches and in D-min [R4-8]. Keep air out: no leaky pumps, weirs high enough.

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
