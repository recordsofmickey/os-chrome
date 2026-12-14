# Prior work

Other people who tried to process coupler-free film in colour after K-14 ended, or who worked on related ideas. Add anything missing, with a link.

## Hand processing in colour

Overview, newest first:

| Who | Year | Film | Published detail |
|---|---|---|---|
| Adrian Cousins (adycousins) | 2021 | Super 8 Kodachrome | Full step list, times, temperatures, re-exposure doses and filters; formulas by patent reference |
| VSCO R&D | around 2018 to 2020 | Kodachrome (KC25 preset) | Approach and lessons, no formulas |
| Kelly-Shane Fuller | 2017 to 2020 | Kodachrome 64 | Step list and lessons, no formulas |
| Paweł Pająk | 2019 | Kodachrome 25 | Full formulas, couplers, step list |
| Stephen Frizza | 2012 | Kodachrome 64 | Results only |

Thanks to u/5_photons on r/AnalogCommunity for pointing to several of these.

### Adrian Cousins, 2021 [R27]

The most recent and most reproducible account. Posted on Photrio as user adycousins (the full name is from community reports, not the thread). Super 8 Kodachrome processed in colour in a kitchen, with a Lomo tank and a home-built re-exposure device. He says he has no formal photographic training.

Sources he combined `[KNOWN]` [R27], the same ones this project uses:

