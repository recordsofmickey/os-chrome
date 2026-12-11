# Safer chemistry

Proposed replacements for the most hazardous chemicals in the [reference process](reference-process-us3658525.md) and in historical K-14. None of this chemistry is harmless; the goal is to remove the worst hazards where possible and handle the rest properly.

Every swap below is **untested** for this process. Each one is an open experiment: pick one, test it with the [experiment template](https://github.com/recordsofmickey/os-chrome/blob/master/experiments/TEMPLATE.md), and update the status here.

## Summary

| # | Bath | Hazard | Proposed replacement | Status |
|---|---|---|---|---|
| S1 | Prehardener | Formalin (toxic, carcinogen, sensitiser) | Leave out the bath | open |
| S2 | First developer | Hydroquinone, metol (sensitisers, aquatic toxicity) | Sodium ascorbate + phenidone or Dimezone S | open |
| S3 | Colour developers | p-Phenylenediamine developing agents (strong sensitisers) | CD-3 type agent; safe handling | open |
| S4 | Developer preservatives | Hydroxylamine sulfate | Diethylhydroxylamine | open |
| S5 | Developer solvents | Methanol | Propylene glycol | open |
| S6 | Antifoggant | Nitrobenzimidazoles | Benzotriazole | open |
| S7 | Magenta fogging | Borohydride, amine boranes such as TBAB | White-light re-exposure | open |
| S8 | Magenta fogging (alternative) | Same | Stannous reversal bath | open |
| S9 | Bleach | Ferricyanide (cyanide gas with acids) | Ferric EDTA, or persulfate with accelerator | open |
| S10 | Fixer | Ammonium thiosulfate (ammonia) | Sodium thiosulfate | open |

Priority: **S7 and S9.** They remove the most dangerous chemicals and the most uncertain step.

## Details

### S1: Leave out the prehardener

- `[INFERRED]` The prehardener protects soft emulsions during processing. Modern coatings are hardened during manufacture.
- `[SPECULATIVE]` Expired historical film may still need it at 37.8 °C. Test first at 27 °C, then step up the temperature and look for reticulation or emulsion damage.
- If hardening turns out to be necessary: look for formaldehyde-free hardeners before going back to formalin.

### S2: Ascorbate first developer

- `[INFERRED]` Ascorbic acid and sodium ascorbate are well-established developing agents, usually paired with phenidone or Dimezone S, and much less hazardous than hydroquinone.
- `[SPECULATIVE]` A reversal first developer needs high activity and a silver solvent (thiocyanate). Speed, contrast and D-min will differ from the MQ or PQ formula and need their own test series.
- Watch out: ascorbate developers lose activity faster as pH drops, so buffering and replenishment matter.

### S3: Colour developing agent

- `[INFERRED]` There is no practical alternative to p-phenylenediamine colour developing agents: the dye-forming reaction depends on them.
- `[INFERRED]` CD-3 is generally described as less skin-sensitising than older agents. Check whether it works with the couplers in the reference process.
- Handling instead of substitution: liquid concentrates, no weighing of powders, nitrile gloves, closed tanks.

### S4 and S5: Preservatives and solvents

- `[INFERRED]` Diethylhydroxylamine is already used as a preservative in the reference formulas (yellow developer) and in modern colour developers.
- `[SPECULATIVE]` Propylene glycol as solvent for the small methanol additions; hexylene glycol, already in the formulas, may be enough on its own.

### S6: Antifoggant

- `[SPECULATIVE]` Benzotriazole instead of nitrobenzimidazoles. Expect a different strength; tune the dose with D-min on the control strip.

### S7: White light instead of chemical fogging

- `[KNOWN]` Patent R7 names white-light re-exposure of the middle layer as an alternative to a chemical fogging agent [R7].
- `[KNOWN]` Done in practice: a hand-processed Kodachrome 25 roll got usable colour with a flash from about 30 cm on both sides before the magenta developer [R11]. See [prior-work.md](prior-work.md).
- `[KNOWN]` The original 1938 Kodachrome patent reached all three layers with light only [R28], and a 2021 hand process used an 8-minute white-light exposure before the magenta developer [R27].
- `[INFERRED]` After full cyan and yellow development, only the green layer still holds undeveloped silver halide, so non-selective light only reaches what's left.
- `[INFERRED]` The catch: any silver halide left in the red or blue layer also develops in the magenta developer and contaminates the colour. That makes complete re-exposure and development in stations 03 and 04 essential.
- `[SPECULATIVE]` Kodak likely chose a chemical agent for uniformity on a production line. For a small lab, light is the obvious first try. A third LED station, white or green, with the same closed-loop dose control.

### S8: Stannous reversal bath

- `[INFERRED]` E-6 uses a stannous (tin(II)) reversal bath, which is far less hazardous than boranes.
- `[SPECULATIVE]` Use it as a separate bath before the magenta developer, like the borohydride bath in the reference process. Check it doesn't fog the already-developed layers.

### S9: Bleach

- `[KNOWN]` Later K-14 used a ferric EDTA bleach with aeration [R1] [R6], so this swap has been proven on this process.
- `[INFERRED]` Persulfate bleach, as used in some motion-picture processes, is another option, but needs an accelerator bath.
- `[INFERRED]` EDTA persists in the environment. Ferric PDTA or biodegradable chelates are worth looking at later.

### S10: Fixer

- `[INFERRED]` Sodium thiosulfate fixes more slowly than ammonium thiosulfate, but gives off no ammonia. Fixing time will need testing.

## What can't be made safe

The colour developing agents and couplers are the process. For those, safety comes from handling:

- Premixed liquid concentrates, no powders in the open
- A closed machine, ventilation or fume extraction
- Nitrile gloves, eye protection
- Silver recovery and proper chemical waste disposal

See [safety-and-waste.md](safety-and-waste.md).
