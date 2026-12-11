# os-chrome

An open, collaborative blueprint for a **non-substantive colour reversal process**: a film-and-chemistry system where the colour dyes are not built into the film, but added layer by layer during development.

This is the principle behind the classic K-14 process. The goal is to understand that process completely, work out how it could be done in a simpler way while keeping the look of Kodachrome 64, and document all of it so that someone else can build it. The project itself doesn't build machines or offer processing.

**Read the docs as a website: [recordsofmickey.github.io/os-chrome](https://recordsofmickey.github.io/os-chrome/)**

> **Status:** theory and documentation. Nothing here has been built or tested yet.
>
> **Not affiliated with Eastman Kodak or Kodak Alaris.** "Kodachrome" and "Kodak" are trademarks of their owners and are used here only to describe historical products. This project does not use, and will not use, those names for anything it produces.

## Why

Every other colour film carries its dye couplers in the emulsion. A non-substantive film is essentially three stacked black-and-white emulsions, with the colour added during processing. That gives thin layers, sharp images and very stable dyes, but it needs a complex, tightly controlled process. The last commercial line stopped in January 2011. The knowledge is scattered, partly undocumented, and getting older.

This repo tries to collect what is known, mark clearly what is guessed, and give people a structure to add to.

## How the process works (short version)

1. Remove the anti-halation backing
2. **First developer**: black-and-white development of all three layers
3. Re-expose the bottom layer with red light through the base, then a **cyan** colour developer
4. Re-expose the top layer with blue light from the front, then a **yellow** colour developer
5. Chemically fog the middle layer, then a **magenta** colour developer
6. Bleach and fix away all silver, leaving only dye
7. Wash, dry, mount

Full sequence: [docs/02-process-sequence.md](docs/02-process-sequence.md)

## Repo structure

```
docs/
  00-principles.md         How to read and write here (evidence levels)
  01-film-structure.md     What the film looks like, layer by layer
  02-process-sequence.md   Every step, in order, with status
  reference-process-us3658525.md  Full published formulas for a coupler-free reversal process
  stations/                One file per processing station
  machine/                 The processing machine: transport, control, layout
  process-control.md       Control strips, densitometry, limits, fault diagnosis
  safety-and-waste.md      Chemical safety, effluent, silver recovery
  safer-chemistry.md       Proposed less hazardous replacements, as open experiments
  prior-work.md            Earlier hand-processing attempts and revival efforts
  open-questions.md        What nobody has figured out yet
  references.md            Sources
  sources/                 Archived patents, checksums of Kodak documents
  glossary.md              Terms
experiments/               Experiment template and reports
```

## Evidence levels

Every claim in the docs is tagged:

| Tag | Meaning |
|---|---|
| `[KNOWN]` | Documented in a citable source (link it) |
| `[INFERRED]` | Follows from known chemistry or physics, not documented for this process |
| `[SPECULATIVE]` | An idea or guess, untested |
| `[TESTED]` | Verified by an experiment in `experiments/` (link it) |

Details: [docs/00-principles.md](docs/00-principles.md)

## Where to start

**Short version:** [what we know so far](docs/what-we-know.md).

**Pick a small task:** the [issues](https://github.com/recordsofmickey/os-chrome/issues) are split into tasks one person can do, from reading a manual section to a one-evening experiment. New here? Start with a [good first issue](https://github.com/recordsofmickey/os-chrome/labels/good%20first%20issue).

- **Chemists:** start with the [reference process](docs/reference-process-us3658525.md), then the [open questions](docs/open-questions.md), especially the colour developers and fogging agent
- **Engineers:** [machine architecture](docs/machine/architecture.md) and the [first developer station](docs/stations/02-first-developer.md)
- **Primary source:** Kodak's K-14M manual (Z-50) is archived at [125px.com](https://125px.com/techdocs/kodak/#k-14-process-manual). Times, temperatures and process control in this repo come from it.
- **People with old process manuals or lab experience:** please add sources to [references](docs/references.md). First-hand knowledge from former K-14 lab staff is the most valuable thing this project can get.
- **Home experimenters:** read [safety](docs/safety-and-waste.md), then use the [experiment template](experiments/TEMPLATE.md)

See [CONTRIBUTING.md](CONTRIBUTING.md). No GitHub account? Email michiel@rolllog.io and it will be added with credit.

## License

Documentation is licensed under [CC BY-SA 4.0](LICENSE). Hardware designs, once they exist, will get an open hardware license (proposed: CERN-OHL-S v2).
