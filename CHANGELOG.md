# Changelog

All notable changes to the RYZHE design system and the Aswattha design taste knowledge base are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/). An old version is always reachable by its tag; see `docs/versioning.md`.

## [2.0.1] — 2027-01-01

Patch: the type system is corrected to the one that landed in the app — the reading and writing face is **Source Serif 4**, not Figtree.

### Changed

- `references/type.md` — rewritten for the four faces: **Basteleur** (wordmark, poster moments, blockquotes), **Figtree** (interface chrome and display headings: 40 px 900, −.035em; headings 700; labels 500–600), **Source Serif 4** (variable 200–900 roman + italic, opsz 8–60: note body 16/1.6, note-stream and document headings 700 zero tracking, reader 20 px, history, publish preview, book descriptions / highlights / annotations, lexicon glosses, board cards, composers), **JetBrains Mono** (code, kbd, status, numerals). One 8-token scale unchanged: display 40 / title 28 / heading 20 / body 16 / small 14 / meta 12 / label 11.5 / mono 12; tracking derived from the size token; minimum 11.5 px. RYZHE Part 2 unchanged.
- `references/decisions.md` §0012 — renamed "The interface is Figtree + Source Serif 4; Inter is banned" and rewritten to record the final roles; the stale "a reading-serif experiment is not the interface face" sentence is removed.
- `SKILL.md`, `README.md`, `references/research-record.md`, `references/slop.md`, `references/counter-examples.md`, `references/components.md`, `references/taste.md`, `references/lessons.md` — face lists, the type-pass row, the Heading component row (Source Serif 4 700, zero tracking), and the RYZHE line (seven page hues and seven plate inks) updated to match.
- `references/checklists/polish.md`, `habit-delight.md`, `coherence.md` — face lists and the type checks updated (four faces; display 40 / heading 20 / body 16 Source Serif 4 / meta 12 / label 11.5).
- `docs/analyses/apple-hig-skills.md`, `docs/research/studies-deep-dive.md` — the font bundles in the HIG translations now list Source Serif 4.
- `CHANGELOG.md` — the 2.0.0 colour note now reads seven page hues and seven plate inks, matching `references/colour.md`.

## [2.0.0] — 2026-12-31

The knowledge-base release: the RYZHE brand layer is kept, and the Aswattha product-design layer is added with every source, study, teardown and correction behind it. Rishi's brief: *"the current ryzhe-design repo that I have isn't good enough… the colour and taste and everything is suboptimal there, so using these videos and sources and the design that we are using, update that design taste repo such that it has all the sources and in-depth analysis for all that you are using."*

### Added — the design system

- `references/taste.md` — Aswattha's seven design laws, the laws distilled from the research, the twelve platform-agnostic laws, the review lenses, the scorecard, the weekly craft loop.
- `references/colour.md` (rewritten) — RYZHE twelve slots + seven page hues and seven plate inks (kept, measured); **Aswattha Onyx** true black (`#050505`/`#0b0b0b`/`#121212`), **Ink** soft charcoal (`#0f0f0e`/`#151514`/`#1c1c1a`), **warm-paper day** (`#f5f1e8`/`#f8f5ee`/`#fffdf8`), warm-neutral inks, six hue accents, role hues, the 12-hue data wheel, measured contrast for every token.
- `references/type.md` (rewritten) — Basteleur display + **Figtree** heavy grotesque + JetBrains Mono; the one 8-token scale (40/28/20/16/14/12/11.5/12); tracking by role; optical rules; Inter banned; RYZHE faces kept.
- `references/spacing-radius.md` — the 4 px grid, control heights, shell dimensions, the squircle radius scale (5/8/12/18/26 + pill), the four shadow steps, the one focus rule, hit areas.
- `references/shapes.md` — squircles: the rule, `border-radius` + `corner-shape: squircle` with fallback, the n = 5 superellipse SVG path for the app icon, the radius assignment table, 4× crop proofs, honest evidence.
- `references/motion.md` (rewritten) — one easing (`cubic-bezier(.22,1,.36,1)`), four durations (120/180/240/400), origin from trigger, rubber-band overscroll, tooltip timing, safe triangle, the juice budget, reduced motion; RYZHE scroll model kept.
- `references/material.md` (rewritten) — glass on the functional layer, opaque content, the glass recipe and four strengths, grain/dot grid, glow only in the Canopy, reduced transparency; RYZHE metal kept.
- `references/components.md` (rewritten) — button hierarchy, chip/pill scale, inputs, menus/popovers/palette, cards/modals/toasts, the eight neglected states, the eleven block forms, the Canopy; RYZHE inventory kept.
- `references/voice.md` (rewritten) — the product voice, five tests, copy patterns, the error-copy formula, engagement copy rules; RYZHE voice kept.
- `references/slop.md` — the AI-slop taxonomy: mechanisms, four failure modes, the measured baseline, tells by family, the 19 machine tells, the 12 human tells, the worst design principles ranked.
- `references/anti-patterns.md` (extended) — the Aswattha dark-pattern ship-blockers, the slop tells, the engineering tells.
- `references/counter-examples.md` — 50+ "don't → do" pairs with images and evidence.

