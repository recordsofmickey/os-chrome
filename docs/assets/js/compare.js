/* Compare a dye test against the Kodachrome 64 reference dyes (Kodak E-88).
   Runs entirely in the browser. Only active on the page with #k64-compare. */
(function () {
  "use strict";

  // ISO 5-3:1995, table 3: Status A log10 spectral products, normalised to 5.000 at peak.
  // Values outside the table follow the slopes given in the standard (per nm).
  var STATUS_A = {
    B: { start: 420, values: [3.602, 4.819, 5.0, 4.912, 4.62, 4.04, 2.989, 1.566, 0.165], before: 0.38, after: -0.14 },
    G: { start: 500, values: [1.65, 3.822, 4.782, 5.0, 4.906, 4.644, 4.221, 3.609, 2.766, 1.579], before: 0.22, after: -0.17 },
    R: { start: 600, values: [2.568, 4.638, 5.0, 4.871, 4.604, 4.286, 3.9, 3.551, 3.165, 2.776, 2.383, 1.97, 1.551, 1.141, 0.741, 0.341], before: 0.27, after: -0.04 }
  };
  var MAIN = { cyan: "R", magenta: "G", yellow: "B" };
  var COLOR = { cyan: "#0099b8", magenta: "#c2185b", yellow: "#d4a106" };
  var GRID = [];
  for (var w = 420; w <= 700; w += 5) GRID.push(w);

  var kodak = {};

  function logProduct(ch, wl) {
    var s = STATUS_A[ch];
    var end = s.start + 10 * (s.values.length - 1);
    if (wl < s.start) return s.values[0] - s.before * (s.start - wl);
    if (wl > end) return s.values[s.values.length - 1] + s.after * (wl - end);
    var i = Math.floor((wl - s.start) / 10), f = (wl - s.start) / 10 - i;
    var a = s.values[i], b = s.values[Math.min(i + 1, s.values.length - 1)];
    return a + (b - a) * f;
  }

  function interp(x, xs, ys) {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
    for (var i = 1; i < xs.length; i++) {
      if (x <= xs[i]) {
        var t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]);
        return ys[i - 1] + (ys[i] - ys[i - 1]) * t;
      }
    }
    return ys[ys.length - 1];
  }

  // Status A density of a spectral density curve (xs in nm, ys density).
  function statusA(xs, ys) {
    var out = {};
    ["R", "G", "B"].forEach(function (ch) {
      var num = 0, den = 0;
      for (var wl = 380; wl <= 780; wl += 5) {
        var p = Math.pow(10, logProduct(ch, wl));
        num += p * Math.pow(10, -interp(wl, xs, ys));
        den += p;
      }
      out[ch] = -Math.log10(num / den);
    });
    return out;
  }

  function peakOf(xs, ys) {
    var j = 0;
    for (var i = 1; i < ys.length; i++) if (ys[i] > ys[j]) j = i;
    return { wl: xs[j], d: ys[j], i: j };
  }

  function fwhm(xs, ys) {
    var p = peakOf(xs, ys), half = p.d / 2, left = null, right = null;
    for (var i = p.i; i > 0; i--) if (ys[i - 1] < half) { left = xs[i - 1] + (half - ys[i - 1]) / (ys[i] - ys[i - 1]) * (xs[i] - xs[i - 1]); break; }
    for (var k = p.i; k < ys.length - 1; k++) if (ys[k + 1] < half) { right = xs[k] + (ys[k] - half) / (ys[k] - ys[k + 1]) * (xs[k + 1] - xs[k]); break; }
    return { left: left, right: right, width: left !== null && right !== null ? right - left : null };
  }

  function parseCSV(text) {
    var xs = [], ys = [];
    text.split(/\r?\n/).forEach(function (line) {
      line = line.trim();
      if (!line) return;
      var parts;
      if (/[;\t]/.test(line)) parts = line.replace(/,/g, ".").split(/[;\t ]+/);
      else parts = line.split(/[, ]+/);
      var x = parseFloat(parts[0]), y = parseFloat(parts[1]);
      if (isFinite(x) && isFinite(y)) { xs.push(x); ys.push(y); }
    });
    var idx = xs.map(function (_, i) { return i; }).sort(function (a, b) { return xs[a] - xs[b]; });
    return { xs: idx.map(function (i) { return xs[i]; }), ys: idx.map(function (i) { return ys[i]; }) };
  }

  function fmt(v, d) { return v === null || !isFinite(v) ? "n/a" : v.toFixed(d); }
  function signed(v, d) { return v === null || !isFinite(v) ? "n/a" : (v >= 0 ? "+" : "") + v.toFixed(d); }

  function ratios(sa, dye) {
    var m = MAIN[dye], out = {};
    ["R", "G", "B"].forEach(function (ch) { out[ch] = sa[ch] / sa[m]; });
    return out;
  }

  // ---------- chart ----------
  function svgEl(tag, attrs, text) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function drawSpectral(svg, dye, ref, user) {
    svg.innerHTML = "";
    var W = 640, H = 340, L = 50, R = 16, T = 16, B = 44;
    var ymax = Math.max.apply(null, ref.ys.concat(user ? user.ys : [])) * 1.15;
    ymax = Math.ceil(ymax * 5) / 5;
    var X = function (x) { return L + (x - 400) / 300 * (W - L - R); };
    var Y = function (y) { return H - B - y / ymax * (H - T - B); };
    var axis = "var(--md-default-fg-color--light, #888)";
    for (var gx = 400; gx <= 700; gx += 50) {
      svg.appendChild(svgEl("line", { x1: X(gx), x2: X(gx), y1: T, y2: H - B, stroke: axis, "stroke-opacity": 0.25 }));
      svg.appendChild(svgEl("text", { x: X(gx), y: H - B + 16, "text-anchor": "middle", "font-size": 11, fill: "currentColor" }, gx));
    }
    for (var gy = 0; gy <= ymax + 1e-9; gy += 0.2) {
      svg.appendChild(svgEl("line", { x1: L, x2: W - R, y1: Y(gy), y2: Y(gy), stroke: axis, "stroke-opacity": 0.25 }));
      svg.appendChild(svgEl("text", { x: L - 6, y: Y(gy) + 4, "text-anchor": "end", "font-size": 11, fill: "currentColor" }, gy.toFixed(1)));
    }
    svg.appendChild(svgEl("text", { x: (L + W - R) / 2, y: H - 6, "text-anchor": "middle", "font-size": 12, fill: "currentColor" }, "Wavelength (nm)"));
    svg.appendChild(svgEl("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", "font-size": 12, fill: "currentColor", transform: "rotate(-90 14 " + (T + H - B) / 2 + ")" }, "Density"));
    function line(xs, ys, color, dash, width) {
      var d = xs.map(function (x, i) { return (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(Math.max(ys[i], 0)).toFixed(1); }).join(" ");
      svg.appendChild(svgEl("path", { d: d, fill: "none", stroke: color, "stroke-width": width, "stroke-dasharray": dash || "" }));
    }
    line(ref.xs, ref.ys, COLOR[dye], "", 2.5);
    if (user) line(user.xs, user.ys, "currentColor", "6 4", 2);
    svg.appendChild(svgEl("line", { x1: W - 220, x2: W - 196, y1: T + 10, y2: T + 10, stroke: COLOR[dye], "stroke-width": 2.5 }));
    svg.appendChild(svgEl("text", { x: W - 190, y: T + 14, "font-size": 11, fill: "currentColor" }, "Kodachrome 64 " + dye));
    if (user) {
      svg.appendChild(svgEl("line", { x1: W - 220, x2: W - 196, y1: T + 28, y2: T + 28, stroke: "currentColor", "stroke-width": 2, "stroke-dasharray": "6 4" }));
      svg.appendChild(svgEl("text", { x: W - 190, y: T + 32, "font-size": 11, fill: "currentColor" }, "Your test (scaled to Kodak peak)"));
    }
  }

  function drawBars(svg, dye, kr, ur) {
    svg.innerHTML = "";
    var W = 640, H = 260, L = 50, B = 40, T = 16, R = 16;
    var max = Math.max(1.2, kr.R, kr.G, kr.B, ur.R, ur.G, ur.B) * 1.1;
    var Y = function (v) { return H - B - v / max * (H - T - B); };
    var axis = "var(--md-default-fg-color--light, #888)";
    for (var gy = 0; gy <= max; gy += 0.2) {
      svg.appendChild(svgEl("line", { x1: L, x2: W - R, y1: Y(gy), y2: Y(gy), stroke: axis, "stroke-opacity": 0.25 }));
      svg.appendChild(svgEl("text", { x: L - 6, y: Y(gy) + 4, "text-anchor": "end", "font-size": 11, fill: "currentColor" }, gy.toFixed(1)));
    }
    var chans = [["R", "#d32f2f"], ["G", "#388e3c"], ["B", "#1976d2"]];
    var slot = (W - L - R) / 3;
    chans.forEach(function (c, i) {
      var x0 = L + slot * i + slot * 0.2, bw = slot * 0.28;
      svg.appendChild(svgEl("rect", { x: x0, y: Y(kr[c[0]]), width: bw, height: Y(0) - Y(kr[c[0]]), fill: COLOR[dye] }));
      svg.appendChild(svgEl("rect", { x: x0 + bw + 4, y: Y(ur[c[0]]), width: bw, height: Y(0) - Y(ur[c[0]]), fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-dasharray": "5 3" }));
      svg.appendChild(svgEl("text", { x: x0 + bw, y: H - B + 18, "text-anchor": "middle", "font-size": 12, fill: c[1] }, "Status A " + c[0]));
    });
    svg.appendChild(svgEl("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", "font-size": 12, fill: "currentColor", transform: "rotate(-90 14 " + (T + H - B) / 2 + ")" }, "Relative to " + MAIN[dye]));
    svg.appendChild(svgEl("rect", { x: W - 230, y: T, width: 14, height: 10, fill: COLOR[dye] }));
    svg.appendChild(svgEl("text", { x: W - 210, y: T + 9, "font-size": 11, fill: "currentColor" }, "Kodachrome 64"));
    svg.appendChild(svgEl("rect", { x: W - 230, y: T + 18, width: 14, height: 10, fill: "none", stroke: "currentColor", "stroke-dasharray": "5 3" }));
    svg.appendChild(svgEl("text", { x: W - 210, y: T + 27, "font-size": 11, fill: "currentColor" }, "Your test"));
  }

  // ---------- page ----------
  function init(root) {
    var $ = function (id) { return document.getElementById(id); };
    var base = root.getAttribute("data-base") || "../../data/kodachrome-64/";
    var dyes = ["cyan", "magenta", "yellow"];
    Promise.all(dyes.map(function (d) {
      return fetch(base + "spectral-dye-density-" + d + ".csv").then(function (r) { return r.text(); }).then(function (t) {
        var c = parseCSV(t);
        kodak[d] = { xs: c.xs, ys: c.ys, sa: statusA(c.xs, c.ys) };
      });
    })).then(function () {
      $("cmp-status").textContent = "";
      renderRefTable();
      run();
    }).catch(function () {
      $("cmp-status").textContent = "Couldn't load the reference data.";
    });

    function renderRefTable() {
      var rows = dyes.map(function (d) {
        var r = ratios(kodak[d].sa, d);
        return "<tr><td>" + d + "</td><td>" + fmt(kodak[d].sa.R, 3) + "</td><td>" + fmt(kodak[d].sa.G, 3) + "</td><td>" + fmt(kodak[d].sa.B, 3) +
          "</td><td>" + fmt(r.R, 2) + " / " + fmt(r.G, 2) + " / " + fmt(r.B, 2) + "</td></tr>";
      }).join("");
      $("cmp-ref").innerHTML = "<table><thead><tr><th>Dye</th><th>R</th><th>G</th><th>B</th><th>R / G / B relative to main channel</th></tr></thead><tbody>" + rows + "</tbody></table>";
    }

    var last = null;

    function run() {
      var dye = $("cmp-dye").value, mode = root.querySelector("input[name=cmp-mode]:checked").value;
      $("cmp-spectral").hidden = mode !== "spectral";
      $("cmp-densito").hidden = mode !== "densito";
      $("cmp-error").textContent = "";
      var ref = kodak[dye];
      if (!ref) return;
      var kr = ratios(ref.sa, dye);
      if (mode === "spectral") {
        var raw = parseCSV($("cmp-csv").value);
        var baseD = parseFloat($("cmp-base").value) || 0;
        if (raw.xs.length < 5) {
          drawSpectral($("cmp-chart"), dye, ref, null);
          $("cmp-results").innerHTML = "<p>Paste at least five wavelength, density pairs to compare.</p>";
          last = null;
          return;
        }
        var ys = raw.ys.map(function (y) { return y - baseD; });
        var lo = Math.max(420, raw.xs[0]), hi = Math.min(700, raw.xs[raw.xs.length - 1]);
        var gx = GRID.filter(function (w) { return w >= lo && w <= hi; });
        var gu = gx.map(function (w) { return interp(w, raw.xs, ys); });
        var gk = gx.map(function (w) { return interp(w, ref.xs, ref.ys); });
        var pu = peakOf(gx, gu), pk = peakOf(ref.xs, ref.ys);
        if (pu.d <= 0) { $("cmp-error").textContent = "Your curve has no positive density after subtracting the base."; return; }
        var scale = pk.d / pu.d;
        var gs = gu.map(function (y) { return y * scale; });
        var rms = Math.sqrt(gs.reduce(function (s, y, i) { return s + Math.pow(y - gk[i], 2); }, 0) / gs.length);
        var wu = fwhm(gx, gs), wk = fwhm(ref.xs, ref.ys);
        var usa = statusA(raw.xs, ys.map(function (y) { return y * scale; }));
        var ur = ratios(usa, dye);
        drawSpectral($("cmp-chart"), dye, ref, { xs: gx, ys: gs });
        var off = ["R", "G", "B"].filter(function (c) { return c !== MAIN[dye]; });
        last = {
          dye: dye, mode: "Spectral (" + gx.length + " points, " + lo + " to " + hi + " nm, base " + baseD + " subtracted)",
          rows: [
            ["Peak wavelength", pu.wl + " nm", pk.wl + " nm", signed(pu.wl - pk.wl, 0) + " nm"],
            ["Half-height width", fmt(wu.width, 0) + " nm", fmt(wk.width, 0) + " nm", signed(wu.width !== null && wk.width !== null ? wu.width - wk.width : null, 0) + " nm"],
            ["Unwanted absorption, " + off[0] + " / " + MAIN[dye], fmt(ur[off[0]], 2), fmt(kr[off[0]], 2), signed(ur[off[0]] - kr[off[0]], 2)],
            ["Unwanted absorption, " + off[1] + " / " + MAIN[dye], fmt(ur[off[1]], 2), fmt(kr[off[1]], 2), signed(ur[off[1]] - kr[off[1]], 2)],
            ["Spectral difference (RMS, after scaling)", fmt(rms, 3), "0", ""]
          ],
          notes: "Your curve is scaled by " + scale.toFixed(2) + " so its peak matches the Kodak dye. Lower RMS means a closer match; it is a project measure, not a standard."
        };
      } else {
        var v = {};
        ["R", "G", "B"].forEach(function (c) {
          v[c] = (parseFloat($("cmp-d" + c).value) || 0) - (parseFloat($("cmp-b" + c).value) || 0);
        });
        if (!(v[MAIN[dye]] > 0)) {
          drawBars($("cmp-chart"), dye, kr, { R: 0, G: 0, B: 0 });
          $("cmp-results").innerHTML = "<p>Enter the R, G and B density of your dye patch (and optionally of the base) to compare.</p>";
          last = null;
          return;
        }
        var ur2 = ratios(v, dye);
        drawBars($("cmp-chart"), dye, kr, ur2);
        var off2 = ["R", "G", "B"].filter(function (c) { return c !== MAIN[dye]; });
        last = {
          dye: dye, mode: "Status A densitometer, base subtracted",
          rows: [
            ["Main channel (" + MAIN[dye] + ") net density", fmt(v[MAIN[dye]], 2), fmt(ref.sa[MAIN[dye]], 2), ""],
            ["Unwanted absorption, " + off2[0] + " / " + MAIN[dye], fmt(ur2[off2[0]], 2), fmt(kr[off2[0]], 2), signed(ur2[off2[0]] - kr[off2[0]], 2)],
            ["Unwanted absorption, " + off2[1] + " / " + MAIN[dye], fmt(ur2[off2[1]], 2), fmt(kr[off2[1]], 2), signed(ur2[off2[1]] - kr[off2[1]], 2)]
          ],
          notes: "Ratios compare the shape of the dye, independent of how dense your patch is. Read the patch at a density near 1.0 for the best comparison. Kodak values are computed from the E-88 dye curve with ISO 5-3 Status A responses."
        };
      }
      renderResults();
    }

    function renderResults() {
      if (!last) return;
      var html = "<table><thead><tr><th>Measure</th><th>Your test</th><th>Kodachrome 64</th><th>Difference</th></tr></thead><tbody>" +
        last.rows.map(function (r) { return "<tr><td>" + r.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table><p>" + last.notes + "</p>";
      $("cmp-results").innerHTML = html;
    }

    function markdown() {
      if (!last) return "";
      var md = "**Comparison with Kodachrome 64 " + last.dye + " dye** (os-chrome compare tool, reference: Kodak E-88)\n\n";
      md += "Input: " + last.mode + "\n\n| Measure | Your test | Kodachrome 64 | Difference |\n|---|---|---|---|\n";
      md += last.rows.map(function (r) { return "| " + r.join(" | ") + " |"; }).join("\n") + "\n\n" + last.notes + "\n";
      return md;
    }

    $("cmp-copy").addEventListener("click", function () {
      var md = markdown();
      if (!md) { $("cmp-error").textContent = "Nothing to copy yet."; return; }
      var done = function () { $("cmp-copy").textContent = "Copied"; setTimeout(function () { $("cmp-copy").textContent = "Copy as Markdown for a report"; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(md).then(done, function () { $("cmp-md").hidden = false; $("cmp-md").value = md; });
      else { $("cmp-md").hidden = false; $("cmp-md").value = md; }
    });

    $("cmp-example").addEventListener("click", function () {
      // A made-up test: the Kodak dye shifted 12 nm, a bit wider, with extra blue absorption.
      var dye = $("cmp-dye").value, ref = kodak[dye];
      if (!ref) return;
      root.querySelector("input[name=cmp-mode][value=spectral]").checked = true;
      var lines = ["wavelength_nm,density"];
      var pk = peakOf(ref.xs, ref.ys).wl;
      for (var wl = 400; wl <= 700; wl += 10) {
        var src = pk + (wl - 12 - pk) / 1.15;
        var d = 0.8 * interp(src, ref.xs, ref.ys) + 0.08 * Math.exp(-Math.pow((wl - 430) / 30, 2)) + 0.05;
        lines.push(wl + "," + d.toFixed(3));
      }
      $("cmp-csv").value = lines.join("\n");
      $("cmp-base").value = "0.05";
      run();
    });

    root.addEventListener("input", run);
    root.addEventListener("change", run);
  }

  function boot() {
    var root = document.getElementById("k64-compare");
    if (root && !root.dataset.ready) { root.dataset.ready = "1"; init(root); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
