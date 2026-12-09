# Machine architecture

Status: **draft**. Everything on this page is `[SPECULATIVE]` unless tagged otherwise.

## Reference: the Kodak K-LAB

The last generation of K-14M processing ran on the compact K-LAB, which is close to what this project aims for. All `[KNOWN]` [R4-2] [R4-5]:

- Continuous-feed, floor-standing machine that runs in white light. It must stand in a room that can be darkened quickly, and it fits through a 32-inch (81 cm) doorway.
- Film is spliced onto a leader, loaded from a feed magazine, and taken up on a 400 ft reel at the exit.
- Transport speed 2.0 m/min ±2%, demand drive with a centre pacer, film tension 0.5 to 1.0 lb.
- Six wet sections plus rem-jet tanks; developer tanks of 17.5 to 18.5 L; chiller for developer temperatures; air regenerates the bleach.
- High-velocity impingement agitation in the developers.
- Two re-exposure printers with red and blue glass filters, computer controlled. Consumable lamps: red 42 W, blue 20 W [R4-12].
- Chiller set to 24 to 25 °C; solution filters 25 µm [R4-12].

More detail from the theory guide `[KNOWN]` [R6]:

- **Temperature:** one microprocessor board controls 8 temperatures with 3-wire RTD sensors: first, cyan, yellow and magenta developers, bleach, fixer and dryer, plus a heater boost and chiller boost. Setpoints and alarms over RS-232.
- **Chiller trick:** chilled water runs through metal tubes in the bottom of each developer tank. That gives a constant cooling load for the heaters to work against, which makes temperature much more stable.
- **Developer recirculation:** pump through a filter pot and heat exchanger, back to impingement tubes. A pressure switch cuts the heater if flow drops.
- **Washes:** a pump draws from the bottom of the wash tank to spray heads; fresh water enters at the top and overflows to waste. Pre-bath rinse 2.8 L/min, other washes 1.4 L/min.
- **Replenishment:** a separate computer sets rates per film type and times the pumps. A detector at the wet-section entrance tells film from leader; film type is entered at splicing.
- **Air:** two air squeegees, one before the red printer and one at the dryer entrance. The dryer air line also aerates the bleach.
- **Drive:** 7 demand drives plus pacer drives; tension 0.5 to 1.0 lb.
- Dryer at 41 ±3 °C.
- Push and pull from −1½ to +3 stops.
- Designed for at least one tank turnover every 2 weeks; average throughput 40 rolls of 135-36 per day. About 315 rolls of 135-36 in 4 hours of running.
- Host computer, processor, replenisher rack and splicer as separate units. From standby to processing takes about 2 minutes; from sleep to standby 30 to 45 minutes.

## Target

- Small-batch lab machine: 50 to 200 rolls of 35 mm per day.
- 35 mm only in version 1. 120 and cine formats later.
- Rough size: 6 to 8 m long, 12 to 14 tanks.

## Transport

- Continuous strip: rolls are spliced end to end with a leader, in the dark, then run through the line.
- Roller racks in every tank. Line speed is fixed at 2.0 m/min, as on the K-LAB [R4-5].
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

Full method and limits: [process-control.md](../process-control.md).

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

## Path length per tank

`[INFERRED]` From the K-LAB times at 2.0 m/min [R4-5]:

| Step | Time | Film path |
|---|---|---|
| First developer | 2:00 | 4 m |
| First developer wash | 1:00 | 2 m |
| Cyan developer | 2:00 | 4 m |
| Yellow developer | 3:00 | 6 m |
| Magenta developer | 4:00 | 8 m |
| Conditioner | 1:00 | 2 m |
| Bleach | 5:00 | 10 m |
| Fixer | 3:00 | 6 m |
| Each 2:00 wash | 2:00 | 4 m |

About 61 m of film is in the wet section at any moment.

## Open questions
- Which components can be bought off the shelf (minilab parts, E-6 line parts).
