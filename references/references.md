# References — everything we looked at

The catalogue of the sources behind RYZHE: what each was for, what we took, and
what we rejected and why. Two rules govern this file:

- **Licensing.** Assets from other sites are never copied here. They are linked
  and described. Only images Rishi supplied himself are committed, under
  `brand/references/` and `brand/mark/`.
- **Evidence.** Where a reason is recorded in the crew's reports it is stated as
  fact; where it is the crew's judgement it is marked *(judgement)*.

## Sites

| Reference | What it was for | What we took | What we rejected, and why |
| --- | --- | --- | --- |
| **KeebSound** — keebsound.com | A mechanical-keyboard sound site, referenced when building the interface cue pack | The *idea* of mechanical key cues for interface sound | Their audio. Their terms forbid scraping, and nothing was taken; the cue pack is synthesised from noise and resonance in Web Audio (PROT-72). |
| **matthewtrent.me** | The study of what makes a personal site feel alive (PROT-71) | Captions written in the owner's own first-person voice; the object-as-navigation idea; density of first-person specificity | The cork-board texture, sticker art, metrics, swagger, testimonials, VT323/Inter, and the "still building, still obsessed" register — all measured as either fabricated at Rishi's true scale, or a break of the design lock (PROT-71). |
| **mannan.io** | The motion study (PROT-20) | The *quality*: scroll-linked continuity, the sense of one continuous object, native scroll, one live element per viewport | Dot-matrix letterforms, spring-displaced type, Courier uppercase, scroll-jacking. The language borrows the confidence, none of the effects. |
| **Rauno, Emil, Paco, Brian Lovin, and the rest** | The corpus study of the best personal sites (PROT-11) | Patterns: the hero is a sentence not a slogan; a type scale you can count on one hand; measure in em; colour is two or three values plus one accent; motion as a ladder with named rungs | Their surfaces. The study is a measurement of patterns, not a mood board. |

## His own supplied images

Committed, licence-safe, because they are Rishi's.

| File | What it is | Status |
| --- | --- | --- |
| `brand/mark/signature-source-artwork.jpg` | The hand-drawn RYZHE signature monogram, the source the SVG mark was traced from | Committed |
| `brand/references/pale-yellow-guitar.png` | A pale single-cut electric guitar with pickups in the body colour — reference for modelling the guitar in the site's own language | Committed; the modelled guitar is queued, not shipped |

## The eight hardware photographs

Rishi sent eight hardware references when the controls looked like boxes drawn on
the page. They produced the metal vocabulary (`material.md`), not a photoreal
skin.

- **What we took:** the recess-vs-elevation read (a well is material removed, a key
  is material added), the direction of the brush on a machined panel, the lit top
  edge and shaded foot, the look of a perforated speaker plate and a turned thumb.
- **What we rejected:** skeuomorphic colour, photoreal texture, and hardware
  everywhere. The constraint is intent — metal only for a control or a plate that
  holds controls; type, portrait, essay and paper stay paper.
- **Why it was safe:** the vocabulary is generalised from the photographs into
  CSS built from existing neutrals; the photographs themselves are not copied into
  the site.

*(The eight files are not committed here because they are third-party hardware
photographs Rishi found; the vocabulary is the deliverable.)*

## A rejected display alphabet

A display alphabet in the GTA poster register was considered for the wordmark and
rejected *(judgement)*: the wordmark has to be his signature, and letters that
read as a game title are not. Nothing was taken. The mark is his hand-drawn
monogram instead (`brand/mark/`).

## The four-object desk scene

Hero treatment **B — the bench** (PROT-4): one frame with steppers, Linux hardware
(a ThinkPad), cube timing and sketching — four objects that show the range of what
he does instead of asserting it.

- **What we took:** the hero *is* the most characteristic thing in his world, and
  the way into the site is that drawing rather than a nav bar above it. Pure SVG +
  CSS, no rAF, no canvas, ports to a server component and to a static SVG for
  reduced motion.
- **What we rejected:** treatment **A** (one loud object; depends on a scripted
  solve and CSS 3D behaving across browsers) and the temptation to add more
  objects or cut the callouts to make it "clean" — at that point it becomes a
  decorative drawing of a desk. Treatment **C** was kept as the runner-up for
  `/about` or `/gallery/writing`.

## ReactBits (MIT)

A deep survey of 171 free components in four interaction categories (PROT-13).
Components are MIT; where one shipped, its source is cited. Adopting a component
means measuring it first — SSR render, bundle size, reduced-motion behaviour, ARIA
role (see `decisions.md` §0002) — so most were rejected on measurement.

