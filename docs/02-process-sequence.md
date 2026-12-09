# Process sequence

The K-14M sequence as run on the Kodak K-LAB processor `[KNOWN]` [R4-3] [R4-5]. Times and temperatures are from the K-LAB mechanical specifications. On that machine film moves at 2.0 m/min ±2%, so each time is a fixed film path length [R4-5].

| # | Step | Time | Temp (°C) | What it does | Station doc | Status |
|---|---|---|---|---|---|---|
| 1 | Rem-jet removal | 0:10 | ambient | Alkaline solution turns the rem-jet backing water-soluble | [01](stations/01-backing-removal.md) | stub |
| 2 | Rinse (backing removal wash) | 0:15 | 29 ±1 | Water and mechanical buffing remove the backing | [01](stations/01-backing-removal.md) | stub |
| 3 | First developer | 2:00 | 37.2 ±0.03 | PQ developer: three negative silver images | [02](stations/02-first-developer.md) | **draft** |
| 4 | Wash | 1:00 | 29 ±1 | Stops development, removes first developer | [02](stations/02-first-developer.md) | draft |
| 5 | Red re-exposure | n/a | n/a | Printed through the base with a red glass filter | [03](stations/03-red-reexposure-cyan.md) | stub |
| 6 | Cyan developer | 2:00 | 37.8 ±0.06 | Positive silver image plus cyan dye in the red layer | [03](stations/03-red-reexposure-cyan.md) | stub |
| 7 | Wash | 2:00 | 38 ±1 | | [03](stations/03-red-reexposure-cyan.md) | stub |
| 8 | Blue re-exposure | n/a | n/a | Printed through the emulsion with a blue glass filter | [04](stations/04-blue-reexposure-yellow.md) | stub |
| 9 | Yellow developer | 3:00 | 37.8 ±0.06 | Positive silver image plus yellow dye in the blue layer | [04](stations/04-blue-reexposure-yellow.md) | stub |
| 10 | Wash | 2:00 | 38 ±1 | | [04](stations/04-blue-reexposure-yellow.md) | stub |
| 11 | Magenta developer | 4:00 | 37.8 ±0.06 | Reversal agent nucleates the remaining silver halide; magenta dye in the green layer | [05](stations/05-magenta-fogging.md) | stub |
| 12 | Wash | 2:00 | 38 ±1 | Called the most critical wash in the manual | [05](stations/05-magenta-fogging.md) | stub |
| 13 | Conditioner | 1:00 | ambient | Prepares silver for the bleach | [06](stations/06-conditioner-bleach.md) | stub |
| 14 | Bleach | 5:00 | 38 ±0.6 | Silver back to silver halide; aerated | [06](stations/06-conditioner-bleach.md) | stub |
| 15 | Fixer | 3:00 | 38 ±0.6 | Silver halide to soluble compounds | [07](stations/07-fix.md) | stub |
| 16 | Wash | 2:00 | 38 ±1 | Removes chemicals for image stability | [08](stations/08-wash-rinse-dry.md) | stub |
| 17 | Final rinse | 1:00 | ambient | Wetting agent against water spots | [08](stations/08-wash-rinse-dry.md) | stub |
| 18 | Dryer | 6:00 | 41 ±3 | | [08](stations/08-wash-rinse-dry.md) | stub |

Washes run at 1.4 L/min [R4-5]; the pre-bath rinse at 2.8 L/min [R6].

**Source differences:** the theory guide [R6] gives the first developer wash as 0:45, where the mechanical specifications [R4-5] give 1:00. Its °C column also has conversion errors (first developer 37.2 ±0.3, fixer 27 ±3); its °F values match R4-5, so the °C values above are converted from °F. Total wet time is about 30 minutes, plus 6 minutes of drying `[INFERRED]` from the table.

## Order of the colour steps

The sequence is cyan, then yellow, then magenta. `[INFERRED]` Magenta has to come last because the middle layer is reached chemically, and the reversal agent would also act on any silver halide left in the other layers. So the other two layers must be fully developed first.

## Proposed modern changes

- `[SPECULATIVE]` Replace rem-jet with a processing-soluble anti-halation layer, removing steps 1 and 2.
- `[SPECULATIVE]` LED re-exposure with closed-loop dose control, instead of lamps with glass filters.
- `[SPECULATIVE]` Short spray rinses plus squeegees between colour developers, to keep carry-over very low.
