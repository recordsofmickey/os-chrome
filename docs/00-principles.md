# Principles

## Goal

Make the process **understood and buildable**, not build it. Three layers:

1. **Understand:** how K-14 works and why each step is there, from primary sources.
2. **Simplify:** the minimum process that still gives a full-colour image, with safer chemistry where possible.
3. **Keep the look:** a simplified process only counts if the result stays close to **Kodachrome 64**.

The end result is documentation that lets someone else build a process and machine with confidence. This project doesn't build machines or offer processing; anyone may use the documentation to do so (see the license).

Historical accuracy matters only where it helps. A modern version can, and probably should, use different chemicals, light sources and controls than the original.

## The reference: Kodachrome 64

"The Kodachrome look" is made measurable by using Kodachrome 64 as the reference:

- `[INFERRED]` The look comes mainly from the dyes (set by the couplers in the colour developers), the thin coupler-free layers (sharpness), the steep curve with deep D-max, and interimage effects between layers.
- `[INFERRED]` Most simplifications (fewer washes, white-light fogging, bleach-fix) mainly affect consistency, as long as development runs to completion. **Coupler choice affects the look most.**
- `[SPECULATIVE]` Targets: the dye density curves, characteristic curve and spectral sensitivity in Kodak data sheet E-88 [R5]. A process variant keeps the look if its results land close to those curves. The curves are on [Kodachrome 64 reference curves](kodachrome-64-reference.md).
- Why K-64: it is the best-documented Kodachrome, Kodak's K-14M control film was K-64 [R4-8], and it is the expired Kodachrome most often found for testing.

## Evidence levels

| Tag | Use when | Requirement |
|---|---|---|
| `[KNOWN]` | It is documented for this or the historical process | Link to an entry in [references.md](references.md) |
| `[INFERRED]` | It follows from general photographic chemistry or physics | Explain the reasoning in one or two sentences |
| `[SPECULATIVE]` | It is a proposal, estimate or design choice | Say what would confirm or refute it |
| `[TESTED]` | Someone ran an experiment | Link to the report in `experiments/` |

A claim can move up a level, for example from `[SPECULATIVE]` to `[TESTED]`. Keep the history in the PR, not in the doc.

## Scope

In scope:

- Film structure and emulsion requirements
- Every processing step: chemistry, time, temperature, light
- Processing machine design at small-batch scale
- Process control: control strips, densitometry, replenishment
- Safety, effluent and silver recovery
- Home and lab experiments that test any of the above

Out of scope (for now):

- Large-scale commercial production
- Anything that uses Kodak trademarks for a product

## Design assumptions

These are working assumptions, open to change via an issue:

- `[SPECULATIVE]` Target scale is a small lab: 50 to 200 rolls of 35 mm per day. For reference, the Kodak K-LAB averaged 40 rolls of 135-36 a day [R4-5].
- `[SPECULATIVE]` Start from the K-14M times and temperatures [R4-5] and only deviate with a reason.
- `[SPECULATIVE]` Continuous strip transport, not reels or dip-and-dunk. Re-exposure needs a uniformly moving strip.
- `[SPECULATIVE]` Narrowband LEDs with feedback replace the historical re-exposure lamps.
- `[SPECULATIVE]` Ferric EDTA type bleach, not ferricyanide, for environmental reasons.
