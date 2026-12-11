# os-chrome

An open, collaborative blueprint for a **non-substantive colour reversal process**: a film-and-chemistry system where the colour dyes aren't built into the film, but added layer by layer during development. This is the principle behind the classic K-14 process.

The goal is to understand that process completely, work out how it could be done in a simpler way while keeping the look of Kodachrome 64, and document all of it so that someone else can build it. The project itself doesn't build machines or offer processing.

!!! note "Status"
    Theory and documentation. Nothing here has been built or tested by the project yet.

!!! info "Not affiliated with Kodak"
    Not affiliated with Eastman Kodak or Kodak Alaris. "Kodachrome" and "Kodak" are trademarks of their owners and are used here only to describe historical products.

## How the process works (short version)

1. Remove the anti-halation backing
2. **First developer**: black-and-white development of all three layers
3. Re-expose the bottom layer with red light through the base, then a **cyan** colour developer
4. Re-expose the top layer with blue light from the front, then a **yellow** colour developer
5. Fog the middle layer, then a **magenta** colour developer
6. Bleach and fix away all silver, leaving only dye
7. Wash, dry, mount

Full sequence with Kodak's times and temperatures: [process sequence](02-process-sequence.md).

## Where to start

- **New here:** read [what we know so far](what-we-know.md), a one-page summary.
- **Curious:** read the [process sequence](02-process-sequence.md) and the [film structure](01-film-structure.md).
- **Chemists:** start with the [reference process](reference-process-us3658525.md), then the [open questions](open-questions.md) and [safer chemistry](safer-chemistry.md).
- **Engineers:** the [machine architecture](machine/architecture.md) and the [first developer station](stations/02-first-developer.md).
- **Former K-14 lab staff, or anyone with old manuals:** your knowledge is the most valuable thing this project can get. See [references](references.md) for what's still wanted.
- **Experimenters:** read [safety and waste](safety-and-waste.md) first.

## Evidence levels

Every claim is tagged, so you can see what's known and what's guessed:

| Tag | Meaning |
|---|---|
| `[KNOWN]` | Documented in a citable source |
| `[INFERRED]` | Follows from known chemistry or physics, not documented for this process |
| `[SPECULATIVE]` | An idea or guess, untested |
| `[TESTED]` | Verified by an experiment report |

More in [principles](00-principles.md).

## How to help

- **Pick a small task:** the [issues on GitHub](https://github.com/recordsofmickey/os-chrome/issues) are split into tasks one person can do. New here? Try a [good first issue](https://github.com/recordsofmickey/os-chrome/labels/good%20first%20issue).
- **Ask or share a lead:** use [GitHub Discussions](https://github.com/recordsofmickey/os-chrome/discussions).
- **No GitHub account, or not familiar with Git?** Email [michiel@rolllog.io](mailto:michiel@rolllog.io) with your source, correction or result. It will be added with credit.
- **Comfortable with Git:** see the [contributing guide](https://github.com/recordsofmickey/os-chrome/blob/master/CONTRIBUTING.md).

Documentation is licensed under [CC BY-SA 4.0](https://github.com/recordsofmickey/os-chrome/blob/master/LICENSE).
