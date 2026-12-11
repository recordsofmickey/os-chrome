"""Extract the Kodachrome 64 curves from Kodak data sheet E-88 (June 2009).

The curves in the PDF are vector paths, so they can be read exactly instead of
traced by eye. Axis scales are calibrated from the positions of the tick labels.

Usage:
    python tools/extract_e88.py path/to/e88-2009_06.pdf

Writes CSV files to docs/data/kodachrome-64/ and SVG charts to docs/assets/charts/.
The PDF itself is Kodak's and is not in this repo. Source:
https://125px.com/docs/film/kodak/e88-2009_06.pdf
SHA-256: 484aa096910b000231c40ee57e75a0a20d7b525be6903aa3a4523ddcdca53ef0
"""
import csv
import math
import sys
from pathlib import Path

import numpy as np
import pymupdf

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "docs" / "data" / "kodachrome-64"
CHARTS = ROOT / "docs" / "assets" / "charts"

# Tick label positions on page 4 (PDF points) and their values. A least-squares
# fit gives the axis mapping, so a small offset in one label doesn't matter.
AXES = {
    "characteristic": {
        "x": ([71.2, 117.3, 163.2, 210.0, 256.2], [-3, -2, -1, 0, 1], "lin"),
        "y": ([321.9, 274.9, 228.6, 183.1, 137.0], [0, 1, 2, 3, 4], "lin"),
    },
    "sensitivity": {
        "x": ([75.3, 95.4, 115.5, 135.6, 155.7, 175.7, 195.8, 215.9, 236.0, 256.1, 275.8],
              [250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750], "lin"),
        "y": ([399.3, 436.9, 474.3, 512.4, 550.8], [2, 1, 0, -1, -2], "lin"),
    },
    "mtf": {
        "x": ([348.6, 370.0, 383.0, 392.0, 399.0, 421.0, 443.0, 472.0, 494.3, 516.0, 548.2],
              [1, 2, 3, 4, 5, 10, 20, 50, 100, 200, 600], "log"),
        "y": ([296.8, 277.6, 265.7, 251.4, 240.9, 229.9, 210.5, 198.5, 183.9, 174.4, 163.2],
              [1, 2, 3, 5, 7, 10, 20, 30, 50, 70, 100], "log"),
    },
    "dye": {
        "x": ([352.1, 413.5, 475.0, 536.4], [400, 500, 600, 700], "lin"),
        "y": ([575.8, 511.7, 447.3], [0, 0.5, 1.0], "lin"),
    },
}

# Drawing indices of the curves on page 4.
CURVES = {
    "characteristic": [2, 3, 4],
    "sensitivity": [16, 17, 18],
    "mtf": [46],
    "dye": [94, 95, 96, 97],
}


def fit(axis):
    px, val, scale = axis
    v = np.log10(val) if scale == "log" else np.array(val, float)
    a, b = np.polyfit(px, v, 1)
    return (lambda p: 10 ** (a * p + b)) if scale == "log" else (lambda p: a * p + b)


def sample_path(drawing, steps=24):
    pts = []
    for it in drawing["items"]:
        if it[0] == "l":
            p1, p2 = it[1], it[2]
            pts += [(p1.x, p1.y), (p2.x, p2.y)]
        elif it[0] == "c":
            p0, c1, c2, p3 = it[1], it[2], it[3], it[4]
            for t in np.linspace(0, 1, steps):
                u = 1 - t
                x = u**3 * p0.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t**3 * p3.x
                y = u**3 * p0.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t**3 * p3.y
                pts.append((x, y))
    return pts


def to_data(pts, fx, fy):
    arr = sorted((fx(x), fy(y)) for x, y in pts)
    xs, ys = [], []
    for x, y in arr:
        if xs and abs(x - xs[-1]) < 1e-9:
            continue
        xs.append(x)
        ys.append(y)
    return np.array(xs), np.array(ys)


