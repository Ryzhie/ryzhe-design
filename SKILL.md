---
name: ryzhe-design
description: RYZHE and Aswattha design taste, research and knowledge base — the laws, the design system (colour, type, shape, spacing, motion, material, components, voice), the slop taxonomy, the source registry, the research record, counter-examples, checklists and in-depth analyses of every source behind them.
---

# ryzhe-design — design taste and research knowledge base (v2.0.1)

This repository is the **single place to look before designing, reviewing or building anything for Rishi Patel**: the RYZHE personal site (`ryzhe.me`) and the Aswattha thinking app. It holds not just the rules but *why* they exist — every source, every study, every teardown, every measured finding, and the counter-examples that show what not to do and exactly what to do instead.

When this skill and another design skill disagree, **this skill wins** (unless a direct instruction from Rishi says otherwise). When a rule here conflicts with the live code, the live code is the bug — re-extract, don't retype.

## The two layers

| Layer | What it is | Where its rules live |
| --- | --- | --- |
| **RYZHE brand** (`ryzhe.me`) | Rishi's personal intellectual and creative home; two-layer identity (RYZHE / Rishi Patel), paper and ink, halftone/dither, metal controls, a closed token set, the MARGINALIA annotation ink, seven page hues and seven plate inks | `references/brand.md`, `references/tokens.md`, `references/decisions.md`, `references/colour.md` (brand section), `references/type.md` (brand section), `references/material.md` (brand section), `references/motion.md` (brand section), `references/components.md` (brand section), `brand/` |
| **Aswattha product design** | A local-first thinking app: night-first (Onyx default, Ink option), warm-paper day, hue accents, Basteleur + Figtree + Source Serif 4 + JetBrains Mono, one type/spacing/shape scale, glass on the functional layer, block forms, the Canopy graph, zero-docs / zero-logistics | `references/taste.md`, `references/colour.md` (Aswattha section), `references/type.md`, `references/spacing-radius.md`, `references/shapes.md`, `references/motion.md`, `references/material.md`, `references/components.md`, `references/slop.md`, `references/anti-patterns.md`, `references/voice.md`, `references/counter-examples.md`, `references/checklists/` |

## The laws

**Aswattha's seven design laws** (Rishi's words; full text and how to test them in `references/taste.md`):

1. **Natural use, zero logistics.** The app does the management — types, states, relations, tags, formatting. The person thinks and works. Never make someone classify, pick from a form, or read docs to use a feature: infer, show the inference quietly, give a one-tap override.
2. **Zero-documentation comprehension.** A layman understands a screen by looking at it. No explanatory paragraphs doing the design's work, no cryptic letter chips, no jargon labels. Complex is fine; unexplained is not. Everything is connected and visibly so.
3. **The graph is the backbone.** Not folders. Everything is findable through the graph; every screen routes back to it; the Canopy grows with the vault; a note shows its local graph at its side.
4. **Small things make a huge difference.** Optical alignment, 1px, hierarchy, the lockup, colour, the feel of text — checked with measurements and zoomed crops.
5. **It's an app, not a web page.** No webview zoom of the chrome, no selecting UI chrome, no browser artefacts. Only app-level content zoom scales content surfaces.
6. **Feel solid.** Fast and quiet: no re-render storms, no hidden animation loops, no font FOIT, no glitchy state. Measure before and after.
7. **Block forms and flow.** Block kinds have their own visual forms (a Question reads as a question, a Contrast opposes visibly, Evidence quotes); blocks show what they connect to; sources show in their real format (PDF, EPUB, image, audio) with dynamic annotations, never a raw `.md` dump.

**The design laws distilled from the research** (the videos + the studies; full detail in `references/taste.md` and `references/research-record.md`):

