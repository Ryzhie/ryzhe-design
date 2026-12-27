# Colour

Two themes, the same twelve semantic slots, the MARGINALIA annotation ink beside
them, seven per-page hues and seven plate inks. Every value is defined once in
`src/app/globals.css`; `npm run check:contrast` measures every ink against every
surface in both themes and fails below 4.5:1.

## The twelve slots

| Slot | Dark | Paper | Job |
| --- | --- | --- | --- |
| canvas | `#07070A` | `#F6F5F1` | page ground |
| surface | `#12121A` | `#F4F3EE` | inset panels, cards |
| surface-elevated | `#1C1C24` | `#EDEBE4` | raised rows, receipts |
| hover | `#1E1E27` | `#E4E2D9` | pointer feedback on rows |
| rule | `#2A2A34` | `#D5D3C9` | hairline |
| rule-strong | `#3D3D4A` | `#B4B2A6` | plate edge, perforation |
| ink | `#F2F1ED` | `#12120F` | primary text |
| ink-secondary | `#C9C8C1` | `#46453F` | body copy |
| ink-muted | `#A5A4AE` | `#5F5E56` | captions, metadata |
| accent (`--color-signal`) | `#8A7CD8` | `#4A3D8F` | links, focus, active |
| accent-hover | `#9C8FE6` | `#3B3173` | pointer state on the accent |
| data (`--accent-data`) | `#4BA3C3` | `#26657A` | measurements, status marks |

