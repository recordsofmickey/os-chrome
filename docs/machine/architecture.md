# Machine architecture

Status: **draft**. Everything on this page is `[SPECULATIVE]` unless tagged otherwise.

## Target

- Small-batch lab machine: 50 to 200 rolls of 35 mm per day.
- 35 mm only in version 1. 120 and cine formats later.
- Rough size: 6 to 8 m long, 12 to 14 tanks.

## Transport

- Continuous strip: rolls are spliced end to end with a leader, in the dark, then run through the line.
- Roller racks in every tank. Line speed is fixed (starting guess: 1 m/min).
- **Time per step = film path length in that tank ÷ line speed.** Times are set by rack design and can't drift. Tune them by adding or removing rack loops.
- Why not reels or dip-and-dunk: the red and blue re-exposures need a uniformly moving strip passing a light source. A continuous line makes that simple.

## Per-tank module

Every chemical tank uses the same module, so the machine is mostly the same part repeated:

- Rack tank (polypropylene or 316 stainless)
- Recirculation pump and filter
- Heater and heat exchanger, PT100 sensor, PID control to ±0.1 °C
- Replenishment pump, dosing per metre of film
- Level sensor and overflow to the correct waste stream
- Squeegee and short spray rinse at the exit, to limit carry-over

The colour developer tanks are the most sensitive to carry-over. One colour developer reaching another tank causes colour contamination.

## Re-exposure stations

- Red: LED array around 650 nm, base side.
- Blue: LED array around 450 nm, emulsion side, with baffles against light reaching the base side.
- Both: photodiode feedback and a dose tied to line speed. If the line stops, the LEDs stop.

## Control system

- PLC or industrial microcontroller for the real-time loops: temperature, pumps, transport, LEDs.
- A separate web dashboard for logging, alarms, replenishment settings and control strip results.
- Every run logs: temperatures, line speed, LED doses, replenishment volumes, metres processed.

## Process control

- A pre-exposed control strip at the start of each session and every N metres.
- Densitometer reading of red, green and blue: D-min, D-max, speed, contrast.
- Drift goes into a log with limits. Correction is done through replenishment, not through time.

## Layout

See the process sequence: [02-process-sequence.md](../02-process-sequence.md).

```
[splice + feed] → [backing removal] → [first dev] → [wash]
→ [red LED] → [cyan dev] → [rinse]
→ [blue LED] → [yellow dev] → [rinse]
→ [magenta dev + fog] → [wash]
→ [conditioner] → [bleach + air] → [fix + silver recovery]
→ [wash] → [rinse] → [dryer] → [cut + mount]
```

## Open questions

- Exact path length per tank, once times are known.
- Which components can be bought off the shelf (minilab parts, E-6 line parts).
