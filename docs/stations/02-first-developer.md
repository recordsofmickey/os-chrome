# Station 02: First developer

Status: **draft**. Steps 2 and 3 of the [process sequence](../02-process-sequence.md).

## Purpose

Develop every exposed silver halide crystal in all three layers into metallic silver, producing a black-and-white negative. The silver halide that is *not* developed here becomes the positive image later, so this step sets speed, density and contrast for the whole picture.

- `[KNOWN]` Uses a PQ (phenidone/hydroquinone) developer [R1].
- `[KNOWN]` The yellow filter layer becomes opaque during this step [R1].
- `[INFERRED]` Errors here show up as overall density and contrast errors in all three colours at once. Errors in the later colour steps show up as colour casts instead.

## Chemistry

The exact historical formula has not been found in public sources yet. Starting point: the E-6 first developer, which does the same job in another reversal process.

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
| Temperature | to be determined; hold to ±0.1 °C | `[SPECULATIVE]` tolerance |
| Time | ~3 min as a starting guess | `[SPECULATIVE]` |
| Agitation | Recirculating, nozzles aimed at emulsion side | `[SPECULATIVE]` |
| Stop | Wash (step 3) | `[KNOWN]` [R1] |

## Hardware (small-batch machine)

All `[SPECULATIVE]`, sized for the machine in [architecture.md](../machine/architecture.md):

- Rack tank with about 3 m of film path. At 1 m/min line speed, path length *is* development time, so time can't drift.
- Tank volume on the order of 15 to 25 L.
- Inline heater, plate heat exchanger for cooling, PT100 sensor, PID control.
- Recirculation pump, 10 to 20 L/min, through a 10 µm filter.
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
5. Plot characteristic curves. Record everything with the [experiment template](../../experiments/TEMPLATE.md).

Caveat: expired film has fog and speed loss, so numbers found this way will be off for any new emulsion.

## Hazards

See [safety-and-waste.md](../safety-and-waste.md). In short: hydroquinone is harmful and a skin sensitiser; developer solutions are alkaline. Gloves, eye protection, ventilation. Thiocyanate must never be mixed with acids or strong oxidisers.

## Open questions

- Historical formula, time and temperature. Process manuals or former lab staff may have these.
- How opaque the filter layer gets, and whether that depends on first developer strength.
- How much bromide builds up per metre of film, to set the replenishment rate.