Beside the twelve, one annotation ink (PR Ryzhie/PORTFOLIO#17):

| Slot | Dark | Paper | Job |
| --- | --- | --- | --- |
| annot (`--annot`) | `#A8A39B` | `#55524A` | the MARGINALIA graphite pen — a note, never a state, never an accent; clears 4.5:1 on every surface (dark min 6.60, paper min 6.01) |

Swatches generated from these values: `brand/palette/dark.svg` and
`brand/palette/paper.svg`.

## The seven page hues

Every route carries its own hue inside one system. The neutrals, the type scale,
the radius and the spacing do not change; only the page's accent does. The hue is
declared once as `--hue-<route>` and read everywhere as `--page-hue`.

| Route | Name | Dark | Paper |
| --- | --- | --- | --- |
| `/` | cobalt | `#4C8DFF` | `#1E4FA8` |
| `/about` | ochre | `#AB7E4E` | `#7C5E3E` |
| `/projects` | cyan | `#3D92A4` | `#376B77` |
| `/explorations` | violet | `#8A7CD8` | `#4A3D8F` |
| `/gallery` | rose | `#B37877` | `#825958` |
| `/journey` | slate | `#7C889B` | `#5A6474` |
| `/socials` | blue | `#7686C6` | `#43548A` |

The map is the site as built at main `3d23f90`, with the explorations re-hue of
27 December 2026: seven routes. Writing lives at `/gallery/writing` (the gallery
holds the rose the writing page held); the record routes are `/projects` and
`/journey` (journey holds the slate the profile page held); the card is
`/socials` (it holds the blue the card route held). The home was re-hued from
the identity violet to cobalt — the fold's blue family, Rishi's ruling, 23
December 2026 — and the global accent did not move: cobalt arrives as a measured
`--hue-home` update, never as the accent. The explorations page was re-hued from
moss to the identity violet on 27 December 2026 (Rishi's directive), using the
existing `--color-signal` token — no new colour entered the set.

Generated sheet, dark and paper side by side: `brand/palette/page-hues.svg`.

## The plate inks

A plate (`.page-plate`) tints its surface 10% toward the page's own hue, and a
hue tuned against the canvas loses about 0.6 of its ratio on that tint — on the
live site the route title in the raw hue measured **3.81–4.20:1 on its own
plate**, in both themes, while every token-level pairing was green. The defect
is what forced the one extension of the hue system (PR Ryzhie/PORTFOLIO#19,
ratified 03:45, 24 December 2026):

- **Seven `--plate-ink-*` slots**, one per route, per theme, declared beside the
  hues and selected in the same `[data-page]` rule as the hue.
- **Read only through `--page-ink-plate`** (`.page-plate .page-ink` falls back
  to `--page-hue`), so nothing hardcodes a plate colour and any future plate
  ink arrives through this same declared set, measured by the same gate.
- **Derived by one rule:** the hue travelled 76% toward the text ink, rounded
  to hex — the shallowest mix that keeps every hue above 4.5:1 on the plate
  with margin (the grain layer costs about 0.6 of the ratio beyond the token
  mix). Change a hue and its plate ink is re-derived by the same rule.
- **Literal, not `color-mix`**, because the painted-contrast harness reads the
  computed colour and a mix computes to `oklab()`: a token the gate cannot
  measure is not a verified token.

| Route | Dark | Paper |
| --- | --- | --- |
| `/` | `#75A7FD` | `#1D4080` |
| `/about` | `#BC9974` | `#604A32` |
| `/projects` | `#6EA9B5` | `#2F545C` |
| `/explorations` | `#A198DF` | `#3B336E` |
| `/gallery` | `#C39492` | `#654745` |
| `/journey` | `#97A0AE` | `#474F59` |
| `/socials` | `#929FD0` | `#36436A` |

## Rules

1. **One hue per page.** Declared as `--page-hue` on the route wrapper (via
   `data-page`). Components read `--page-hue`, never a hardcoded colour. The
   plate ink is selected in the same `[data-page]` rule and read only through
   `--page-ink-plate`.
2. **Full strength or not at all.** The hue must clear 4.5:1 against `--bg` and
   `--paper` for text, 3:1 for non-text. A hue at low alpha over near-black loses
   its chroma, so a page accent is never quiet.
3. **The hues are measured, not chosen by eye.** `check:contrast` walks all seven
   routes in both themes. Every hue passes; the lowest on canvas is `/projects`
   paper at 5.45:1, and the lowest on any surface is its hover at 4.58:1.
4. **The global accent stays the identity colour.** `#8A7CD8` is the mark, the
   focus ring and the primary action on every route. Page hues are local, and a
   re-hue (cobalt at home) never touches the accent; the explorations page now
   aliases the accent (`var(--color-signal)`) as its hue, so its page colour and
   the identity accent are one.
5. **Page colour arrives only through the API.** `.page-ink`, `.page-mark`,
   `.page-stroke`, `.page-accent`, `.page-rule`, `.page-edge`, `.page-underline`,
   `.page-chip`, `.page-section`. Nothing hardcodes a page colour; on a plate,
   `.page-ink` reads `--page-ink-plate`.
6. **Derived values travel toward the ink.** `--page-hue-hover` is
   `color-mix(in oklab, var(--page-hue) 76%, var(--text-ink))`, so it deepens on
   paper and brightens on near-black: both gain contrast.
   `--page-rule` is the hue mixed 42% into `--border-rule`.

## Measured page-hue contrast

`check:contrast` output at main `3d23f90`, with the explorations re-hue measured
27 December 2026. Text 4.5:1 on every surface, non-text 3:1 on the canvas:

| Route | Theme | Hue | canvas | surface | elevated | hover |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | dark | `#4C8DFF` | 6.29 | 5.82 | 5.29 | 5.17 |
| `/` | paper | `#1E4FA8` | 7.03 | 6.90 | 6.43 | 5.91 |
| `/about` | dark | `#AB7E4E` | 5.58 | 5.17 | 4.69 | 4.59 |
| `/about` | paper | `#7C5E3E` | 5.46 | 5.36 | 4.99 | 4.59 |
| `/explorations` | dark | `#8A7CD8` | 5.71 | 5.28 | 4.80 | 4.69 |
| `/explorations` | paper | `#4A3D8F` | 8.17 | 8.03 | 7.47 | 6.87 |
| `/gallery` | dark | `#B37877` | 5.62 | 5.21 | 4.73 | 4.62 |
| `/gallery` | paper | `#825958` | 5.47 | 5.37 | 5.00 | 4.60 |
| `/journey` | dark | `#7C889B` | 5.61 | 5.19 | 4.72 | 4.61 |
| `/journey` | paper | `#5A6474` | 5.48 | 5.39 | 5.02 | 4.61 |
| `/socials` | dark | `#7686C6` | 5.74 | 5.32 | 4.83 | 4.72 |
| `/socials` | paper | `#43548A` | 6.70 | 6.58 | 6.13 | 5.63 |
| `/projects` | dark | `#3D92A4` | 5.60 | 5.19 | 4.71 | 4.60 |
| `/projects` | paper | `#376B77` | 5.45 | 5.35 | 4.98 | 4.58 |

## Measured plate-pairing contrast

The gate's PLATE INK section: each plate ink against its own plate (the surface
mixed 10% toward the hue in oklab, computed at runtime), with the raw hue
printed beside it as the number the ink exists to fix. Every pairing clears
4.5:1 with margin — 6.38–8.49:1 across the fourteen pairings at this head
(6.31–7.85:1 as ratified at PR #19's head); the raw hue on the plate computes
4.66–6.79:1 at token level, which is why the ink exists.

| Route | Theme | Plate | Ink | ink on plate | raw hue on plate |
| --- | --- | --- | --- | --- | --- |
| `/` | dark | `#181D2D` | `#75A7FD` | 6.95 | 5.24 |
| `/` | paper | `#DDE3E8` | `#1D4080` | 7.74 | 5.92 |
| `/about` | dark | `#1F1C20` | `#BC9974` | 6.38 | 4.68 |
| `/about` | paper | `#E8E3DB` | `#604A32` | 6.52 | 4.66 |
| `/explorations` | dark | `#1C1B2A` | `#A198DF` | 6.51 | 4.80 |
| `/explorations` | paper | `#E1E0E5` | `#3B336E` | 8.49 | 6.79 |
| `/gallery` | dark | `#201B22` | `#C39492` | 6.42 | 4.73 |
| `/gallery` | paper | `#E8E3DE` | `#654745` | 6.48 | 4.68 |
| `/journey` | dark | `#1B1C25` | `#97A0AE` | 6.42 | 4.72 |
| `/journey` | paper | `#E3E4E1` | `#474F59` | 6.50 | 4.69 |
| `/socials` | dark | `#1B1C28` | `#929FD0` | 6.51 | 4.82 |
| `/socials` | paper | `#E1E2E4` | `#36436A` | 7.47 | 5.64 |
| `/projects` | dark | `#171D26` | `#6EA9B5` | 6.46 | 4.71 |
| `/projects` | paper | `#E0E5E2` | `#2F545C` | 6.48 | 4.66 |

The plate pairing was verifiably green while wrong — the exact blind spot
`tokens.md` warns about ("a checker sees only what it parses") — and this gate
section is its cure: a plate ink that is missing, unresolvable, or below 4.5:1
on its own plate fails the build.

## The paper accent is not the dark accent

The paper `--color-signal` is `#4A3D8F`, deliberately darker than the dark-theme
violet, to reach contrast on light surfaces. Do not "unify" the two themes by
using one accent hex in both; the two values are one slot with two measured
answers. A brighter paper mass was measured and not adopted — see
`decisions.md` §0008.

## Two honest limits

The contrast check verifies text against flat surfaces and, since the plate-ink
extension, each plate ink against its own plate. It says nothing about text over
the dithered field or halftone plates (designed to hold at the extremes), and it
does not check the 3:1 non-text requirement for focus rings and hairlines, which
are chosen by eye.