### Added — the research record

- `references/sources.md` — the registry: the nine videos, the two HIG skills, the product teardowns (Eden, ZettelFlow, Obsidian, AFFiNE, Anytype, BookOrbit, Calibre, Linear, Readwise/Day One/Anki, Strava, Duolingo), the behavioural-design lineage, the primary studies — with URL/DOI, type, one line, what we take, what we reject, evidence grade, and the unverified/folklore list.
- `references/research-record.md` — the chronological record of every pass, the ten corrections, and what each correction changed.
- `docs/analyses/` — one in-depth file per source: nine video analyses, the Apple HIG skills audit, Eden, ZettelFlow, the note apps, BookOrbit + Calibre, the behavioural-design lineage, the premium-app ideas, the second-visit ideas, plus an index.
- `docs/research/studies-deep-dive.md` — the full claim-by-claim trace of the nine videos to primary studies: executive verdict, Parts 1–12, the HIG audit, the manipulation-vs-pull line, the replication ledger, the 10 findings, the 5 claims we will not build on, 35 counter-examples, and the bibliography with DOIs.
- `references/checklists/slop-test.md`, `polish.md`, `habit-delight.md`, `coherence.md` — the four checklists as the gate.
- `docs/images/` — 46 WebP images (≤1600 px, ~3.3 MB): the before screens, the rev-3 prototype, the block forms, the rev-3 screens, the type specimens, the squircle crops, the slop-test scorecard and screens, the Eden references.
- `tools/link-check.mjs` — verifies every relative link and image path in the repository.

### Changed

- `SKILL.md` — rewritten as the v2.0.0 router: the two layers, the laws, the reading order, the reference map, the one-screen summary, versioning.
- `README.md` — rewritten for the two-layer knowledge base.
- `references/colour.md`, `type.md`, `motion.md`, `material.md`, `components.md`, `voice.md`, `anti-patterns.md` — RYZHE content kept; Aswattha layer added.
- `references/references.md` — now a pointer to `sources.md` (the v1 registry is kept in git history).

### Corrections folded in (from the studies deep dive)

1. Apple Watch "49.5% behaviour change via completion drive" is a **standing reminder nudge** (Nazaret & Sapiro 2022), not completion drive.
2. Habitica "100% of participants" is false (Diefenbach & Müssig 2019: IPA of one user + 45-user field study).
3. Zeigarnik memory advantage does not replicate (Ghibellini & Meier 2025); the resumption tendency (Ovsiankina) remains — uses reworded around resumption/intrusion.
4. Loss aversion λ = **1.31 [1.10, 1.53]** (Walasek et al. 2024), not 2.25.
5. Service recovery paradox is **satisfaction-only** (de Matos et al. 2007).
6. "5 users find 85%" is an average with high variance (Faulkner 2003; Hwang & Salvendy 2010: 5–10 per round).
7. Duolingo +3.3% is a **relative Day-14 retention** lift in a company A/B test.
8. Unverified claims removed: York 2009 nav study, Peloton 15%, 23%/86% organ donation (Johnson & Goldstein 2003 online: 42% vs 82% vs 79%), Lindgaard 50 ms was visual appeal not trust, "faster horses" has no source.
9. EU Digital Fairness Act proposal COM(2026) 1100 (11 Nov 2026) names infinite scroll, autoplay, loot boxes, streaks, variable rewards, engagement-optimised recommenders and re-engagement push as "addictive design" — the strongest external support for the hard lines.
10. The HIG skills are **convention, not evidence**: keep the evidence-backed floor, drop Apple chrome and the folklore (golden ratio, three-tap rule, 7±2).

