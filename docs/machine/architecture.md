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

- `[SPECULATIVE]` Red: LED array around 650 nm, base side. See the [red station](../stations/03-red-reexposure-cyan.md#re-exposure).
- `[SPECULATIVE]` Blue: LED array around 450 nm, emulsion side, with baffles against light reaching the base side. See the [blue station](../stations/04-blue-reexposure-yellow.md#re-exposure).
- `[SPECULATIVE]` Both: photodiode feedback and a dose tied to line speed. If the line stops, the LEDs stop.
- `[INFERRED]` The candidate peaks and historical doses are not an LED calibration. The lamp, colour filter and separate heat-absorbing glass shape the spectrum that reaches the film [R6] [R32]. Compare spectra at the film plane and test layer selectivity before claiming equivalence.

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

## Off-the-shelf parts

Most of the machine exists as photo-lab parts. What doesn't exist is the combination: enough tanks, and re-exposure stations between them.

### Option A: a surviving K-Lab

- `[KNOWN]` Forum reports (2010s) say Rocky Mountain Film Lab owned K-14 machines with no plans to restart them, and that one K-Lab was saved for refurbishment, with nothing heard since [R19]. Dwayne's machine may have been scrapped [R19].
- `[SPECULATIVE]` Worth asking around, but don't count on it.

### Option B: rebuild a used C-41 minilab film processor

The most realistic base for a first machine.

- `[KNOWN]` The Noritsu QSF-V30 and V50 are leader-card processors: film is spliced to a plastic card that a toothed belt pulls through the tanks, with rollers touching only the film edges [R20]. Close to the K-Lab's transport.
- `[KNOWN]` V50: about 589 mm/min, about 54 × 107 × 163 cm [R20].
- `[KNOWN]` Prices seen in 2026: around €15,500 for a fully refurbished V30, and about $3,500 to $4,500 for used units from Asian resellers [R20].
- `[KNOWN]` Spare parts are still sold: leader cards, splicing tape, rollers, gears, heater sensors and circulation pumps [R20].
- `[INFERRED]` At about 0.6 m/min, the K-14M times need short film paths: for example 1.2 m for the 2:00 first developer and 2.4 m for the 4:00 magenta developer. Smaller tanks, less chemistry.
- `[INFERRED]` The catch: a C-41 film processor has about 8 tanks, K-14M needs about 15 baths plus two re-exposure stations. Options: two processors in series, extra tank modules, or a shorter process (see [safer chemistry](../safer-chemistry.md)).
- `[SPECULATIVE]` Re-exposure stations go in the crossovers between tanks, after an air squeegee, in a light-tight housing.

### Option C: build from components

All parts below are standard photo-lab or industrial parts.

| Function | Off-the-shelf part | Evidence |
|---|---|---|
| Recirculation | Magnetic drive pumps (for example Iwaki), the type minilabs use | `[KNOWN]` [R20] |
| Replenishment | Bellows or peristaltic dosing pumps; Iwaki bellows pumps were used in minilabs | `[KNOWN]` [R20] |
| Transport | Leader cards, belts, rollers and racks from Noritsu or Fuji film processors | `[KNOWN]` [R20] |
| Filters | 25 µm cartridge filters, as on the K-Lab | `[KNOWN]` [R4-12] |
| Temperature | Titanium immersion heaters, RTD (Pt100) sensors, PID controllers, a small recirculating chiller | `[INFERRED]` |
| Re-exposure | High-power narrowband LED modules, a constant-current driver, a photodiode with a microcontroller | `[INFERRED]` |
| Silver recovery | Electrolytic cell or steel-wool cartridges | `[KNOWN]` [R18] |
| Control | PLC or microcontroller, plus a small PC for logging | `[INFERRED]` |
| Dryer | Dryer section from a used film processor | `[INFERRED]` |

### For experiments

- `[INFERRED]` A rotary processor (Jobo CPE or similar) plus a hand-held LED rig is enough for first tests. The drum is opened in the dark for each re-exposure.

## Open questions
- Which film processor model makes the best donor: number of tanks, tank volume, and room between tanks for re-exposure stations.
- Can two minilab processors be coupled with a light-tight transfer?
