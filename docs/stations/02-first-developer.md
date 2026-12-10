# Station 02: First developer

Status: **draft**. Steps 3 and 4 of the [process sequence](../02-process-sequence.md).

## Purpose

Develop every exposed silver halide crystal in all three layers into metallic silver, producing a black-and-white negative. The silver halide that is *not* developed here becomes the positive image later, so this step sets speed, density and contrast for the whole picture.

- `[KNOWN]` Uses a PQ (phenidone/hydroquinone) developer [R1] [R4-3].
- `[KNOWN]` Forms three negative silver images, one per layer [R4-3].
- `[KNOWN]` The yellow filter layer becomes opaque during this step [R1].
- `[INFERRED]` Errors here show up as overall density and contrast errors in all three colours at once. Errors in the later colour steps show up as colour casts instead.

## Chemistry

The exact historical formula has not been found in public sources yet. The K-14M manual only gives catalogue numbers `[KNOWN]` [R4-4]:

- Tank solution: Part A + Part B in equal amounts. No Part C in the tank.
- Replenisher: Parts A and B, plus a Part C whose rate depends on the film (different for Kodachrome 64 and 200) [R4-5].
- `[INFERRED]` Part C is probably a film-specific adjustment, for example of restrainer or silver solvent, to match each emulsion's speed. Unconfirmed.

A complete published first developer for coupler-free film is in Kodak patent R7: an MQ developer with sulfite, carbonate, bromide, iodide, thiocyanate and hydroquinone monosulfonate. See the [reference process](../reference-process-us3658525.md).

Another starting point for a reconstruction: the E-6 first developer, which does the same job in another reversal process.

| Component | Role | Starting range | Evidence |
|---|---|---|---|
| Phenidone (1-phenyl-3-pyrazolidinone) or a derivative | Fast-acting developing agent | ~0.5 to 1 g/L | `[INFERRED]` from E-6 type formulas [R3] |
| Hydroquinone or potassium hydroquinone monosulfonate | Main developing agent, superadditive with phenidone | to be determined | `[KNOWN]` PQ [R1] |
| Sodium or potassium sulfite | Preservative, mild silver solvent | to be determined | `[INFERRED]` |
| Potassium carbonate / bicarbonate | Buffer, around pH 9.6 | to be determined | `[INFERRED]` from [R3] |
| Potassium bromide | Restrainer, fog control | to be determined | `[INFERRED]` |
| Potassium iodide (trace) | Fine-tunes development | trace | `[INFERRED]` from [R3] |
| Potassium thiocyanate | Silver halide solvent. Main lever for highlight brightness and effective speed | to be determined | `[INFERRED]` from [R3] |

`[SPECULATIVE]` Thiocyanate concentration will need its own experiment series. Too little gives dull, dense highlights; too much gives low D-max and blocked shadows.

## Process parameters

| Parameter | Value | Evidence |
|---|---|---|
| Temperature | 37.2 °C ±0.03 (99.0 °F ±0.05) | `[KNOWN]` [R4-5] |
| Time | 2:00 | `[KNOWN]` [R4-5] |
| Agitation | High-velocity impingement | `[KNOWN]` [R4-2] |
| Wash after | 1:00 at 29 ±1 °C, 1.4 L/min | `[KNOWN]` [R4-5] |
| Replenishment | Part A 38.7 mL/ft², Part B 58.0 mL/ft², Part C 3.72 (K-64) or 4.98 (K-200) mL/ft² | `[KNOWN]` [R4-5] |

The ±0.03 °C tolerance is the tightest of the whole process, tighter than the colour developers (±0.06 °C). `[INFERRED]` This confirms the first developer sets the density of all three layers and is the most sensitive step.

## Hardware (small-batch machine)

Reference, K-LAB `[KNOWN]` [R4-2] [R4-5]: developer tanks hold 17.5 to 18.5 L, tube-within-a-tube design, chiller-controlled temperature, high-velocity impingement agitation, line speed 2.0 m/min.

Proposal, `[SPECULATIVE]` unless tagged:

- Rack tank with 4 m of film path. `[INFERRED]` At 2.0 m/min that gives the 2:00 development time; path length *is* development time, so time can't drift.
- Tank volume around 18 L, as on the K-LAB.
- Inline heater plus chiller, PT100 or better sensor, PID control. Holding ±0.03 °C needs a well-insulated tank, strong circulation and a calibrated reference thermometer.
- Impingement nozzles aimed at the emulsion side, fed by a recirculation pump through a 10 µm filter.
- Floating lid or nitrogen blanket to slow oxidation.
- Replenishment pump, dosing a fixed volume per metre of film.
- Level sensor, overflow to waste.
- Exit: squeegee, then a spray wash for step 3.

## Process control

- `[SPECULATIVE]` Run a pre-exposed control strip at the start of each session and every N metres.
- Read with a densitometer: D-min, D-max, speed point, contrast.
- Adjust replenishment rate when the strip drifts out of tolerance. Don't adjust the time; that's fixed by the rack.

## How to test it before building anything

`[SPECULATIVE]` A first experiment series that needs no machine:

1. Use a rotary processor (Jobo-type) with temperature control.
2. Test film: expired historical film, or any black-and-white film to start with. First developer + fix gives a B&W negative, which is enough to measure.
3. Expose step wedges with a sensitometer, or a carefully controlled camera exposure of a step tablet.
4. Change one variable at a time: thiocyanate, temperature, time.
5. Plot characteristic curves. Record everything with the [experiment template](https://github.com/recordsofmickey/os-chrome/blob/master/experiments/TEMPLATE.md).

Caveat: expired film has fog and speed loss, so numbers found this way will be off for any new emulsion.

## Hazards

See [safety-and-waste.md](../safety-and-waste.md). In short: hydroquinone is harmful and a skin sensitiser; developer solutions are alkaline. Gloves, eye protection, ventilation. Thiocyanate must never be mixed with acids or strong oxidisers.

## Open questions

- Historical formula of Parts A, B and C. Old safety data sheets may list ingredients.
- How opaque the filter layer gets, and whether that depends on first developer strength.
- How much bromide builds up per metre of film, to set the replenishment rate.