## [1.2.0] — 2026-12-25

The release that puts the design conversation into the repository: the picture
mood board and the design record. A minor bump: new reference material and a
new document; no existing rule is invalidated.

### Added

- `references/design-record.md` — what was decided and why: Rishi's own design
  statements and corrections in his words (22–24 Dec), the law (direction-v3,
  A1–A14) summarised ruling by ruling with its reason, and where each record
  lives (`council/design/*.md`, threads PROT-2, PROT-172, PROT-182).
- `brand/references/moodboard.html` and `brand/references/moodboard.png` — the
  picture-version mood board: 72 reference pictures on one sheet (8 hardware,
  42 moodboard, 22 language), each with a short label — what it is, what he
  said, what we took, what we rejected.
- `brand/references/hardware/` — the eight hardware photographs, given clean
  names (22 Dec).
- `brand/references/moodboard/` — the 42-picture moodboard batch (23 Dec).
- `brand/references/language/` — the CRT, ILIAD, dossier, LED, toy console,
  translucent keyboard, seven interface plates, gradient clouds, type studies,
  the hand-drawn layout sketch (22–24 Dec).

### Changed

- `references/references.md` — the reference catalogue now carries a row for
  every committed picture (file, what it is, what he said, what we took, what we
  rejected); the "eight hardware photographs are not committed" note is
  superseded by the committed files.
- `SKILL.md`, `README.md` — index the design record and the reference board.

## [1.1.0] — 2026-12-24

The release that folds the council's six v1.1.0 amendments into the library, so
the bible matches the site as built at main `3d23f90` of `Ryzhie/PORTFOLIO` —
all five MARGINALIA seam PRs merged 06:16:39Z. A minor bump: new rules and new
slots; no existing rule is invalidated.

### Added

- `references/tokens.md` and `references/colour.md` — **the seven
  `--plate-ink-*` slots** (PR Ryzhie/PORTFOLIO#19; ratified
  `plate-ink-ruling.md`, 03:45). One per route, per theme, declared beside the
  hues and selected in the same `[data-page]` rule, read only through
  `--page-ink-plate`. The defect they fix, measured live: the hue ink failed on
  its own 10%-tinted plate at 3.81–4.20:1, in both themes, while every
  token-level pairing was green. Values (dark/paper): home `#75A7FD`/`#1D4080`,
  about `#BC9974`/`#604A32`, projects `#6EA9B5`/`#2F545C`, explorations
  `#88A887`/`#40533F`, gallery `#C39492`/`#654745`, journey `#97A0AE`/`#474F59`,
  socials `#929FD0`/`#36436A`. On the plate the new inks measure 6.31–7.85:1 as
  ratified at PR #19's head; the gate at main `3d23f90` prints 6.38–7.74:1.
- `references/colour.md` — the plate-pairing gate: `check:contrast` now measures
  every plate ink against its own plate, fails a missing or unresolvable value,
  and prints the raw hue beside the ratio.
- `references/brand.md` — **the ring's contract** (council `pick.md` §A3): the
  ring marks a value the record can defend — a measurement, a count, or an
  official graded result. The site carries one letter grade today (Additional
  Mathematics, "A", from the same results slip as the numeric 9–1 grades) and it
  earns the ring like any measured number. The library did not yet describe the
  marks, so the rule is recorded in `brand.md` (evidence first), where the
  marks live; the ring's shape is untouched — one open loop, no fourth mark.
- `references/motion.md` — **the reduced-motion settle** (council `pick.md`
  §A1, ratified by THE DICTATOR, 00:53): an opacity-only settle of at most
  200ms is allowed under `prefers-reduced-motion: reduce` — no movement, CSS
  only, the 0-rAF gate untouched. Recorded as ratified law, not a proposal.
