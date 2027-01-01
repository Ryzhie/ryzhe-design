# Changelog

All notable changes to the RYZHE design system and the Aswattha design taste knowledge base are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/). An old version is always reachable by its tag; see `docs/versioning.md`.

## [2.0.0] — 2026-12-31

The knowledge-base release: the RYZHE brand layer is kept, and the Aswattha product-design layer is added with every source, study, teardown and correction behind it. Rishi's brief: *"the current ryzhe-design repo that I have isn't good enough… the colour and taste and everything is suboptimal there, so using these videos and sources and the design that we are using, update that design taste repo such that it has all the sources and in-depth analysis for all that you are using."*

### Added — the design system

- `references/taste.md` — Aswattha's seven design laws, the laws distilled from the research, the twelve platform-agnostic laws, the review lenses, the scorecard, the weekly craft loop.
- `references/colour.md` (rewritten) — RYZHE twelve slots + nine page hues (kept, measured); **Aswattha Onyx** true black (`#050505`/`#0b0b0b`/`#121212`), **Ink** soft charcoal (`#0f0f0e`/`#151514`/`#1c1c1a`), **warm-paper day** (`#f5f1e8`/`#f8f5ee`/`#fffdf8`), warm-neutral inks, six hue accents, role hues, the 12-hue data wheel, measured contrast for every token.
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

[2.0.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v2.0.0
[1.0.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v1.0.0
