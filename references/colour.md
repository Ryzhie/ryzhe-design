# Colour

Two themes, the same twelve semantic slots, plus nine per-page hues. Every value
is defined once in `src/app/globals.css`; `npm run check:contrast` measures every
ink against every surface in both themes and fails below 4.5:1.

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

Swatches generated from these values: `brand/palette/dark.svg` and
`brand/palette/paper.svg`.

## The nine page hues

Every route carries its own hue inside one system. The neutrals, the type scale,
the radius and the spacing do not change; only the page's accent does. The hue is
declared once as `--hue-<route>` and read everywhere as `--page-hue`.

| Route | Name | Dark | Paper |
| --- | --- | --- | --- |
| `/` | violet | `#8A7CD8` | `#4A3D8F` |
| `/about` | ochre | `#AB7E4E` | `#7C5E3E` |
| `/projects` | cyan | `#3D92A4` | `#376B77` |
| `/explorations` | moss | `#689169` | `#506A50` |
| `/writing` | rose | `#B37877` | `#825958` |
| `/library` | brass | `#C9A45E` | `#6B5217` |
| `/hobbies` | magenta | `#A97999` | `#795A6F` |
| `/profile` | slate | `#7C889B` | `#5A6474` |
| `/links` | blue | `#7686C6` | `#43548A` |

Generated sheet, dark and paper side by side: `brand/palette/page-hues.svg`.

## Rules

1. **One hue per page.** Declared as `--page-hue` on the route wrapper (via
   `data-page`). Components read `--page-hue`, never a hardcoded colour.
2. **Full strength or not at all.** The hue must clear 4.5:1 against `--bg` and
   `--paper` for text, 3:1 for non-text. A hue at low alpha over near-black loses
   its chroma, so a page accent is never quiet.
3. **The hues are measured, not chosen by eye.** `check:contrast` walks all nine
   routes in both themes. Every hue passes; the lowest on canvas is `/projects`
   paper at 5.45:1, and the lowest on any surface is its hover at 4.58:1.
4. **The global accent stays the identity colour.** `#8A7CD8` is the mark, the
   focus ring and the primary action on every route. Page hues are local.
5. **Page colour arrives only through the API.** `.page-ink`, `.page-mark`,
   `.page-stroke`, `.page-accent`, `.page-rule`, `.page-edge`, `.page-underline`,
   `.page-chip`, `.page-section`. Nothing hardcodes a page colour.
6. **Derived values travel toward the ink.** `--page-hue-hover` is
   `color-mix(in oklab, var(--page-hue) 76%, var(--text-ink))`, so it deepens on
   paper and brightens on near-black: both gain contrast.
   `--page-rule` is the hue mixed 42% into `--border-rule`.

## Measured page-hue contrast

Text 4.5:1 on every surface, non-text 3:1 on the canvas. Sample (canvas / worst
surface):

| Route | Theme | Hue | canvas | worst surface |
| --- | --- | --- | --- | --- |
| `/` | dark | `#8A7CD8` | 5.71 | 4.69 (hover) |
| `/about` | dark | `#AB7E4E` | 5.58 | 4.59 |
| `/projects` | dark | `#3D92A4` | 5.60 | 4.60 |
| `/explorations` | dark | `#689169` | 5.60 | 4.60 |
| `/writing` | dark | `#B37877` | 5.62 | 4.62 |
| `/library` | dark | `#C9A45E` | 8.58 | 7.05 |
| `/hobbies` | dark | `#A97999` | 5.64 | 4.63 |
| `/profile` | dark | `#7C889B` | 5.61 | 4.61 |
| `/links` | dark | `#7686C6` | 5.74 | 4.72 |

Paper equivalents are in `check:contrast` output and all pass; `/projects` paper
`#376B77` is the lowest at 5.45:1 on canvas (its hover 4.58:1).

## The paper accent is not the dark accent

The paper `--color-signal` is `#4A3D8F`, deliberately darker than the dark-theme
violet, to reach contrast on light surfaces. Do not "unify" the two themes by
using one accent hex in both; the two values are one slot with two measured
answers.

## Two honest limits

The contrast check verifies text against flat surfaces. It says nothing about
text over the dithered field or halftone plates (designed to hold at the
extremes), and it does not check the 3:1 non-text requirement for focus rings and
hairlines, which are chosen by eye.
