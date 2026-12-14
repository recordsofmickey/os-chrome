# Open questions

The big unknowns, roughly ordered by how much they block the project. Pick one, open an issue, and link it here.

## Film

See also [getting film](film.md).

1. Can a modern coating line produce three coupler-free emulsions with clean enough spectral separation?
2. What replaces the yellow filter layer, and how does it become opaque in the first developer?
3. Can the anti-halation layer be made soluble in processing, removing the backing removal step?
4. Without new film, what is the best test material? Expired historical film, custom-coated test strips, or something else?

## First developer

5. Historical formula. Time and temperature are now known [R4-5]; the composition of Parts A, B and C isn't.
6. Thiocyanate level for good highlights on a three-layer film.

## Colour developers

A full published set of colour developers for coupler-free film is now documented in the [reference process](reference-process-us3658525.md). The questions below are about K-14M itself and about modern, available substitutes.

7. Which colour developing agent for each colour developer? Lead: Kodak patent [R7](references.md).
8. Which coupler for each colour, and how do you keep it dissolved and stable in a working solution? Leads: [R7](references.md), and the simple available couplers used in a 2019 hand process ([prior-work.md](prior-work.md)). How close do those get to the original colours?
9. How fast do the colour developers oxidise or degrade, and what does replenishment look like?

## Fogging agent

10. Which fogging agent works inside the magenta developer, without destroying the coupler or developer? Leads: amine boranes such as TBAB [R8] [R9], which are highly toxic. Is there a safer alternative?

## Safer chemistry

Every proposed swap in [safer-chemistry.md](safer-chemistry.md) is an open experiment. Highest priority: white-light fogging (S7) and replacing the ferricyanide bleach (S9).

## Re-exposure

11. `[KNOWN]` Kodak specifies red 1000 µW·s/cm² with Corning 2403 or Fish-Schurman IR15, and blue 230 µW·s/cm² with Fish-Schurman LB3 [R6]. Reference data exist for Corning 2403, Kopp 2403 and SCHOTT BG25; Kodak also documents separate heat-absorbing glass [R29–R32]. Still open in [issue #11](https://github.com/recordsofmickey/os-chrome/issues/11): transmission data for IR15 and LB3, the spectrum delivered at the film plane by the complete K-Lab optics, and whether an LED setup can match the selective exposure of the film layers.
12. How much light leaks into the wrong layer, and how much colour contamination does that cause?

## Machine

- Which used film processor makes the best donor (number of tanks, tank volume, room for re-exposure stations)? Can two be coupled with a light-tight transfer? See [machine architecture](machine/architecture.md#off-the-shelf-parts).

## Process control

13. How to make control strips without Kodak's pre-exposed control film. The K-14M method and limits are known: see [process-control.md](process-control.md).

## Economics

14. Minimum daily volume to keep the chemistry stable and the lab viable.
