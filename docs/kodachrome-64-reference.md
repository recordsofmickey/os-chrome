# Kodachrome 64 reference curves

The measurable target for this project (see [principles](00-principles.md#the-reference-kodachrome-64)). These are the curves from Kodak's data sheet E-88 for Kodachrome 64, process K-14 [R5].

!!! info "How these were made"
    The curves in the E-88 PDF are vector paths, so they were read exactly from the file rather than traced by eye. The axis scales are calibrated from the positions of the tick labels. Expect accuracy within about 1 to 2 % of the axis range, limited by the calibration, not by the curves. Script: [`tools/extract_e88.py`](https://github.com/recordsofmickey/os-chrome/blob/master/tools/extract_e88.py). The data is Kodak's, from E-88 (June 2009), reproduced here as a reference for comparison.

## Spectral dye density

This is the core of the "Kodachrome look": the colour of the three dyes. Each curve shows how strongly a dye absorbs light at each wavelength. Kodak normalised the dyes so that together they form a visual density of 1.0 under a 3200 K light source; the dashed line is that combined neutral.

![Kodachrome 64 spectral dye density, all dyes](assets/charts/k64-dye-density-all.svg)

Per dye:

![Cyan dye](assets/charts/k64-dye-cyan.svg)

![Magenta dye](assets/charts/k64-dye-magenta.svg)

![Yellow dye](assets/charts/k64-dye-yellow.svg)

| Dye | Peak | Peak density | Notes |
|---|---|---|---|
| Cyan | about 641 nm | about 1.26 | Little absorption below 550 nm |
| Magenta | about 540 nm | about 1.06 | Noticeable absorption in the blue (around 0.25 to 0.33 at 420 to 450 nm) |
| Yellow | about 442 nm | about 0.78 | Falls off cleanly above 520 nm |

`[INFERRED]` What a coupler test should look at: where the peak sits, how wide the curve is, and how much a dye absorbs where it shouldn't (the "unwanted" absorption, for example magenta in the blue). Those three things decide hue and saturation.

## Characteristic curves

Density against exposure, read in red, green and blue (Status A). This is contrast and the range from D-min to D-max. As a reversal film, density falls as exposure rises.

![Kodachrome 64 characteristic curves](assets/charts/k64-characteristic.svg)

`[KNOWN]` D-max is about 3.7 (red), 3.45 (green) and 3.3 (blue); D-min about 0.2 [R5]. Low D-max was a common problem in home recreations (see [what we know](what-we-know.md#5-the-recurring-practical-problems)).

## Spectral sensitivity

Which wavelengths each layer responds to during exposure in the camera. This is a property of the film, not the chemistry, so it matters for anyone making new film (see [getting film](film.md)).

![Kodachrome 64 spectral sensitivity](assets/charts/k64-spectral-sensitivity.svg)

Measured for an effective exposure of 1.4 s, to a density of 1.00 (equivalent neutral density). Sensitivity is the reciprocal of the exposure in erg/cm² needed for that density [R5].

## Modulation transfer

Sharpness: how much contrast survives at each level of detail. Values above 100 % at low frequencies come from edge effects in development.

![Kodachrome 64 modulation transfer](assets/charts/k64-mtf.svg)

## Data downloads

All values on regular grids, as CSV:

| Curve | File |
|---|---|
| Cyan dye | [spectral-dye-density-cyan.csv](data/kodachrome-64/spectral-dye-density-cyan.csv) |
| Magenta dye | [spectral-dye-density-magenta.csv](data/kodachrome-64/spectral-dye-density-magenta.csv) |
| Yellow dye | [spectral-dye-density-yellow.csv](data/kodachrome-64/spectral-dye-density-yellow.csv) |
| Visual neutral | [spectral-dye-density-visual-neutral.csv](data/kodachrome-64/spectral-dye-density-visual-neutral.csv) |
| Characteristic, red | [characteristic-red.csv](data/kodachrome-64/characteristic-red.csv) |
| Characteristic, green | [characteristic-green.csv](data/kodachrome-64/characteristic-green.csv) |
| Characteristic, blue | [characteristic-blue.csv](data/kodachrome-64/characteristic-blue.csv) |
| Sensitivity, yellow-forming layer | [spectral-sensitivity-yellow-forming.csv](data/kodachrome-64/spectral-sensitivity-yellow-forming.csv) |
| Sensitivity, magenta-forming layer | [spectral-sensitivity-magenta-forming.csv](data/kodachrome-64/spectral-sensitivity-magenta-forming.csv) |
| Sensitivity, cyan-forming layer | [spectral-sensitivity-cyan-forming.csv](data/kodachrome-64/spectral-sensitivity-cyan-forming.csv) |
| Modulation transfer | [mtf.csv](data/kodachrome-64/mtf.csv) |

## How to compare a test against these curves

**Use the [compare tool](tools/compare.md):** paste spectral data or enter densitometer readings, and it does the comparison for you.

`[SPECULATIVE]` For a single-dye test on black-and-white film (see [issue #21](https://github.com/recordsofmickey/os-chrome/issues/21)):

1. Measure the spectral density of the dye patch with a spectrophotometer, every 5 to 10 nm from 400 to 700 nm. Subtract the base (an unexposed, processed patch).
2. Scale the curve so its peak matches the Kodak dye's peak density.
3. Compare peak wavelength, width, and absorption outside the peak. Plot both, or compute the difference per wavelength.

Without a spectrophotometer, a Status A densitometer reading of red, green and blue already says a lot about unwanted absorption.
