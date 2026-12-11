# Reference process: Kodak patent US 3,658,525, Example 1

Kodak's patent US 3,658,525 (1972) [R7] contains a **complete, published, coupler-free reversal process with full formulas**. The film it uses has the same structure as the historical film this project is about. It's the closest thing to a working recipe found so far.

All formulas here are `[KNOWN]` [R7], read from the patent scan with OCR and checked by eye. Values marked *(unclear)* could not be read with confidence; check them against the [scan](sources/patents/US3658525.pdf) before using them. OCR text: [US3658525.txt](sources/patents/US3658525.txt).

## What this is, and what it isn't

- It is a laboratory example in a patent, not the K-14M production process. Temperature is 27 °C, not 37.8 °C, and times are longer.
- It uses an MQ first developer (metol/hydroquinone), not PQ, and a ferricyanide bleach.
- The magenta layer is fogged in a separate **borohydride bath** before the magenta developer, not by a fogging agent inside the developer.
- `[INFERRED]` That makes it a strong, safer-to-start-with baseline for home experiments. The K-14M parameters in [02-process-sequence.md](02-process-sequence.md) are the target for a production machine.

## Film used `[KNOWN]`

Cellulose acetate base, coated in succession with: red-sensitive silver bromoiodide emulsion, green-sensitive silver bromoiodide emulsion, a gelatin layer with bleachable yellow **Carey Lea silver** (the yellow filter), and a blue-sensitive silver bromoiodide emulsion. No couplers in any layer.

## Process at 27 °C `[KNOWN]`

| # | Step | Time |
|---|---|---|
| 1 | Prehardener | 2:00 |
| 2 | Water wash | 0:30 |
| 3 | MQ negative (first) developer | 3:40 |
| 4 | Water wash | 1:00 |
| 5 | Red light exposure through the support | n/a |
| 6 | Cyan developer | 4:30 |
| 7 | Water wash | 2:00 |
| 8 | Blue light exposure through the emulsion | n/a |
| 9 | Yellow developer | 4:00 |
| 10 | Water wash | 2:00 |
| 11 | Borohydride bath (fogs the remaining green-layer silver halide) | 1:00 |
| 12 | Water wash | 0:30 |
| 13 | Magenta developer | 2:30 |
| 14 | Water wash | 4:00 |
| 15 | Ferricyanide bleach | 2:00 |
| 16 | Hypo (thiosulfate) fix | 2:00 |
| 17 | Water wash | 4:00 |
| 18 | Dry | |

## Formulas (per litre) `[KNOWN]`

### Prehardener

| Component | Amount |
|---|---|
| Sodium hexametaphosphate | 0.5 g *(unclear)* |
| Sulfuric acid | 1.0 mL *(unclear)* |
| Sodium tetraborate pentahydrate | 15.0 g |
| Sodium bromide | 2.0 g |
| Sodium sulfate | 200.0 g |
| Formalin (37.5 %) | 20.0 mL |
| Sodium bisulfite | 1.0 g |

### MQ negative (first) developer

| Component | Amount |
|---|---|
| Sodium hexametaphosphate | 0.6 g *(unclear)* |
| Sodium sulfite | 79.0 g |
| Monomethyl-p-aminophenol sulfate (metol) | 5.0 g |
| Sodium hydroxide | 1.0 g |
| Hydroquinone | 2.0 g |
| Sodium carbonate | 35.0 g |
| Potassium iodide (0.1 % solution) | 12.5 mL |
| Sodium bromide | 3.0 g |
| Sodium thiocyanate | 1.7 g *(unclear)* |
| Hydroquinone monosulfonate | 4.0 g |

### Cyan developer

| Component | Amount |
|---|---|
| Sodium hexametaphosphate | 0.6 g |
| Sodium bromide | 2.5 g *(unclear)* |
| A nitrobenzimidazole nitrate antifoggant (1 % in 0.1 % NaOH) *(name unclear)* | 3.0 mL |
| Potassium iodide (0.1 %) | 11.0 mL |
| Sodium sulfite | 10.0 g |
| Sodium sulfate | 60.0 g |
| Sodium hydroxide | 3.8 g |
| Sodium thiocyanate | 1.0 g |
| Hydroxylamine sulfate | 0.65 g |
| 4-Amino-N-ethyl-N-β-hydroxyethyl-3-methylaniline sulfate (colour developing agent) | 2.05 g |
| 1-Hydroxy-N-(2-acetamidophenethyl)-2-naphthamide (**cyan coupler**) | 1.65 g |
| Hexylene glycol | 5.0 mL |
| Polyoxyethylene (mol. wt. 1540) | 1.0 g |
| A methoxy-p-aminophenol *(name unclear)* | 0.45 g *(unclear)* |
| Methanol | 2.0 mL *(unclear)* |
| p-Aminophenol | 0.16 g |

