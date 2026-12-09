# Contributing

Thanks for helping. This project only works if what is known stays clearly separated from what is guessed.

## Rules

1. **Tag every claim** with an evidence level: `[KNOWN]`, `[INFERRED]`, `[SPECULATIVE]` or `[TESTED]`. See [docs/00-principles.md](docs/00-principles.md).
2. **`[KNOWN]` needs a source.** Add it to [docs/references.md](docs/references.md) and link it. Patents, Kodak publications, journal articles, lab manuals and first-hand accounts all count. Say which it is.
3. **Don't paste copyrighted manuals.** Summarise in your own words and cite. Short quotes are fine.
4. **`[TESTED]` needs an experiment report** in `experiments/`, using the [template](experiments/TEMPLATE.md). Include failures; they are just as useful.
5. **Safety first.** Don't add procedures without the hazards of the chemicals involved. Read [docs/safety-and-waste.md](docs/safety-and-waste.md).
6. **No trademarks in product names.** Describe historical products by name, but don't name anything this project makes after them.

## How

- **Small fix or source:** open a pull request directly.
- **New idea or hypothesis:** open an issue with the *Hypothesis* template first.
- **Experiment results:** add a report in `experiments/` and open a PR. Use the *Experiment report* issue template if you only have raw notes.
- **Disagreement:** argue it in an issue, with sources. If it can't be settled, document both positions in [docs/open-questions.md](docs/open-questions.md).

## Style

- Metric units, temperatures in °C.
- Concentrations in g/L or mL/L, with the exact chemical name and CAS number where possible.
- One station per file in `docs/stations/`, using the same headings as the others.
- Plain language. Explain jargon or add it to the [glossary](docs/glossary.md).