| Component | Status | Note |
| --- | --- | --- |
| **FoldSend** | Shipped | The contact button: a paper plane folds along three path morphs and takes off with a trail (PROT-70). MIT. |
| **HalftoneReveal** | Shipped | The halftone document treatment (`decisions.md` §0004). MIT. |
| **DitherPortrait** | Shipped (adapted) | The dithered hero field, one `ogl` shader reading tokens. MIT source, adapted. |
| **GradualBlur** | Shipped | Viewport-edge blur in the shell. MIT. |
| **Noise** | Replaced | Its default was a permanent rAF loop; replaced with a static grain overlay (PROT-39, §0002). |
| **WarmTooltip** | Replaced | Read `window` at render and crashed SSR; replaced with an always-in-document span pair. |
| **ScrollStack** | Shipped | Tokenised onto the closed set. |
| **MetallicPaint** | Rejected | Liquid chrome over a logo: heavy (≈35 KB) and it destroys the mark's legibility; its own description admits it is adapted from Paper's Liquid Metal shader — someone else's look. |
| **CountUp, SplitText** | Rejected | A false pre-hydration number and a hidden heading respectively (§0002). |
| **The decorative majority** — ElectricBorder, StarBorder, NeonLogo, MetaBalls, Strands, Lanyard, GlassSurface (70 KB), FluidGlass, HoloCard, TiltedCard, Magnet, SpotlightCard, GlareHover, SpecularButton, and the rest | Rejected | Each imports an identity rather than producing one — the glowing-gradient border, the bento grid, the tilting card with glare, the holographic foil — and many are the heaviest sources in the library. |

## Design skills

Eighty design skills are installed on the build machine, from three sources. They
were read and applied per task, and **where a skill conflicts with the design lock
or the chrome ban, the design lock and the chrome ban win.**

| Source | Skills | What they gave |
| --- | --- | --- |
| **mengto** | dither, editorial layout, glass, ink, motion systems, AI-slop audits | The print-process visual language; the AI-slop audit that produced `anti-patterns.md`. |
| **Emil Kowalski** | animation craft, `review-animations`, `improve-animations`, `animation-performance`, `fix-layout-shift`, `animation-vocabulary`, `apple-design` | The motion tokens and the "purpose before animation" rules; the polish pass (PROT-36). |
| **Jakub Krehel** | `better-typography`, `better-motion`, `better-layout`, `better-colors`, `better-accessibility`, `interface-review`, `viewport-audit` | The gutter, leading, target-size and viewport audits (PROT-36). |

## The council decision records (v1.1.0)

The six v1.1.0 amendments were decided in the design council's records before
this release folded them in. They are sources of rules, not sites, and they live
in the council's working files, not this repository:

| Record | What it decided | What the library took |
| --- | --- | --- |
| `pick.md` §A1 (00:55, ratified by THE DICTATOR 00:53) | the reduced-motion settle: an opacity-only fade of at most 200ms, no movement, CSS only, the 0-rAF gate untouched | the settle as ratified law in `motion.md` |
| `pick.md` §A3 (00:55) | the ring's contract widens to "a value the record can defend": a measurement, a count, or an official graded result; the site carries one letter grade (Additional Mathematics, "A") and it earns the ring | the ring rule in `brand.md`, evidence first |
| `pick.md` §A2 (00:55) | paper mass `#5B4CA8` measured against the locked `#4A3D8F`: viable, weaker everywhere, no job the locked value cannot do | decision §0008, measured-alternate-not-adopted |
| `plate-ink-ruling.md` (03:45) | the seven `--plate-ink-*` slots ratified as a legitimate token-set extension, with the plate-pairing gate section | the slots and the gate in `tokens.md` and `colour.md` |
| `v1.1.0-amendments.md` | the consolidated amendment list for this release | the release itself |

Route reality (writing at `/gallery/writing`, the seven-route map) and the
shelf's ground truth (the vault holds ten real entries) were verified directly
against the site at main `3d23f90` — the five MARGINALIA seam PRs (#17, #26,
#27, #28, #29, merged 06:16:39Z) are the provenance for the as-built state.

## What is deliberately absent

- No stock photography: the site only shows what it can evidence
  (`decisions.md` §0003).
- No generated imagery used as if it were a photograph of a real thing.
- No fonts copied from another brand; Bricolage Grotesque and JetBrains Mono are
  open-licensed and self-hosted.
