# Station 05: Magenta developer with fogging agent

Status: **stub**. Steps 11 and 12 of the [process sequence](../02-process-sequence.md).

## Purpose

Develop the remaining silver halide, which by now is only in the middle (green) layer, into magenta dye.

- `[KNOWN]` The magenta developer contains a chemical fogging agent that makes the remaining silver halide developable, plus a magenta coupler that forms insoluble magenta dye [R1].
- `[KNOWN]` The manual describes it as a reversal agent that nucleates the remaining silver halide [R4-3].
- `[KNOWN]` Magenta developer: 4:00 at 37.8 ±0.06 °C, the longest developer step. Replenishment 86.5 mL/ft² [R4-5].
- `[KNOWN]` The wash after the magenta developer is called the most critical wash in the process [R4-3].
- `[INFERRED]` No light re-exposure is used because the middle layer can't be reached selectively from either side.

## Chemistry

The K-14M fogging agent is still unknown. The best documented candidates:

- `[KNOWN]` Kodak patented amine boranes, including tert-butylamine borane (TBAB), as nucleating agents added directly to a colour developer, replacing light re-exposure [R8].
- `[KNOWN]` Kodak's E-4 process used exactly that: a colour developer with CD-3 and TBAB (sold as Kodak Reversal Agent RA-1) [R9].
- `[INFERRED]` A K-14 magenta developer with an amine borane is plausible but **not confirmed**. Other documented fogging agents for colour developers include sodium borohydride and stannous complexes.
- `[SPECULATIVE]` For a modern process, compare TBAB with the stannous reversal chemistry used in E-6, which is much less toxic, if it can work in the same bath as a colour developer and coupler.

- `[KNOWN]` Patent R7 allows 0 to 2 g/L of a chemical fogging agent in the magenta developer, and R8 gives 10 to 100 mg/L as the preferred range for boron compounds in a colour developer.
- `[KNOWN]` A full published alternative: fog in a separate potassium borohydride bath (0.10 g/L, 1 minute) before a magenta developer without fogging agent. Full formulas: [reference process](../reference-process-us3658525.md).

- `[SPECULATIVE]` Safest option: white-light re-exposure instead of a chemical. See [safer-chemistry.md](../safer-chemistry.md#s7-white-light-instead-of-chemical-fogging).

**TBAB is highly toxic.** See [safety-and-waste.md](../safety-and-waste.md) before any experiment.

## Process parameters

To be documented.

## Hardware

- `[SPECULATIVE]` Same tank pattern as the other developers. No light box needed.

## Process control

- `[SPECULATIVE]` Green density on the control strip.
- `[INFERRED]` Incomplete development in stations 03 or 04 shows up here as magenta contamination in the cyan or yellow layers.

## Hazards

See [safety-and-waste.md](../safety-and-waste.md).

## Open questions

See [open-questions.md](../open-questions.md#fogging-agent).
