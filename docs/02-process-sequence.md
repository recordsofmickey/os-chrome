# Process sequence

The historical K-14 sequence `[KNOWN]` [R1], with the documentation status of each step in this project. Times and temperatures are not given in the public sources used so far; adding them, with sources, is a priority.

| # | Step | What it does | Station doc | Status |
|---|---|---|---|---|
| 1 | Backing removal | Alkaline bath softens the rem-jet binder, then spray wash and buffer remove it | [01](stations/01-backing-removal.md) | stub |
| 2 | First developer | PQ black-and-white developer turns all exposed silver halide into silver. The yellow filter layer becomes opaque | [02](stations/02-first-developer.md) | **draft** |
| 3 | Wash | Stops development, removes first developer | [02](stations/02-first-developer.md) | draft |
| 4 | Red re-exposure through base | Makes remaining silver halide in the bottom (red) layer developable | [03](stations/03-red-reexposure-cyan.md) | stub |
| 5 | Cyan developer | Colour developer + cyan coupler in solution form cyan dye in the bottom layer | [03](stations/03-red-reexposure-cyan.md) | stub |
| 6 | Wash | | [03](stations/03-red-reexposure-cyan.md) | stub |
| 7 | Blue re-exposure from top | Makes remaining silver halide in the top (blue) layer developable. The opaque yellow filter protects the middle layer | [04](stations/04-blue-reexposure-yellow.md) | stub |
| 8 | Yellow developer | Like the cyan developer, with a yellow coupler | [04](stations/04-blue-reexposure-yellow.md) | stub |
| 9 | Wash | | [04](stations/04-blue-reexposure-yellow.md) | stub |
| 10 | Magenta developer | Contains a chemical fogging agent, so the remaining (middle layer) silver halide develops and forms magenta dye | [05](stations/05-magenta-fogging.md) | stub |
| 11 | Wash | | [05](stations/05-magenta-fogging.md) | stub |
| 12 | Conditioner | Prepares the silver for bleaching | [06](stations/06-conditioner-bleach.md) | stub |
| 13 | Bleach | Oxidises all silver back to silver halide. Ferric EDTA bleach needs aeration | [06](stations/06-conditioner-bleach.md) | stub |
| 14 | Fix | Dissolves silver halide | [07](stations/07-fix.md) | stub |
| 15 | Wash | | [08](stations/08-wash-rinse-dry.md) | stub |
| 16 | Rinse | Wetting agent against water spots | [08](stations/08-wash-rinse-dry.md) | stub |
| 17 | Dry | | [08](stations/08-wash-rinse-dry.md) | stub |

## Order of the colour steps

The sequence is cyan, then yellow, then magenta. `[INFERRED]` Magenta has to come last because the middle layer can only be reached by chemical fogging, and fogging would also affect any silver halide left in the other layers. So the other two layers must be fully developed first.

## Proposed modern changes

- `[SPECULATIVE]` Replace rem-jet with a processing-soluble anti-halation layer, removing step 1.
- `[SPECULATIVE]` LED re-exposure with closed-loop dose control.
- `[SPECULATIVE]` Short spray rinses plus squeegees between colour developers, to keep carry-over very low.
