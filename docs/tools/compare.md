# Compare your dye test

Compare a dye from your own test with the matching Kodachrome 64 dye ([reference curves](../kodachrome-64-reference.md)). Everything runs in your browser; nothing is uploaded.

Use it for single-dye tests on black-and-white film ([issue #21](https://github.com/recordsofmickey/os-chrome/issues/21)) or for patches on test strips. Two kinds of input:

- **Spectral data**, from a spectrophotometer: density every 5 to 10 nm. The most complete comparison.
- **Status A densities**, from a colour densitometer: red, green and blue readings of the patch. Shows unwanted absorption well.

Scanner or phone readings aren't supported: scanning software changes colours too much to compare dyes.

<div id="k64-compare" class="k64-compare" data-base="../../data/kodachrome-64/">
  <p id="cmp-status">Loading reference data…</p>

  <div class="cmp-row">
    <label>Dye
      <select id="cmp-dye">
        <option value="cyan">Cyan</option>
        <option value="magenta" selected>Magenta</option>
        <option value="yellow">Yellow</option>
      </select>
    </label>
    <fieldset class="cmp-mode">
      <legend>Input</legend>
      <label><input type="radio" name="cmp-mode" value="spectral" checked> Spectral data</label>
      <label><input type="radio" name="cmp-mode" value="densito"> Status A densitometer</label>
    </fieldset>
  </div>

  <div id="cmp-spectral">
    <label for="cmp-csv">Paste wavelength (nm) and density, one pair per line. Commas, semicolons or tabs all work; a header line is ignored.</label>
    <textarea id="cmp-csv" rows="8" placeholder="wavelength_nm,density&#10;420,0.31&#10;430,0.28&#10;…"></textarea>
    <div class="cmp-row">
      <label>Base density to subtract (unexposed, processed film)
        <input id="cmp-base" type="number" step="0.01" value="0">
      </label>
      <button type="button" id="cmp-example" class="md-button">Load a made-up example</button>
    </div>
  </div>

  <div id="cmp-densito" hidden>
    <table class="cmp-inputs">
      <thead><tr><th></th><th>R</th><th>G</th><th>B</th></tr></thead>
      <tbody>
        <tr><td>Dye patch</td><td><input id="cmp-dR" type="number" step="0.01"></td><td><input id="cmp-dG" type="number" step="0.01"></td><td><input id="cmp-dB" type="number" step="0.01"></td></tr>
        <tr><td>Base</td><td><input id="cmp-bR" type="number" step="0.01" value="0"></td><td><input id="cmp-bG" type="number" step="0.01" value="0"></td><td><input id="cmp-bB" type="number" step="0.01" value="0"></td></tr>
      </tbody>
    </table>
  </div>

  <p id="cmp-error" class="cmp-error"></p>
  <svg id="cmp-chart" viewBox="0 0 640 340" role="img" aria-label="Comparison chart"></svg>
  <div id="cmp-results"></div>
  <p><button type="button" id="cmp-copy" class="md-button md-button--primary">Copy as Markdown for a report</button></p>
  <textarea id="cmp-md" rows="8" hidden readonly></textarea>
</div>

## What the numbers mean

| Measure | What it tells you |
|---|---|
| Peak wavelength | Where your dye absorbs most. A shift changes the hue: a magenta peaking too low looks more red, too high more blue. |
| Half-height width | How broad the absorption is. Broader dyes look less saturated. |
| Unwanted absorption | How much your dye absorbs in the other two channels, relative to its own channel. Higher than Kodak means duller, dirtier colour. |
| Spectral difference (RMS) | Overall shape difference after scaling your curve to Kodak's peak. Lower is closer. A project measure, not a standard. |

## Kodachrome 64 dyes in Status A

Computed from the E-88 dye curves with the ISO Status A responses. Use these if you compare densitometer readings by hand.

<div id="cmp-ref" class="k64-compare"></div>

## How it works

- Reference dyes: Kodachrome 64, Kodak E-88 (2009), see [reference curves](../kodachrome-64-reference.md).
- Status A responses: ISO 5-3:1995, table 3 (log spectral products, publicly available via [law.resource.org](https://law.resource.org/pub/us/cfr/ibr/001/aimm.it2.18.1996.pdf)). Density is computed as −log₁₀ of the response-weighted transmittance, from 380 to 780 nm.
- Kodak's dye curves cover 420 to 700 nm; outside that range the end values are held.
- Source code: [`docs/assets/js/compare.js`](https://github.com/recordsofmickey/os-chrome/blob/master/docs/assets/js/compare.js).