- **Useful over pretty.** Build the core before polishing; a pretty useless app fails. (Khalid et al. 2015: functional complaints 26.7% + feature requests 15.1% + crashes 10.5% of low-star reviews; interface complaints 3.4%.)
- **One thing unique.** One signature element per surface, used consistently; everything else familiar and quiet. (Von Restorff isolation effect — one standout in a uniform field.)
- **Highlight one thing at a time.** One primary action and one loud element per screen; if you highlight more than two things, you haven't decided what matters. (Treisman & Gelade feature search; attention research.)
- **Trust numbers over opinions.** Measure contrast, sizes, timings, hit areas, focus stops; test with real people; receipts over adjectives.
- **Watch real people use it.** Five to ten people per round, silent, non-leading; any hesitation over two seconds is a finding, not a user error.
- **Make a lot of bad designs.** Three to five cheap directions in parallel before committing; iterate in the prototype, not in the app.
- **One system, not five stitched.** One type scale, one spacing scale, one shape scale, one focus rule, one button family. A "Frankenstein" of good parts is worse than a consistent whole.
- **Point of view · consistency · execution.** Score every screen 1–5 on each (does it stand for something? does it hold together? is there real craft?).
- **Delight is not decoration.** Feedback is information first; motion explains change; the quiet baseline is what lets one moment land.
- **No points, badges, leaderboards, streaks, loot or infinite scroll.** The PBL fallacy and the pressure layer are refused; the pull side (internal trigger, one-step action, defaults, completion, accumulation, competence) is used.
- **The neglected states are the premium surface.** Loading, empty, zero results, slow, offline, error, long content, undo — designed as carefully as the success screens, with the same components.
- **If a technique would make the person feel used if it were explained, it does not ship.** The dark-pattern line is a ship-blocker.

## When to use this

- Building or editing any route, component, screen or document for the RYZHE site or for Aswattha.
- Designing a new feature or surface: read the laws, the relevant references, then the counter-examples before proposing a look.
- Reviewing work: run the checklists (`references/checklists/`) and the slop taxonomy (`references/slop.md`).
- Choosing colour, type, spacing, shape, motion, material, components or copy.
- Checking a claim: `references/sources.md` is the registry (what each source says, what we take, what we reject, evidence grade); `references/research-record.md` is how the design changed over time; `docs/analyses/` has one in-depth file per source; `docs/research/studies-deep-dive.md` traces the claims to primary studies and corrections.
- Writing or auditing copy in Rishi's voice: `references/voice.md`.

## Reading order

1. **This file** — the laws and the map.
2. `references/taste.md` — the direction, the principles, the review method.
3. The system file for what you are touching: `colour.md`, `type.md`, `spacing-radius.md`, `shapes.md`, `motion.md`, `material.md`, `components.md`, `voice.md`.
4. `references/counter-examples.md` — concrete "don't do X → do Y" pairs with before/after images.
5. `references/slop.md` and `references/anti-patterns.md` — what not to do.
6. The checklist for the job: `references/checklists/coherence.md`, `polish.md`, `slop-test.md`, `habit-delight.md`.
7. When you need the why: `references/sources.md`, `references/research-record.md`, `docs/analyses/`, `docs/research/studies-deep-dive.md`.

## Reference map

