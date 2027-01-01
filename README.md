# ryzhe-design

The design taste and research knowledge base for **RYZHE** (`ryzhe.me`) and **Aswattha** (the thinking app), as a skill and a reference library: the laws, the design system, the slop taxonomy, the source registry, the research record, the counter-examples, the checklists, and an in-depth analysis of every source behind them.

**Start with [SKILL.md](SKILL.md).** It states the laws, the reading order and maps every file.

The short version: **RYZHE** is paper and ink — two layers, one person, a closed token set, the annotation ink, seven measured page hues and seven plate inks, metal only for controls, no chrome that encodes nothing; the design record and the picture mood board live in `references/design-record.md` and `brand/references/`. **Aswattha** is night-first (Onyx true black, Ink soft charcoal) with warm-paper day, Basteleur + Figtree + JetBrains Mono, one scale each for type, space and radius, squircle corners, glass only on the functional layer, block forms and the Canopy — and it refuses the dark patterns the research names.

## Layout

```
SKILL.md                      the router: laws, reading order, file map
references/
  taste.md                    the laws, the direction, the platform principles, the scorecard
  colour.md                   RYZHE slots + hues; Aswattha Onyx/Ink/paper, accents, measured contrast
  type.md                     Basteleur + Figtree + Source Serif 4 + JetBrains Mono; the one scale; RYZHE faces
  spacing-radius.md           the 4px grid, control heights, radius scale, focus, hit areas
  shapes.md                   squircles: the rule, CSS + fallback, the SVG superellipse, assignment
  motion.md                   one easing, four durations, rubber-band, tooltips, the juice budget
  material.md                 glass on the functional layer; RYZHE metal
  components.md               primitives, chips, buttons, states, the eleven block forms; RYZHE inventory
  voice.md                    the product voice, error copy, engagement copy; RYZHE voice
  slop.md                     the AI-slop taxonomy, the 19 machine tells, the 12 human tells
  anti-patterns.md            the chrome ban, copy/visual/engineering tells, dark patterns
  sources.md                  the registry: every video, skill, teardown, study — take, reject, grade
  research-record.md          how the design changed, and the ten corrections
  counter-examples.md         50+ "don't → do" pairs with before/after images
  brand.md, tokens.md, decisions.md, lessons.md, references.md, design-record.md   the RYZHE layer
  checklists/
    slop-test.md              the binary release gate
    polish.md                 the polish checklist (HIG floor + desktop conventions)
    habit-delight.md          habit/delight, dark-pattern ship-blockers, the five claims not to build on
    coherence.md              zero-documentation comprehension, zero logistics, the solid-product floor
docs/
  analyses/                   one in-depth analysis per source (index in docs/analyses/README.md)
  research/studies-deep-dive.md   the claim-by-claim trace to primary studies + bibliography
  images/                     before/after renders, block forms, rev-3 screens, type specimens, squircle crops
  versioning.md               the release rule
brand/                        mark/, palette/, references/ (RYZHE: hardware, moodboard, language, moodboard.html)
tools/                        generate-palette.mjs, link-check.mjs
CHANGELOG.md
LICENSE
```

## What is in v2.0.0 (on top of v1.1.0 and v1.2.0)

- **The nine videos** Rishi sent — App Breakdown, Tim Gabe (×5), Enrico Tartarotti's Linear teardown — analysed claim by claim, traced to primary studies, with what we take, what we reject and counter-examples.
- **The two Apple HIG skills** audited principle by principle: keep the evidence-backed floor, drop the chrome and the folklore.
- **The teardowns**: Eden, ZettelFlow, Obsidian, AFFiNE, Anytype, BookOrbit + Calibre, plus the behavioural-design lineage and the premium-app / second-visit ideas.
- **The deep dive**: the executive verdict, the 10 findings, the 5 claims we will not build on, the replication ledger, 35 counter-examples and the full bibliography with DOIs.
- **The design system as shipped**: Onyx/Ink night and warm-paper day with measured contrast; Basteleur + Figtree + Source Serif 4 + JetBrains Mono with one 8-token scale; the squircle shapes reference; one easing and four durations; glass on the functional layer; the eleven block forms; the eight neglected states.
- **The checklists** as the gate: slop test, polish, habit/delight, coherence.
- **The ten corrections** from the deep dive folded into the sources, analyses and research record.

## Versioning

Updates are new versions, not replacements. Every old version stays reachable by its tag. See [docs/versioning.md](docs/versioning.md). Current: **v2.0.1**.

All rights reserved, Rishi Patel. Private.