### Yellow developer (pH 12.0 at 27 °C)

| Component | Amount |
|---|---|
| Sodium hexametaphosphate *(name unclear)* | 0.6 g |
| Sodium sulfite | 10.0 g |
| Sodium bromide | 0.55 g |
| Polyoxyethylene (mol. wt. 4000) | 1.0 g |
| Potassium iodide (0.1 %) | 26.0 mL |
| Colour developing agent | 2.0 g (N-ethyl-N-methoxyethyl-3-methyl-p-phenylenediamine, the patent's invention) or 1.06 g of the prior-art agent N-ethyl-N-(β-hydroxyethyl)-3-methyl-p-phenylenediamine |
| 5-Nitrobenzimidazole (1 % solution) | 10.0 mL |
| Sodium hydroxide | 2.4 g *(unclear)* |
| Sodium sulfate | 64.0 g |
| Hexylene glycol | 10.0 mL |
| An α-pivalyl-acetanilide (**yellow coupler**) | 2.0 g |
| Diethylhydroxylamine | 1.38 mL |
| 1-Phenyl-3-pyrazolidone (phenidone) | 0.5 g |

### Borohydride (fogging) bath

| Component | Amount |
|---|---|
| Sodium hexametaphosphate | 0.6 g |
| Sodium hydroxide | ~2 g *(unclear)* |
| Potassium borohydride | 0.10 g |

### Magenta developer

| Component | Amount |
|---|---|
| Sodium hexametaphosphate | 4.0 g |
| Sulfuric acid | 2.1 mL |
| Sodium phosphate dodecahydrate | 40.0 g |
| Sodium sulfite | 5.0 g |
| Sodium thiocyanate | 1.0 g |
| Potassium iodide (0.1 %) | 7.5 mL |
| Sodium bromide | 0.5 g |
| Sodium sulfate | 60.0 g |
| 4-Amino-N-ethyl-N-β-hydroxyethyl-3-methylaniline sulfate (colour developing agent) | 2.9 g |
| Citrazinic acid (competing coupler) | 0.72 g |
| Ethylenediamine | 3.0 mL |
| Polyoxyethylene (mol. wt. 4000) | 1.0 g |
| Hexylene glycol | 10.0 mL |
| A 5-pyrazolone **magenta coupler** of US 3,152,896 | 1.67 g |
| Sodium hydroxide | 0.32 g |

### Bleach and fix

A conventional alkali bromide plus alkali ferricyanide bleach, and a conventional thiosulfate fix. No amounts given.

## Second reference: US 2,252,718 (1938)

The original Kodachrome reversal patent by Mannes and Godowsky (filed January 1938, granted August 1941) [R28] gives a simpler, older example with only **light re-exposures and simple couplers**. Adrian Cousins used its colour developers in 2021 (see [prior work](prior-work.md#adrian-cousins-2021-r27)). Read from the [scan](sources/patents/US2252718.pdf) with OCR `[KNOWN]` [R28]; some amounts were unreadable and are marked *(unclear)*.

Sequence in the example:

1. First developer, 10 min at 20 °C
2. Wash about 5 min
3. Red light through the base (longer than 640 nm), about 20 s at 100 foot-candles
4. Cyan developer, 12 min; wash
5. Green or white light through the base, 2,000 to 13,000 foot-candles for about 20 s. Only the middle layer responds: the bottom layer is already developed and the yellow filter shields the top layer
6. Magenta developer, about 10 min; wash 5 min
7. White light from the emulsion side, about 2,000 foot-candles for about 20 s (optionally through a blue or violet filter)
8. Yellow developer, about 5 min; wash 5 min
9. Ferricyanide bleach, about 6 min
10. Hypo fix, about 4 min; wash; dry

Note the order: cyan, **magenta**, yellow, all reached with light. K-14M later used cyan, yellow, then magenta with a chemical fogging agent.

Formulas (per litre):

| Bath | Components |
|---|---|
| First developer | Metol 6 g, hydroquinone 10 g, sodium sulfite *(unclear)*, sodium carbonate *(unclear)*, potassium bromide 2 g, potassium thiocyanate *(unclear)* |
| Cyan developer | A: p-aminodiethylaniline hydrochloride 2 g, sodium sulfite 6 g, sodium carbonate *(unclear)*, potassium bromide *(unclear)*, potassium thiocyanate 1 g, water to 950 mL. B: **o-hydroxydiphenyl (2-phenylphenol) 3 g** in sodium hydroxide 5 g and water 50 mL. Add B to A |
| Magenta developer | A: p-aminodiethylaniline hydrochloride *(unclear)*, sodium sulfite *(unclear)*, potassium bromide 2 g, water. B: **1-phenyl-3-methyl-5-pyrazolone 3 g** in sodium hydroxide 3 g and water 50 mL |
| Yellow developer | A: p-aminodiethylaniline hydrochloride 1 g, sodium sulfite 1 g *(unclear)*, potassium thiocyanate 1 g *(unclear)*, water to 990 mL. B: **acetoacetanilide 10 g** in sodium hydroxide 1 g and water 10 mL |
| Bleach | Potassium ferricyanide *(unclear)*, ammonia 28 % 2.5 mL *(unclear)*, potassium bromide 5 g |

- `[INFERRED]` All three couplers are simple, cheap and commercially available. 1-Phenyl-3-methyl-5-pyrazolone is also sold as the drug edaravone.
- `[INFERRED]` p-Aminodiethylaniline (N,N-diethyl-p-phenylenediamine) is close to CD-2. It is a strong skin sensitiser and toxic: see [safety](safety-and-waste.md).
- `[SPECULATIVE]` Together with option 1 on [getting film](film.md), these couplers are a natural first set for single-dye tests on black-and-white film.

## General ranges from the same patent `[KNOWN]`

Cyan and yellow developers for coupler-free film, per litre: hexametaphosphate 0 to 3 g, sulfite 3 to 20 g, bromide 0.2 to 5 g, trisodium phosphate 20 to 60 g, iodide (0.1 %) 2 to 50 mL, colour developing agent 0.5 to 10 g, antifoggant (1 %) 1 to 40 mL, sulfate 0 to 70 g, diffusible coupler 0.5 to 8 g, hexylene glycol 0 to 20 mL, diethylhydroxylamine (85 %) 0.3 to 10 mL, competing coupler 0 to 8 g, auxiliary developer 0.1 to 2 g, pH 10 to 14.

Magenta developer: the same, without auxiliary developer or antifoggant, plus thiocyanate 0.3 to 5 g/L, ethylenediamine, and optionally a chemical fogging agent at 0 to 2 g/L (amine boranes, borohydrides and similar).

From the companion patent US 3,246,987 [R8]: boron-compound fogging agents in a colour developer work from 1 mg/L, with 10 to 100 mg/L preferred.

## Hazards

This list is not complete. Read the SDS for every chemical and [safety-and-waste.md](safety-and-waste.md).

- **Formalin** (prehardener): toxic, carcinogen, strong sensitiser. Use fume extraction.
- **Potassium borohydride:** reacts with water and acids to release flammable hydrogen.
- **Ferricyanide bleach:** releases toxic hydrogen cyanide with strong acids, and must not be poured down the drain.
- **Colour developing agents** (p-phenylenediamines): strong skin sensitisers.
- **Ethylenediamine, hydroxylamine, methanol:** toxic and/or corrosive.

## How to use this in the project

- `[SPECULATIVE]` First experiment series: run this process by hand at 27 °C on expired historical film and see whether usable colour comes out at all.
- `[KNOWN]` A hand-processing attempt in 2019 used a first developer almost identical to the MQ developer above, plus simple commercially available couplers: 1-naphthol (cyan), p-chloroacetoacetanilide (yellow), 4-nitrophenylacetonitrile (magenta) [R11]. See [prior-work.md](prior-work.md).
- `[SPECULATIVE]` The coupler names and patent numbers let a chemist look up the exact structures. Some may still be available from fine-chemical suppliers; others would need to be synthesised.
- `[SPECULATIVE]` Swap in safer modern equivalents step by step. See [safer-chemistry.md](safer-chemistry.md).