| File | What it holds |
| --- | --- |
| `references/taste.md` | The laws (RYZHE + Aswattha), the direction in one page, the platform principles, the 12 platform-agnostic laws, the review lenses, the scorecard |
| `references/colour.md` | RYZHE twelve slots + annotation ink + seven page hues + seven plate inks (measured); Aswattha Onyx/Ink night, warm-paper day, hue accents, role hues, contrast numbers, colour rules |
| `references/type.md` | Basteleur wordmark/poster/blockquotes + Figtree interface & display headings + Source Serif 4 reading/writing + JetBrains Mono instruments; the one 8-token scale; optical rules; the RYZHE brand faces; banned fonts |
| `references/spacing-radius.md` | The 4px spacing scale, control heights, shell dimensions, the squircle radius scale, elevation, focus ring, hit areas |
| `references/shapes.md` | Squircle / superellipse: the rule, the CSS, the fallback, the SVG path for the app icon, the radius assignment table |
| `references/motion.md` | Timings, easings, one beat per surface, rubber-band physics, micro-feedback, tooltip timing, reduced motion, the juice budget; RYZHE scroll model |
| `references/material.md` | The two-layer rule (glass on functional chrome, opaque content), glass recipe levels (off/subtle/regular/strong), where glow belongs, grain/dot-grid/vignette; RYZHE metal |
| `references/components.md` | Shared primitives, chip/pill scale, button hierarchy, focus ring, tooltip, menus, states; block forms; RYZHE component inventory |
| `references/voice.md` | Rishi's voice rule, stranger test, banned register; plain-language rules for product UI; error-copy formula; engagement copy rules |
| `references/slop.md` | The AI-slop taxonomy: mechanisms, four failure modes, tells by family, the 19 machine tells, the 12 human tells, the worst design principles ranked |
| `references/anti-patterns.md` | The chrome ban, copy tells, visual tells, engineering tells, product/engagement dark patterns |
| `references/sources.md` | The registry: every video, repo, skill, product teardown and study — title, URL/DOI, type, one line on what it says, what we take, what we reject, evidence grade |
| `references/research-record.md` | Chronological record: each study/research pass, what it changed in the design, and the corrections that followed |
| `references/counter-examples.md` | Concrete "don't do X → do Y" pairs with images (before/after, block forms, squircle, type) |
| `references/checklists/slop-test.md` | The binary release gate: 7 floors, 19 machine tells, 12 human tells, HIG checklist, release record |
| `references/checklists/polish.md` | The twelve polish laws, foundations, controls, interaction, writing, desktop conventions, exemplars, premium-app psychology, service recovery, review procedure |
| `references/checklists/habit-delight.md` | Craft floor, habit/delight rules, dark-pattern ship-blockers, seven-question ethics test, six-step framework (ethical), no-PBL, five claims not to build on, point-of-view scorecard |
| `references/checklists/coherence.md` | The two governing rules (zero-docs, zero-logistics), the six five-second tests, inference contract, solid-product checklist |
| `references/brand.md` | RYZHE identity: two layers, positioning, tagline, evidence-first, voice rule, assets |
| `references/tokens.md` | RYZHE closed token set copied verbatim from `globals.css`, budgets, measured contrast matrix |
| `references/decisions.md` | ADRs 0001–0008 (RYZHE) and the Aswattha decisions 0009–0017 |
| `references/lessons.md` | Measured findings worth never repeating (RYZHE + Aswattha) |
| `references/references.md` | Pointer to `sources.md`; the v1.0.0 RYZHE catalogue is kept in git history |
| `docs/analyses/` | One in-depth analysis per source (index in `docs/analyses/README.md`) |
| `docs/research/studies-deep-dive.md` | Claim-by-claim trace of the nine videos to primary studies: evidence grades, corrections, the 10 findings, the 5 claims we will not build on, 35 counter-examples |
| `docs/images/` | Before/after renders, block forms, rev-3 screens, type specimens, squircle crops, the slop-test scorecard, Eden reference shots |
| `references/design-record.md` | RYZHE design record: Rishi's own design statements and corrections, the rulings (direction-v3, A1–A14) and where each record lives |
| `brand/` | The RYZHE mark, palette sheets, the picture mood board (`brand/references/moodboard.html`) and the committed reference pictures (hardware, moodboard, language) |
| `tools/generate-palette.mjs` | Regenerates the RYZHE palette sheets from tokens |
| `tools/link-check.mjs` | Verifies every relative link and image path in the repo resolves |

## The one-screen summary of the look

**Aswattha.** Night-first: Onyx (true black) default, Ink (soft charcoal) option; hue accents indigo/sky/violet/amber plus emerald/rose; warm paper day (`#f5f1e8` / `#f8f5ee` / `#fffdf8`), never cold blue-white. **Basteleur** for the wordmark, poster moments and blockquotes; **Figtree** (the heavy grotesque picked from the "addictive." title card) for the interface chrome and display headings (40 px 900, −.035em); **Source Serif 4** for everything read or written (note body 16/1.6, reader 20 px, document headings 700 zero tracking); **JetBrains Mono** for code, kbd and instruments only. One type scale (40 / 28 / 20 / 16 / 14 / 12 / 11.5 / 12 mono), one spacing scale (4 / 8 / 12 / 16 / 24 / 32 / 48), one squircle radius scale (5 / 8 / 12 / 18 / 26 + pill), one focus rule (2px outline, 2px offset, never changes shape), one easing (`cubic-bezier(.22,1,.36,1)`), glass only on the functional layer, one loud thing per screen, the Canopy as the one place additive glow belongs.

**RYZHE.** Paper and ink; twelve semantic slots per theme plus the MARGINALIA annotation ink; seven measured page hues and seven plate inks; Bricolage Grotesque and JetBrains Mono; a 10px squircle radius; metal only for controls; dither and halftone as the image language; reveals fail open; no chrome that encodes nothing. Identity: the mark, the `/rise/` key and the footer line carry the alias; the hero reads RISHI; the spine is one index of five routes (About, Explorations, Gallery, Journey, Projects). The design record is `references/design-record.md`; the picture mood board is `brand/references/moodboard.html`.

## Versioning

Updates are **new releases, never replacements**: an old version is always reachable by its tag. See `docs/versioning.md` and `CHANGELOG.md`. Current: **v2.0.1**.
