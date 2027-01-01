# Colour

Two layers, one rule: **colour is semantic, contrast is a number, and one colour means one thing.**

- **RYZHE brand (`ryzhe.me`)** — two themes (dark, paper), the same twelve semantic slots, the MARGINALIA annotation ink beside them, seven per-page hues and seven plate inks. Every value is defined once in `src/app/globals.css`; `npm run check:contrast` measures every ink against every surface in both themes and fails below 4.5:1.
- **Aswattha product** — night-first: **Onyx** (true black, default) and **Ink** (soft charcoal) night options; a warm-paper **Day** theme; one hue accent (indigo default; sky, violet, amber, emerald, rose presets) plus semantic role hues. No cold blue-white light theme, no purple-washed black, no aurora washes.

---

# Part 1 — RYZHE brand (`ryzhe.me`)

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

The map is the site as built at main `bd4adc0` (the hue-swap head): seven routes. Writing lives at `/gallery/writing` (the gallery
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


---

# Part 2 — Aswattha product palette (night Onyx / Ink, warm-paper day)

The palette was rebuilt after the first app build failed on colour: the night was blue-black (`#07070c`) with indigo/sky/violet aurora washes, the day was cold blue-white (`#F1F5FB`), and the muted inks failed contrast (night `--faint` 3.78:1, day `--faint` 2.71:1, day `--dim` 4.35:1 — 230 failing text nodes in the slop audit). Rishi's correction: *"the grey font colour at places really looks nasty... for the dark theme give options and try and keep it black rather than purply and have a few hue accents... for light mode don't keep it completely white, keep it on a off whitish or slightly paper like feel... it should feel rich."*

The result: **night is neutral black, not purple-black** — Onyx (true black) is the default, Ink (soft charcoal) is the option; **day is warm paper**; the inks are warm-neutral, not blue-grey; the accent presets are hue accents on a neutral base; the aurora washes are gone.

## Night — Onyx (default, `:root`)

| Token | Value | Role |
| --- | --- | --- |
| `--bg-0` | `#050505` | window base top — true black |
| `--bg-1` | `#0b0b0b` | window base bottom |
| `--bg-2` | `#121212` | recessed wells, code blocks |
| `--panel` | `rgba(18,18,18,.76)` | glass panel fill |
| `--panel-solid` | `#121212` | opaque surface (content, modals over text) |
| `--panel-soft` | `rgba(18,18,18,.54)` | chips over the graph |
| `--raise` / `--raise-2` | `rgba(255,250,240,.055)` / `.09` | hover fills, inputs, tracks |
| `--edge` | `rgba(255,250,240,.09)` | 1px hairline |
| `--edge-strong` | `rgba(255,250,240,.16)` | floating layers, focus borders |
| `--edge-soft` | `rgba(255,250,240,.055)` | dividers inside cards |
| `--edge-hi` | `rgba(255,250,240,.075)` | inner top highlight (tactile lip) |
| `--ink` | `#f4f1eb` | primary text; ink pill fill |
| `--ink-2` | `#d8d4cb` | secondary text, body copy |
| `--dim` | `#a8a296` | labels, eyebrows, status |
| `--faint` | `#8f897d` | metadata, placeholders, disabled |
| `--ghost` | `#4c483f` | separators, ghosted icons — **decoration only, never text** |
| `--on-ink` | `#0b0a09` | text on the ink pill |
| `--accent` | `#7c83ff` | the one accent (indigo) |
| `--accent-hi` | `#a9adff` | hover / active glyph |
| `--accent-soft` | `rgba(124,131,255,.15)` | selected row fill |
| `--accent-line` | `rgba(124,131,255,.42)` | active border |
| `--accent-bloom` | `rgba(124,131,255,.22)` | 4px focus bloom |
| `--on-accent` | `#050505` | text on accent fills |

## Night — Ink (option, `html[data-theme="night"][data-night="ink"]`)

A soft charcoal finish, still neutral (never violet): `--bg-0 #0f0f0e`, `--bg-1 #151514`, `--bg-2 #1c1c1a`, `--panel rgba(28,28,26,.76)`, `--panel-solid #1c1c1a`, `--chrome rgba(15,15,14,.9)`, `--sb-bg rgba(15,15,14,.58)`, `--scrim rgba(4,4,4,.66)`. Inks, accents and role hues are unchanged from Onyx.

## Day — warm paper (`html[data-theme="day"]`)

| Token | Value | Note |
| --- | --- | --- |
| `--bg-0` / `--bg-1` | `#f5f1e8` / `#f8f5ee` | warm off-white stock, never flat white |
| `--bg-2` / `--panel-solid` | `#fffdf8` | cards, raised paper |
| `--panel` | `rgba(255,253,248,.9)` | glass card |
| `--raise` / `--raise-2` | `rgba(60,48,30,.05)` / `.09` | warm-tinted fills |
| `--edge` / `--edge-strong` | `#e4dccd` / `#d6cbb8` | warm hairlines |
| `--edge-soft` / `--edge-hi` | `#ede6d9` / `rgba(255,253,247,.95)` | |
| `--ink` / `--ink-2` | `#1a1712` / `#3a342b` | warm black / brown-grey |
| `--dim` / `--faint` / `--ghost` | `#5a5246` / `#6a6052` / `#b9ad99` | ghost is decoration only |
| `--on-ink` | `#fffdf8` | text on the ink pill |
| `--accent` / `--accent-hi` | `#4F55E0` / `#3D43CC` | indigo deepened for light surfaces |
| `--accent-soft` / `--accent-line` | `rgba(79,85,224,.09)` / `.38` | |
| `--accent-bloom` | `rgba(79,85,224,.14)` | |
| `--on-accent` | `#fffdf8` | |
| `--dot` / `--grain-op` | `rgba(60,48,30,.12)` / `.035` | richness from tone + grain, not washes |
| shadows | `rgba(70,55,35,.18–.30)` | warm shadows, never coloured glow |

## Role hues (semantic only — never chrome)

| Token | Onyx night | Day | Meaning |
| --- | --- | --- | --- |
| `--sky` | `#5cc8ff` | `#096590` | links, literature, Ask answers, structure, definition, branch |
| `--green` | `#58e08c` | `#0A6E3E` | synced, permanent, done, evidence, supports |
| `--amber` | `#ffc857` | `#8F5A00` | fleeting, practice/tending, warn, challenges |
| `--violet` | `#b78cff` | `#5F38B8` | Think layer, developing, review, questions, answers |
| `--rose` | `#ff7ab8` | `#A82860` | removed, conflict, mistakes, error, contrast/opposes |
| `--emerald` | `#58e08c` | `#0B6E4C` | the second green accent preset (alias of green in night) |
| `--teal` | `#3fd4c4` | `#0A625D` | steps, same-source edges |

Each has `-soft` (≈.10–.15 alpha), `-line` (≈.28–.36) and (night) a glow value at ≤45% alpha. **One colour = one meaning** across stream connectors, margin chips, source annotations, relation chips, graph edges, lifecycle states and sync state. Never put a role hue on a button, tab, border or background without data meaning.

**Lifecycle mapping:** fleeting → amber · literature → sky · developing → violet · permanent → green · evergreen → accent · archived → faint. **Sync:** synced → green · syncing → accent · offline → amber · error → rose.

## Accent presets

Indigo `#7c83ff` is the default. The presets are hue accents on the neutral base; each rewrites `--accent`, `--accent-hi`, `--accent-soft`, `--accent-line`, `--accent-glow`, `--accent-bloom`.

| Preset | Onyx night | Day | Night contrast on `--bg-1` | Day contrast on `--bg-0` |
| --- | --- | --- | --- | --- |
| indigo (default) | `#7c83ff` (hi `#a9adff`) | `#4F55E0` (hi `#3D43CC`) | 6.14 (hi 9.47) | 5.02 (hi 6.48) |
| sky | `#5cc8ff` (hi `#9fe0ff`) | `#0B74AA` (hi `#096590`) | 10.46 | 4.55 |
| violet | `#b78cff` (hi `#d4bcff`) | `#5F38B8` (hi `#4C2C99`) | 7.69 | 6.79 |
| amber | `#ffc857` (hi `#ffdc94`) | `#8F5A00` (hi `#7A4C00`) | 12.79 | 5.13 |
| emerald | `#58e08c` (hi `#9af0bd`) | `#0B6E4C` (hi `#095A3E`) | 11.67 | 5.56 |
| rose | `#ff7ab8` (hi `#ffa9d0`) | `#A82860` (hi `#8C1F50`) | 8.18 | 5.94 |

## Measured contrast (WCAG 2.x, computed from the token values)

**Onyx night — on `--bg-1 #0b0b0b` / `--panel-solid #121212`:**

| Token | Hex | on bg-1 | on bg-2 |
| --- | --- | --- | --- |
| ink | `#f4f1eb` | **17.46** | 16.62 |
| ink-2 | `#d8d4cb` | **13.31** | 12.67 |
| dim | `#a8a296` | **7.75** | 7.38 |
| faint | `#8f897d` | **5.66** | 5.39 |
| ghost | `#4c483f` | 2.16 | 2.06 (decoration only) |
| accent | `#7c83ff` | 6.14 | 5.84 |
| accent-hi | `#a9adff` | 9.47 | 9.02 |
| sky / green / amber | `#5cc8ff` / `#58e08c` / `#ffc857` | 10.46 / 11.67 / 12.79 | 9.96 / 11.11 / 12.18 |
| violet / rose | `#b78cff` / `#ff7ab8` | 7.69 / 8.18 | 7.32 / 7.79 |
| on-ink on ink | `#0b0a09` on `#f4f1eb` | 17.55 | — |
| on-accent on accent | `#050505` on `#7c83ff` | 6.35 | — |

**Ink night — on `--bg-1 #151514` / `--bg-2 #1c1c1a`:** ink 16.21 / 15.14 · ink-2 12.36 / 11.54 · dim 7.20 / 6.72 · faint 5.26 / 4.91 · accent 5.70 / 5.32 · accent-hi 8.80 / 8.22 · roles 7.14–11.88. **All pass 4.5:1.**

**Warm-paper day — on `--bg-0 #f5f1e8` / `--bg-1 #f8f5ee` / `--bg-2 #fffdf8`:**

| Token | Hex | bg-0 | bg-1 | bg-2 |
| --- | --- | --- | --- | --- |
| ink | `#1a1712` | **15.85** | 16.41 | 17.58 |
| ink-2 | `#3a342b` | **10.92** | 11.31 | 12.11 |
| dim | `#5a5246` | **6.82** | 7.06 | 7.57 |
| faint | `#6a6052` | **5.47** | 5.66 | 6.06 |
| ghost | `#b9ad99` | 1.96 | 2.03 | 2.17 (decoration only) |
| accent | `#4F55E0` | 5.02 | 5.20 | 5.57 |
| accent-hi | `#3D43CC` | 6.48 | 6.71 | 7.19 |
| sky / green / amber | `#096590` / `#0A6E3E` / `#8F5A00` | 5.69 / 5.62 / 5.13 | 5.89 / 5.82 / 5.31 | 6.31 / 6.24 / 5.69 |
| violet / rose / emerald | `#5F38B8` / `#A82860` / `#0B6E4C` | 6.79 / 5.94 / 5.56 | 7.03 / 6.15 / 5.76 | 7.53 / 6.58 / 6.17 |
| on-ink on ink | `#fffdf8` on `#1a1712` | 17.58 | — | — |
| on-accent on accent | `#fffdf8` on `#4F55E0` | 5.57 | — | — |

**All text tokens pass 4.5:1 in both themes, including the day role hues** — the earlier failure (day roles 3.01–4.09:1 on the cold `#E9EEF7`) is fixed by the warm paper ground and the darkened day role values. `prefers-contrast: more` lifts `--dim`/`--faint` and strengthens hairlines (Onyx `--dim #c6c0b4`, `--faint #a8a296`; day `--dim #443d33`, `--faint #554d42`).

## The 12-hue Charm wheel (data only, never chrome)

Clusters, Canopy regions, block kinds, marks: hotpink `#ff5fa2`, coral `#ff7a5c`, amber `#ffc857`, lime `#9be564`, mint `#58e08c`, teal `#3fd4c4`, sky `#5cc8ff`, electric `#4d9dff`, indigo `#7c83ff`, violet `#b78cff`, magenta `#e06cff`, rose `#ff7ab8`. Day variants are darkened for text and muted for fills. Regions are data, so several hues may sit together in the legend; chrome stays neutral.

## Colour rules (Aswattha)

1. **One loud element per screen.** The Think bar on Home, the graph on Explore, the diff on Publish. Everything else stays in ink/dim/faint.
2. **Role hues only where they mean something.** Never on buttons, tabs, borders or backgrounds without data meaning.
3. **No pure `#000` or pure `#fff` surfaces in night**; no text glow; no gradient text; no coloured drop shadows other than accent/role glows at ≤45% alpha and **only in the Canopy**.
4. **No aurora washes, no colour blobs behind content, no gradient hero.** The night canvas is a flat neutral base; the day is warm stock with grain.
5. **State is never colour alone** — word + colour + shape/dot, with the same meaning everywhere.
6. **One accent** (the hue preset) for focus, links, selection and status; primary buttons stay ink.
7. **Reduced transparency** falls glass back to `--panel-solid`; **increased contrast** lifts muted inks and edges.
8. **Never unify the two themes with one hex.** Onyx, Ink and Day are three measured answers for the same slots.

## What changed, and the receipts

| Before (v0.2.0 + W21 baseline) | After (W27 tokens, rev 2) | Why |
| --- | --- | --- |
| night `#07070c` blue-black with indigo/sky/violet aurora (5 washes/screen, 42 s loop) | Onyx `#050505` / `#0b0b0b` true black + Ink `#0f0f0e` / `#151514` charcoal; flat neutral base, no washes | Rishi: "keep it black rather than purply" |
| cold day `#F1F5FB` / `#E9EEF7` | warm paper `#f5f1e8` / `#f8f5ee` / `#fffdf8` | Rishi: "off whitish or slightly paper like… it should feel rich" |
| night `--faint #6b7086` 3.78:1; day `--faint #8A97AB` 2.71:1; day `--dim #64748B` 4.35:1 | Onyx faint 5.66:1, Ink faint 5.26:1, day faint 5.47:1, day dim 6.82:1 | 230 failing text nodes → 0 in the rev-2 slop pass |
| day roles 3.01–4.09:1 | day roles 5.13–6.79:1 | contrast floor |
| glowing dots in chrome (35–52 per screen) | no glow in chrome; glow only in the Canopy | slop tell #6 |
| 12-hue dots in chrome | neutral chrome; Charm hues only as data | one colour = one meaning |

Sources: the slop test (`docs/analyses/` index → the slop plan), the coherence plan's token delta, the block-forms contrast table, the W27 colour pass tokens, the rev-2 prototype receipts (0 contrast failures across 12 night+day passes), and the deep dive's correction that **aesthetic craft is real but does not replace usability** (Kurosu & Kashimura 1995, r = 0.589; later studies mixed).
