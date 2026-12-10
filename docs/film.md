# Getting film

Kodachrome hasn't been made since 2009. Without coupler-free film there is nothing to process, so this page lists the options, from most to least realistic. Most of them are `[SPECULATIVE]`: they are routes to explore, not plans.

The key idea: **separate the chemistry problem from the film problem.** The look of Kodachrome 64 comes mainly from the dyes, and the dyes come from the chemistry (see [principles](00-principles.md#the-reference-kodachrome-64)). That part can be tested without any Kodachrome at all.

## 1. Test the chemistry on ordinary black-and-white film

- `[INFERRED]` In a non-substantive process the dye forms from the colour developing agent and a coupler dissolved in the developer [R7]. The same reaction works on any silver halide film: develop black-and-white film in a colour developer with one coupler, then bleach and fix, and a single-colour dye image remains.
- `[INFERRED]` Using fresh, cheap black-and-white film (for example Fomapan or HP5), each coupler and colour developer can be tested on its own: dye hue, density and stability.
- `[SPECULATIVE]` Measure the dye density of the result and compare it with the Kodachrome 64 dye curves in data sheet E-88 [R5]. That shows which couplers get close to the look, before anyone needs Kodachrome.
- Limits: a single-layer film shows the dye, not the layer interaction (interimage effects) or the sharpness of a thin three-layer film.
- Forum discussion suggests the same idea with ready-made colour-toning couplers (Rockland Polytoner) [R10].

This is the most realistic first experiment for the whole project. See the GitHub issues.

## 2. Expired Kodachrome 64

- For tests of the full process: the real layer structure, the real look.
- `[INFERRED]` Finite supply, and aged: fog and speed loss mean results will be slightly off for any new film.
- Black-and-white processing of old Kodachrome is well documented and useful for practice (see [prior work](prior-work.md)).

## 3. A film manufacturer coats coupler-free film

- `[INFERRED]` Technically simpler than modern colour film: three black-and-white emulsions with spectral sensitisation, a yellow filter layer and interlayers (see [film structure](01-film-structure.md)). The hardest part of modern colour film, dispersing couplers inside the emulsion layers, isn't needed.
- `[INFERRED]` The hard parts that remain: clean spectral separation between layers, a filter layer that blocks blue re-exposure, and coating several layers precisely.
- `[KNOWN]` Small makers can still develop new colour film: Harman (the maker of Ilford black-and-white film) launched Phoenix 200 in December 2023, a colour film developed and coated entirely in-house at its UK factory [R24].

Candidate manufacturers, all `[SPECULATIVE]` and not contacted:

| Maker | Why |
|---|---|
| Harman Technology (UK) | Recent in-house colour film development (Phoenix) on top of black-and-white expertise |
| Ferrania (Italy) | Coating lines, stated interest in colour |
| Adox (Germany) | Makes its own emulsions, small coating machine |
| Foma (Czech Republic), ORWO (Germany) | Established black-and-white emulsion makers |
| Eastman Kodak (US) | Holds the original know-how; least likely to engage |

- `[SPECULATIVE]` What a manufacturer would need from this project: a spec, not a wish. Layer structure, spectral sensitivity targets, the processing sequence, target curves (from E-88), and evidence of demand.

## 4. A commissioned or crowdfunded run

- `[SPECULATIVE]` A brand or community commissions a batch from an existing coater, as some film brands do today.
- `[SPECULATIVE]` Minimum batch sizes are expensive; an estimate of tens of thousands of euros at least, unconfirmed. Proof of demand comes first.

## 5. Hand-made emulsion

- `[INFERRED]` Hobbyists already make and coat single-layer emulsions.
- `[SPECULATIVE]` A single panchromatic or spectrally sensitised layer on sheet film or glass makes a useful test object. Sheet film also makes re-exposure easier. A full three-layer stack with filter layer by hand is research-level work.

## Open questions

- Which manufacturer could coat three spectrally separated layers plus a filter layer, and at what minimum run?
- Can the yellow filter layer use a dye that becomes opaque during the first developer, instead of Carey Lea silver?
- Which modern spectral sensitising dyes give the cleanest separation?
