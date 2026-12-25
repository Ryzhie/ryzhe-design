---
name: ryzhe-design
description: RYZHE brand and design system for Rishi Patel — identity, voice, tokens, colour, type, material, motion, components, anti-patterns and decisions.
---

# RYZHE design

The brand identity and design system behind **RYZHE**, Rishi Patel's personal
intellectual and creative home (`ryzhe.vercel.app`). Use it as the reference for
anything built under this identity — a new page, a component, a document, a deck,
a prototype — so a future artefact is recognisably the same person's work.

## When to use this

- Building or editing any route, component or page for the RYZHE site.
- Producing any artefact that should carry the RYZHE identity: a prototype, a
  deck, a report cover, a social card, a document.
- Reviewing work for whether it reads as RYZHE or as a generic template.
- Writing copy in Rishi's voice.
- Deciding whether a new colour, size, radius, material or motion is allowed.

Read the reference file that fits before improvising. When this skill and another
design skill disagree, **this skill wins**.

## The twelve rules that must never break

1. **The token set is closed and enforced.** Five type sizes (12/14/16/20/26) and
   two display clamps, six spacing steps (4/8/16/32/64/128), one radius, four
   measures, two faces, twelve colour slots per theme, the annotation ink beside
   them, seven page hues and seven plate inks. No arbitrary values, no new
   colours, no new sizes. Use the custom properties; run the token check as the
   first build step.
2. **Evidence first.** Every claim sits at the level it reached. Never invent a
   project, date, measurement, certificate detail or caption richer than the
   source. If the evidence does not exist, say so on the page.
3. **No chrome that encodes nothing.** No eyebrow labels, no middle-dot meta
   strings, no "Fig. 01", no 01/02/03 on non-sequences, no arrow glyphs on links,
   no mono for decorative labels. Delete the mark; if nothing is lost, it was
   decoration.
4. **State what a thing is, positively, once.** No antithesis ("not X, it's Y"),
   no manifesto, no slogan. The test: could a stranger have written this sentence
   about anyone? If yes, cut it.
5. **One accent, one data colour, nine neutrals, the annotation ink, seven page
   hues and seven plate inks.** The global accent `#8A7CD8` is the identity
   (dark) / `#4A3D8F` (paper). Page hues are local, desaturated ink, used at
   full strength or not at all. A plate's title ink is the hue travelled toward
   the text ink (`--page-ink-plate`), selected in the same `[data-page]` rule —
   never the raw hue.
6. **Leading belongs to the size.** Never split a size from its line height;
   never declare a `font-size` outside the token file.
7. **One 10px squircle radius; recess is not elevation.** A hairline box is not a
   pill, and a recess is not elevation. Nothing floats, nothing gains a shadow
   because it is "above" something.
8. **Metal is only for controls, or a plate that holds controls.** Type,
   wordmark, portrait, essay and record paper stay paper. The metal adds light and
   shade, never colour.
9. **Reveals fail open; reduced motion removes travel but keeps information;
   idle means zero rAF frames and zero running CSS animations.** The authorised
   exception is a canvas whose animation *is* the content, while in view, stopping
   when it is not. One further exception, ratified: an opacity-only settle of at
   most 200ms under reduced motion — no movement, CSS only, the 0-rAF gate
   untouched.
10. **Every text pair clears 4.5:1 in both themes (3:1 for non-text), measured.**
    Page hues are measured against every surface, not chosen by eye, and every
    plate ink is measured against its own plate with the raw hue printed beside
    it. Surfaces and inks are opaque; no alpha modifiers.
11. **Mobile is not a smaller desktop.** No horizontal pan, no accidental zoom, no
    tap target under 24px. Controls declare their own cursor (Tailwind v4 dropped
    `button { cursor: pointer }`).
12. **Never add a dependency to get one effect, and measure a component before
    adopting it** — SSR render, bundle size, reduced-motion behaviour, ARIA role.

## The identity, in one line

Two layers, one person: **RYZHE** (the personal, creative layer) with **Rishi
Patel** (the professional record) inside it. Express it structurally — the mark,
the `/rise/` key and the footer line carry the alias, the hero reads RISHI, and
the spine is one index of five routes (About, Explorations, Gallery, Journey,
Projects) with the complete map in the footer — never explain it in copy.

## Files

- `references/brand.md` — the two layers, positioning, tagline, evidence-first.
- `references/voice.md` — how he writes, the antithesis ban, the stranger test.
- `references/tokens.md` — the token values, copied from `globals.css`, verbatim.
- `references/type.md` — the type scale and the two faces.
- `references/colour.md` — the twelve slots, the annotation ink, seven page hues
  and seven plate inks, every measured ratio.
- `references/material.md` — the `.hw-*` hardware vocabulary, recess vs elevation.
- `references/motion.md` — scroll model, easing, entrances, reduced motion, idle.
- `references/components.md` — the inventory: what exists and where.
- `references/anti-patterns.md` — the chrome ban, AI-slop tells, engineering tells.
- `references/decisions.md` — the ADRs, one paragraph each.
- `references/lessons.md` — measured findings worth never repeating.
- `references/references.md` — every source we looked at: took, rejected, why,
  and every committed reference picture with its row.
- `references/design-record.md` — the design record: Rishi's own design
  statements and corrections, and the rulings that followed (direction-v3 and
  A1–A14) with their why.
- `brand/references/moodboard.html` (and `moodboard.png`) — the picture-version
  board: all 72 reference pictures on one sheet, each with a short label.
- `brand/references/hardware/`, `brand/references/moodboard/`,
  `brand/references/language/`, `brand/references/pale-yellow-guitar.png` — the
  committed reference pictures (his own uploads only; others linked, never copied).
- `brand/mark/` — the signature mark, favicon rasters, the source artwork, usage.
- `brand/palette/` — swatch sheets generated from the tokens, never eyeballed.

## Versioning

Updates are **new releases, never replacements**: an old version is always
reachable by its tag. See `docs/versioning.md` and `CHANGELOG.md`.