def resample(xs, ys, step, log=False):
    if log:
        lx = np.log10(xs)
        grid = np.arange(math.ceil(lx[0] / step) * step, lx[-1] + 1e-9, step)
        return 10 ** grid, np.interp(grid, lx, ys)
    grid = np.arange(math.ceil(xs[0] / step) * step, xs[-1] + 1e-9, step)
    return grid, np.interp(grid, xs, ys)


def write_csv(name, header, rows):
    DATA.mkdir(parents=True, exist_ok=True)
    with open(DATA / name, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(header)
        for r in rows:
            w.writerow(r)


def main(pdf):
    page = pymupdf.open(pdf)[3]
    drawings = page.get_drawings()
    out = {}
    for plot, idx in CURVES.items():
        fx, fy = fit(AXES[plot]["x"]), fit(AXES[plot]["y"])
        out[plot] = [to_data(sample_path(drawings[i]), fx, fy) for i in idx]

    # Characteristic curves: R has the highest D-max, then G, then B.
    char = sorted(out["characteristic"], key=lambda c: -c[1].max())
    char = dict(zip(["red", "green", "blue"], char))
    # Sensitivity: order by peak wavelength, blue < green < red layer.
    sens = sorted(out["sensitivity"], key=lambda c: c[0][np.argmax(c[1])])
    sens = dict(zip(["yellow_forming", "magenta_forming", "cyan_forming"], sens))
    # Dyes: visual neutral is the highest curve overall; the others by peak.
    dyes = sorted(out["dye"], key=lambda c: -c[1].mean())
    neutral, rest = dyes[0], sorted(dyes[1:], key=lambda c: c[0][np.argmax(c[1])])
    dyes = dict(zip(["yellow", "magenta", "cyan"], rest))
    dyes["visual_neutral"] = neutral
    mtf = out["mtf"][0]

    # CSV files on regular grids.
    for name, (xs, ys) in char.items():
        gx, gy = resample(xs, ys, 0.05)
        write_csv(f"characteristic-{name}.csv", ["log_exposure_lux_s", "density"],
                  [(f"{x:.2f}", f"{y:.3f}") for x, y in zip(gx, gy)])
    for name, (xs, ys) in sens.items():
        gx, gy = resample(xs, ys, 5)
        write_csv(f"spectral-sensitivity-{name.replace('_', '-')}.csv", ["wavelength_nm", "log_sensitivity"],
                  [(f"{x:.0f}", f"{y:.3f}") for x, y in zip(gx, gy)])
    for name, (xs, ys) in dyes.items():
        gx, gy = resample(xs, ys, 5)
        write_csv(f"spectral-dye-density-{name.replace('_', '-')}.csv", ["wavelength_nm", "diffuse_spectral_density"],
                  [(f"{x:.0f}", f"{max(y, 0):.3f}") for x, y in zip(gx, gy)])
    gx, gy = resample(*mtf, 0.05, log=True)
    write_csv("mtf.csv", ["cycles_per_mm", "response_percent"],
              [(f"{x:.2f}", f"{y:.1f}") for x, y in zip(gx, gy)])

    charts(char, sens, dyes, mtf)


def charts(char, sens, dyes, mtf):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    CHARTS.mkdir(parents=True, exist_ok=True)
    plt.rcParams.update({
        "font.family": "sans-serif", "font.size": 10, "axes.spines.top": False,
        "axes.spines.right": False, "axes.grid": True, "grid.color": "#dddddd",
        "grid.linewidth": 0.6, "svg.fonttype": "none", "figure.dpi": 100,
    })
    note = "Digitised from Kodak E-88 (2009). Process K-14."
    DYE = {"cyan": "#0099b8", "magenta": "#c2185b", "yellow": "#d4a106", "visual_neutral": "#555555"}
    RGB = {"red": "#d32f2f", "green": "#388e3c", "blue": "#1976d2"}

    def save(fig, name):
        fig.text(0.99, 0.01, note, ha="right", va="bottom", fontsize=7, color="#888888")
        fig.tight_layout(rect=(0, 0.03, 1, 1))
        fig.savefig(CHARTS / name, format="svg", transparent=True)
        plt.close(fig)

    # All dyes together.
    fig, ax = plt.subplots(figsize=(7, 4))
    for name in ["yellow", "magenta", "cyan", "visual_neutral"]:
        xs, ys = dyes[name]
        ax.plot(xs, np.clip(ys, 0, None), color=DYE[name], lw=2 if name != "visual_neutral" else 1.4,
                ls="-" if name != "visual_neutral" else "--", label=name.replace("_", " ").capitalize())
    ax.set(xlabel="Wavelength (nm)", ylabel="Diffuse spectral density", xlim=(400, 700), ylim=(0, 1.7),
           title="Kodachrome 64: spectral dye density")
    ax.legend(frameon=False, ncol=4, loc="upper center", fontsize=8)
    save(fig, "k64-dye-density-all.svg")

    # One chart per dye.
    for name in ["cyan", "magenta", "yellow"]:
        xs, ys = dyes[name]
        fig, ax = plt.subplots(figsize=(4.5, 3))
        ax.fill_between(xs, 0, np.clip(ys, 0, None), color=DYE[name], alpha=0.15)
        ax.plot(xs, np.clip(ys, 0, None), color=DYE[name], lw=2)
        peak = xs[np.argmax(ys)]
        ax.axvline(peak, color=DYE[name], lw=0.8, ls=":")
        ax.annotate(f"peak {peak:.0f} nm", (peak, ys.max()), xytext=(6, -4), textcoords="offset points",
                    fontsize=8, color=DYE[name])
        ax.set(xlabel="Wavelength (nm)", ylabel="Density", xlim=(400, 700), ylim=(0, 1.4),
               title=f"{name.capitalize()} dye")
        save(fig, f"k64-dye-{name}.svg")

    # Characteristic curves.
    fig, ax = plt.subplots(figsize=(6, 4))
    for name in ["red", "green", "blue"]:
        xs, ys = char[name]
        ax.plot(xs, ys, color=RGB[name], lw=2, label=f"{name.capitalize()} (Status A)")
    ax.set(xlabel="Log exposure (lux-seconds)", ylabel="Density", xlim=(-3, 1), ylim=(0, 4),
           title="Kodachrome 64: characteristic curves")
    ax.legend(frameon=False)
    save(fig, "k64-characteristic.svg")

    # Spectral sensitivity.
    fig, ax = plt.subplots(figsize=(6, 4))
    label = {"yellow_forming": "Yellow-forming (blue-sensitive)", "magenta_forming": "Magenta-forming (green-sensitive)",
             "cyan_forming": "Cyan-forming (red-sensitive)"}
    col = {"yellow_forming": DYE["yellow"], "magenta_forming": DYE["magenta"], "cyan_forming": DYE["cyan"]}
    for name in ["yellow_forming", "magenta_forming", "cyan_forming"]:
        xs, ys = sens[name]
        ax.plot(xs, ys, color=col[name], lw=2, label=label[name])
    ax.set(xlabel="Wavelength (nm)", ylabel="Log sensitivity", xlim=(350, 750), ylim=(-2, 2),
           title="Kodachrome 64: spectral sensitivity")
    ax.legend(frameon=False, fontsize=8, loc="upper right")
    save(fig, "k64-spectral-sensitivity.svg")

    # MTF.
    fig, ax = plt.subplots(figsize=(6, 3.6))
    xs, ys = mtf
    ax.plot(xs, ys, color="#555555", lw=2)
    ax.set(xscale="log", yscale="log", xlabel="Spatial frequency (cycles/mm)", ylabel="Response (%)",
           xlim=(1, 600), ylim=(1, 150), title="Kodachrome 64: modulation transfer")
    from matplotlib.ticker import FixedLocator, NullLocator, ScalarFormatter
    for axis, ticks in ((ax.xaxis, [1, 2, 5, 10, 20, 50, 100, 200, 500]), (ax.yaxis, [1, 2, 5, 10, 20, 50, 100])):
        axis.set_major_locator(FixedLocator(ticks))
        axis.set_minor_locator(NullLocator())
        axis.set_major_formatter(ScalarFormatter())
    save(fig, "k64-mtf.svg")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "e88-2009_06.pdf")
