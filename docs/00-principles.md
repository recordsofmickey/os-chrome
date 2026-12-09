# Principles

## Goal

Document a complete, buildable non-substantive colour reversal system: film, chemistry and machine. Historical accuracy matters only where it helps. A modern version can, and probably should, use different chemicals, light sources and controls than the original.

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