- `references/decisions.md` — **decision 0008** (council `pick.md` §A2): the
  paper-mass alternate `#5B4CA8`, measured against the locked `#4A3D8F` —
  viable, but weaker on every paper surface (worst pair 5.32 vs 6.87) — so the
  recommendation stands to keep the locked accent. Recorded as
  measured-alternate-not-adopted; no build change.
- `references/tokens.md` and `references/colour.md` — the MARGINALIA annotation
  ink `--annot` (`#A8A39B` dark / `#55524A` paper) recorded beside the twelve
  slots, with its row in the measured matrix (PR Ryzhie/PORTFOLIO#17).

### Changed

- **Route reality** (verified against main `3d23f90`). Writing lives at
  `/gallery/writing`, served from `vault/writing`; the current nav is one spine
  of five — About, Explorations, Gallery, Journey, Projects — with the complete
  map (including the card route `/socials`) in the footer. Every bible reference
  to the old route inventory (writing, library and hobbies as top-level routes;
  `/profile`) is corrected: `brand.md`, `components.md`, `tokens.md`,
  `colour.md`, `material.md`, `decisions.md`, `references.md`, `SKILL.md`,
  `README.md`.
- `references/tokens.md` and `references/colour.md` — the page-hue table
  re-extracted from the site as built: seven routes. The home is re-hued cobalt
  `#4C8DFF`/`#1E4FA8` (Rishi's ruling, 23 December 2026; the global accent does
  not move), the gallery holds the rose the writing page held, journey the
  slate the profile page held, socials the blue the card route held.
- `references/brand.md` and `SKILL.md` — the identity's structural expression
  updated to the as-built shell (the mark, the `/rise/` key and the footer line
  carry the alias; the hero reads RISHI). The two-layer distinction stands,
  clarified rather than removed (voice law, 01:35).
- `SKILL.md` — the closed set's counts (rules 1 and 5) now read seven page hues
  and seven plate inks; rules 9 and 10 carry the ratified settle and the
  plate-ink gate; `README.md` states the current version.

### Fixed

- **Stale ground truth.** "The shelf is empty on purpose." is gone: the vault
  holds real entries — 1984, Crime and Punishment and A Series of Unfortunate
  Events among ten books — shelved beside the writing in the gallery (PR
  Ryzhie/PORTFOLIO#28). `references/voice.md`'s register example now quotes the
  live honest slot, per book: "Review not on file."

[1.1.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v1.1.0

## [1.0.0] — 2026-12-22

The brand as shipped on 22 December 2026: the first complete capture of RYZHE as a usable design skill.

### Added

- `SKILL.md` — the skill: when to use it, and the twelve rules that must never break.
- `references/brand.md` — the two-layer identity (RYZHE / Rishi Patel), the positioning, the tagline, evidence-first.
- `references/voice.md` — the voice rule, the antithesis ban, the stranger test, banned register, punctuation, live examples.
- `references/tokens.md` — the token values copied verbatim from `src/app/globals.css`, the budgets, the checker's blind spots, the measured contrast matrix.
- `references/type.md` — the two faces, the five sizes and two clamps, display vs text.
- `references/colour.md` — the twelve slots, the nine page hues with dark/paper values, every measured ratio, the page-colour API.
- `references/material.md` — the seven `.hw-*` primitives, the metal tokens, recess vs elevation, the rules that keep it from becoming a synthesiser.
- `references/motion.md` — the scroll model, easing and duration tokens, entrances that fail open, reduced motion, idle, performance contract.
- `references/components.md` — the component inventory by area.
- `references/anti-patterns.md` — the chrome ban, copy tells, visual tells, engineering tells.
- `references/decisions.md` — ADRs 0001–0004 plus per-page colour, the squircle radius and the metal.
- `references/lessons.md` — measured findings worth never repeating.
- `references/references.md` — the catalogue of every source: what we took, rejected, and why.
- `brand/mark/` — the signature mark SVG, the supplied source artwork, favicon and app-icon rasters, usage rules.
- `brand/palette/` — dark, paper and page-hue swatch sheets generated from the tokens, plus the generator in `tools/`.
- `docs/versioning.md` — the release rule and how to make a future update.

[2.0.1]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v2.0.1
[2.0.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v2.0.0
[1.2.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v1.2.0
[1.1.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v1.1.0
[1.0.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v1.0.0
