# Process control

How K-14M was kept in tolerance on the K-LAB, and what that means for a new process. Everything tagged `[KNOWN]` is from Kodak Z-50-8 [R4-8], summarised.

## Control strips `[KNOWN]`

- Pre-exposed control film, 35 mm × 100 ft, notched every 15 inches (about 80 strips per roll).
- Each strip: a 21-step grey scale in half-stop steps (0.15 log E), plus cyan, magenta and yellow patches.
- Stored at −18 °C or colder; warmed to room temperature before opening; unused strips thrown away at the end of the day.
- Each film code came with aim values and densitometer correlation strips.

## Measurement `[KNOWN]`

- Status A colour transmission densitometer, calibration checked at least daily.
- Read red, green and blue density (red = cyan dye, green = magenta, blue = yellow).
- Four grey-scale steps: **D-min** (step 1), **LD** low density (step 7), **HD** high density (step 13), **D-max** (step 21).
- Patches are read for contamination: red and blue of the magenta patch, red and green of the yellow patch, green and blue of the cyan patch.

## When to run a strip `[KNOWN]`

At the start of a run, after each full reel (or hourly in long runs), at the end of each shift, after any chemical or mechanical change, with fresh developer, and whenever something looks wrong.

## Limits `[KNOWN]`

Deviation from aim:

| Measure | Action limit | Control limit |
|---|---|---|
| D-min (step 1) | none | ±0.03 |
| LD (step 7) | ±0.05 | ±0.10 |
| LD colour-balance spread | 0.04 | 0.07 |
| HD (step 13) | ±0.10 | ±0.15 |
| HD colour-balance spread | 0.07 | 0.13 |
| D-max red and blue (step 21) | −0.19 | −0.25 |
| D-max green (step 21) | −0.23 | −0.35 |
| Colour patches | ±0.07 | ±0.10 |

What to do:

- **Within action limits:** run customer film.
- **Between action and control limits:** run a second strip. If confirmed, correct towards aim; customer film can keep running.
- **Beyond control limits:** stop customer film, correct, re-check.
- Watch trends: drift towards a limit needs correcting before it gets there.
- Visual defects (stain, retained silver, fog, streaks, scratches) count as failures even if densities pass.

## Diagnosing colour contamination `[KNOWN]`

Possible causes per symptom, from the manual:

| Symptom | Possible cause | Station |
|---|---|---|
| High green in cyan patch | Too little red re-exposure | [03](stations/03-red-reexposure-cyan.md) |
| High green in yellow patch | Weak yellow development, or too little blue re-exposure | [04](stations/04-blue-reexposure-yellow.md) |
| High blue in magenta patch | Fogging yellow developer, or too much blue re-exposure | [04](stations/04-blue-reexposure-yellow.md) |
| High blue in cyan patch | Weak cyan development | [03](stations/03-red-reexposure-cyan.md) |
| High red in yellow and magenta patches, plus high red D-min | Aerated cyan developer (leaky pumps, low weirs, too little film, old developer) | [03](stations/03-red-reexposure-cyan.md) |

The manual also has reference charts (not reproduced here) for typical faults: no replenishment, a diluted developer, the tank solution used as replenisher, wash water off, and so on.

## For a new process

- `[INFERRED]` The same structure works unchanged: grey scale plus three patches, read in R, G and B. The patch reads are what makes re-exposure and colour developer faults distinguishable.
- `[SPECULATIVE]` Without a supply of pre-exposed control film, a lab would need its own sensitometer to expose strips, and a way to store them cold.
- `[SPECULATIVE]` Log every strip reading to the machine's dashboard, with action and control limits drawn in, and flag trends automatically.