- Colour developers and couplers from the original 1938 Mannes and Godowsky patent, US 2,252,718 [R28]. Isopropyl alcohol as solvent for the yellow coupler. See [the 1938 formulas](reference-process-us3658525.md#second-reference-us-2252718-1938).
- First developer from Bent and Mowrey, US 3,658,525 [R7] (the [reference process](reference-process-us3658525.md)).
- Re-exposure doses from the Kodak K-Lab theory guide [R6].

Process `[KNOWN]` [R27]:

| Step | Time | Temp |
|---|---|---|
| Rem-jet removal bath | 5:00 | |
| Wash | 4:00 | |
| First developer | 4:00 | |
| Wash | 2:00 | |
| Remove from spiral, remove rem-jet | | |
| Red re-exposure: 1000 µW·s/cm² through a 5 mm Kopp 2403 filter | | |
| Cyan developer (coupler added just before) | 12:00 | 20 °C |
| Wash | 3:00 | |
| Blue re-exposure: 230 µW·s/cm² through a 5 mm Schott BG25 filter | | |
| Yellow developer | 10:00 | 20 °C |
| Wash | 3:00 | |
| White light exposure | 8:00 | |
| Magenta developer | 5:00 | 20 °C |
| Wash, ferricyanide bleach, wash | 3:00, 8:00, 1:00 | bleach 24 °C |
| Sodium thiosulfate fixer | 6:00 | 24 °C |
| Wash | 6:00 | |
| Stabiliser | 1:00 | 24 °C |

Re-exposure device `[KNOWN]` [R27]: Arduino-controlled, measures dose in µW·s/cm² and moves the film past lamp and filter at a regulated speed, using Rob Tillaart's open Arduino library. He reported using 5 mm Kopp 2403 for red and 5 mm SCHOTT BG25 for blue, in place of the LB3 he said was unavailable [R27]. See [manufacturer data and thickness notes](references.md#filter-and-re-exposure-sources).

Why it matters:

- `[KNOWN]` Cousins reported using the same numerical doses listed in the K-Lab theory guide in his own optical setup [R6] [R27].
- `[INFERRED]` The trial does not establish spectral equivalence: equal energy per unit area does not describe the distribution of that energy over wavelengths, and the film layers respond differently to different wavelengths.
- `[KNOWN]` Another case of white light replacing chemical fogging, see [safer chemistry S7](safer-chemistry.md#s7-white-light-instead-of-chemical-fogging).
- `[INFERRED]` Room-temperature colour development with longer times works, which makes hand processing simpler.
- `[SPECULATIVE]` His re-exposure device is a ready answer to [issue #17](https://github.com/recordsofmickey/os-chrome/issues/17). Worth asking whether he'd share the design.

### VSCO R&D, around 2018 to 2020 [R25]

The photo app company VSCO processed real Kodachrome in colour to build a digital preset (KC25), rather than modelling it by eye. Written up by Kyle Hale on the VSCO engineering blog, August 2020.

- `[KNOWN]` About two years of work, with custom-synthesised chemicals and custom-built hardware [R25].
- `[KNOWN]` Expired film, kept frozen. Separate cyan, yellow and magenta developers mixed from custom chemicals. A small test strip took hours by hand in the dark; about ten tests a week [R25].
- `[KNOWN]` Early results had poor density and extremely low contrast. After months of iteration they reached acceptable D-min and D-max, colour balance, and consistency within a batch [R25].
- `[KNOWN]` They used single-dye-layer tests, logged every experiment, and automated parts of the process for consistency [R25].
- `[KNOWN]` The resulting digital model still needed contrast and channel corrections to match original K-14 slides [R25].
- No formulas, couplers or timings published.

Why it matters: a well-funded team confirms that D-min, D-max and contrast are the hard targets, and that testing one dye layer at a time works, the approach of [getting film, option 1](film.md#1-test-the-chemistry-on-ordinary-black-and-white-film).

### Paweł Pająk, 2019 [R11]

The most complete public account so far. Kodachrome 25, shot in a Canon AE-1 Program, processed in colour by hand with formulas he based on Kodak patents and books. He calls the result far from the final look he wants, but with colour clearly present. He credits Kelly-Shane Fuller with doing it first and sharing which couplers to use.

Process `[KNOWN]` [R11]:

| # | Step | Time |
|---|---|---|
| 1 | First developer | 3:15 |
| 1b | Rinse and rem-jet removal | |
| 2 | Red LED re-exposure, back of the film | |
| 3 | Cyan colour developer | 5:00 |
| 4 | Blue LED re-exposure, front of the film | |
| 5 | Yellow colour developer | 5:00 |
| 6 | White light: a flash from about 30 cm, both sides | |
| 7 | Magenta colour developer | 5:00 |
| 8 | Bleach-fix (from a C-41 kit) | 5:00 |

No temperatures, LED wavelengths or doses are given. Re-exposures done in complete darkness. About one hour in total.

Couplers `[KNOWN]` [R11]:

| Colour | Coupler |
|---|---|
| Cyan | 1-Naphthol |
| Yellow | p-Chloroacetoacetanilide |
| Magenta | 4-Nitrophenylacetonitrile |

Couplers were dissolved in a small amount of acetone warmed to about 35 °C and added to the colour developer just before use.

Formulas per litre `[KNOWN]` [R11]:

| First developer | Amount | | Colour developer base | Amount |
|---|---|---|---|---|
| Sodium hexametaphosphate | 0.70 g | | Sodium hexametaphosphate | 0.6 g |
| Sodium sulfite | 79 g | | Sodium sulfite | 10 g |
| Metol | 5 g | | Potassium bromide | 0.55 g |
| Sodium hydroxide | 1 g | | Potassium iodide (1 %) | 26 mL |
| Hydroquinone | 2 g | | CD-3 | 10 g |
| Sodium carbonate | 35 g | | Sodium hydroxide | 2.1 g |
| Potassium iodide (1 %) | 12.5 mL | | Hydroxylamine hydrochloride | 0.65 g |
| Potassium bromide | 3.5 g | | Sodium phosphate | 40 g |
| Potassium thiocyanate | 1.4 g | | Phenidone | 0.5 g |
| | | | Coupler | 3 g |

No temperatures given. Bleach-fix from a C-41 kit. His colour developer base closely follows the yellow developer of the reference process, with CD-3 as developing agent.

Why it matters for this project:

- His first developer is almost identical to the MQ developer in the [reference process](reference-process-us3658525.md). An independent check of that formula.
- White-light fogging of the magenta layer worked: evidence for [safer-chemistry S7](safer-chemistry.md#s7-white-light-instead-of-chemical-fogging).
- The three couplers are simple, commercially available chemicals. That makes a first experiment realistic.

### Kelly-Shane Fuller, 2017 to 2020 [R13] [R26]

Oregon-based photographer who brought back colour processing of Kodachrome 64, credited by Pająk with first sharing which couplers to use. Wrote it up on EMULSIVE in May 2020.

- `[KNOWN]` Steps: first developer, rem-jet removal, then cyan, yellow and magenta colour developers with red, blue and full-spectrum light re-exposures between them, ferric bleach, fix, washes in between [R26].
- `[KNOWN]` Done in the dark in a processing machine he built, with a multicoloured LED flashlight for the re-exposures. Chemicals ordered from China; many original chemicals were unavailable and he researched replacements for about six months before the first test [R26].
- `[KNOWN]` First roll: colour, but wrong balance, some wrong colours, a very thin slide. Later rolls improved, with many failures along the way [R26].
- `[KNOWN]` Ongoing problems: base fog (he was working on a stabilising chemistry), and results depending strongly on the age and storage of each roll. A bug in his machine. He stopped accepting customer rolls for a while; a sponsoring company later provided lab services [R26].
- No formulas, times or temperatures published.

Why it matters: base fog and roll-to-roll variation in expired film are the practical problems to plan for.

### Stephen Frizza, 2012 to around 2018 [R12] [R21] [R22] [R23]

Sydney-based lab owner (later Rewind Lab) who also printed Ilfochrome. The only person known to have processed Kodachrome in colour in a professional lab setting after 2010.

What is known:

- `[KNOWN]` In March 2012 he posted colour results on his personal Facebook page: three frames of a colour chart on Kodachrome 64, with KR64 edge markings visible [R12].
- `[KNOWN]` In his own words, it was a personal test in his lab, using a "butchered" version of K-14 with improvised adaptations, not strict K-14 [R12].
- `[KNOWN]` He said the chemistry does not keep, called it a one-shot process, and could not guarantee archival stability [R12].
- `[KNOWN]` He said it needs a fully equipped professional lab, and did not recommend anyone try it at home [R12].
- `[KNOWN]` His process was reportedly not compatible with a K-Lab, and his yellow dye developer was not from K-14 (quoted by others, 2016) [R22].
- `[KNOWN]` He reportedly used recreations of the original couplers (second-hand report, 2016) [R22].
- `[KNOWN]` He asked on Photrio whether people would pay $260 per roll, minimum five rolls, paid in advance [R21]. A later post says he offered processing at around $230 a roll, without takers [R23].
- `[KNOWN]` He stopped taking requests, citing cost, a small amount of chemistry left, and no new film being made [R12] [R22].

What was never published, as far as found: process steps, re-exposure method, couplers, colour developing agents, or formulas.

Why it matters for this project:

- His results show that a colour image is possible with adapted chemistry, not only with exact K-14M.
- Cost and chemistry shelf life were the blockers, not the method. Both are things a shared, open recipe could improve.
- `[SPECULATIVE]` He is the most experienced person to ask. A polite request for any notes, even partial, could save a lot of trial and error.

### Photo Engineer's coupler advice [R22]

- `[KNOWN]` Photo Engineer, the former Kodak chemist on Photrio, wrote that Kodak's K-14 patents are abandoned and open, and that the coupler names are in the patents. The original Kodachrome couplers were custom-made for Kodak [R22].
- `[KNOWN]` He suggested 4-chloro-1-naphthol as a cyan coupler: a credible cyan dye, but "by no means a Kodachrome coupler" [R22].
- `[KNOWN]` He offered to teach the whole process to anyone who could get the couplers and colour developing agents, estimating a dozen rolls of test film and a lot of trial and error [R21].

## Revival efforts

- **Kevin Kittle's K-Lab project, around 2011:** mentioned on Photrio as a possible route if equipment and chemicals could be found [R21]. No later results found.

- **Kodachrome Revival Project, around 2010** [R14]: announced on RangefinderForum with a Twitter account and a planned website. No later results found.
- **Ferrania:** forum posts mention asking Ferrania about producing couplers, without a clear answer [R10]. Nothing came of it as far as is known.
- **Kodachrome wiki (Kodachromia)** [R15]: fan wiki with K-14 and K-Lab pages. Mentions a group assessing a K-14 line built from orphaned hardware and new chemicals.

## Related, not chemical

- **neochrome / spektrafilm** [R16]: a digital film simulation project that models the K-14 principle (three B&W layers, dyes formed in processing) rather than E-6.

## Black-and-white processing of Kodachrome

Developing old Kodachrome as a black-and-white negative is well documented and widely done. Useful for rem-jet removal practice and for testing first developers on expired film. Example: [Tekarra Studios](https://tekarra.net/kodachrome-bw-process).
