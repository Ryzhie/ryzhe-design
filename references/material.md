# Material

Two materials, two layers. **Aswattha** is a black-glass instrument: glass on the functional chrome, opaque paper for anything read or written. **RYZHE** is paper, ink and a little aluminium: metal only for controls.

---

# Part 1 — Aswattha: glass on the functional layer, opaque content

## The two-layer rule

| Layer | Material | Where |
| --- | --- | --- |
| **Functional chrome** | translucent glass: tint + blur + saturate + a 1 px rim + an inset top highlight + grain | title bar, sidebar, status bar, command palette, menus, popovers, tooltips, the hover card, the sync pill, the note rail header, the Think bar's surround, modals over the graph |
| **Content** | opaque: `--panel-solid` (Onyx `#121212`, Ink `#1c1c1a`, day `#fffdf8`) or the canvas itself | note body, stream editor, source reader (PDF/EPUB page), Library cards' text area, settings panels, long lists |

**Glass never sits under text that is read for more than a glance.** Translucency lowers contrast; a blurred bright thing behind body copy is a legibility defect. A panel that contains reading or writing is opaque; a bar that frames it may be glass. A modal over the graph is glass **only** for its frame; its content area is `--panel-solid`.

**No glass on:** inputs, buttons (the ink pill is solid `--ink`), chips, cards in a grid, the graph canvas itself (the Canopy is its own dark field), or anything where a second layer of text would show through.

## The glass recipe (one recipe, four strengths)

All values are tokens (night Onyx / Ink / day paper in `colour.md`); the recipe is:

```
background: var(--glass-tint);            /* tint */
backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-sat)) brightness(var(--glass-bright));
border: 1px solid var(--glass-rim);       /* the rim */
box-shadow: var(--glass-shadow), var(--glass-inset);  /* drop + inset top highlight */
background-image: var(--glass-fill);      /* the specular gradient: light at the top, gone by 58% */
```

plus `--glass-noise` as a 140 px SVG turbulence overlay at 5% opacity so the blur is not a perfect digital plane, and a 1 px `--glass-spec` highlight along the top edge.

**Night Onyx values:** tint `rgba(18,18,18,.58)`; strong `rgba(18,18,18,.76)`; fill `linear-gradient(180deg, rgba(255,250,240,.075), rgba(255,250,240,.024) 34%, transparent 58%)`; blur 22 px; saturate 1.25; brightness 1.04; rim `rgba(255,250,240,.15)`; rim-2 `.05`; spec `rgba(255,252,246,.5)`; glow `.08`; inset `inset 0 1px 0 rgba(255,252,246,.12), inset 0 -1px 0 rgba(0,0,0,.32)`; shadow `0 24px 56px -26px rgba(0,0,0,.9), 0 2px 10px rgba(0,0,0,.42)`.

**Day paper values:** tint `rgba(252,248,240,.62)`; strong `rgba(253,250,243,.82)`; fill light at the top (`rgba(255,253,247,.6)` → 0); saturate 1.15; brightness 1.02; rim `rgba(96,78,50,.14)`; spec `rgba(255,253,247,.95)`; inset `inset 0 1px 0 rgba(255,253,247,.9), inset 0 -1px 0 rgba(96,78,50,.06)`; shadow warm `0 22px 50px -28px rgba(70,55,35,.30), 0 2px 8px rgba(70,55,35,.07)`.

**Ink night** uses the charcoal tints (`rgba(28,28,26,.6)` / `.78`) with the Onyx rims lifted slightly; inks and accents unchanged.

## The four strengths

| Strength | Tint | Blur | Use |
| --- | --- | --- | --- |
| **Off** | `--panel-solid` | none | any content surface; any time translucency hurts legibility |
| **Subtle** | `--panel-soft` (≈.54 night / .66 day) | 10–12 px | chips over the graph, inline overlays, the rail header over content |
| **Regular** | `--panel` (≈.76 night / .9 day) | 22 px, sat 1.25 | sidebar, title bar, status bar, popovers, menus, the hover card, the command palette |
| **Strong** | `--glass-tint-strong` (≈.76–.78 night / .82 day) | 22–28 px | modals, sheets, the first-run hero card, anything over busy content |

Rules: **one glass strength per layer** (a popover over the sidebar does not stack two regular glasses — it uses Strong); **the rim is 1 px** in `--glass-rim` (not 2 px, not a glow); **the shadow is neutral** (day: warm brown); **blur is capped at 28 px** — more costs GPU for no gain.

## Grain, dot grid and vignette

- **Grain**: a static SVG turbulence noise at `--grain-op` (.038 Onyx, .035 day) over the canvas — richness from tone + grain, never from coloured washes. It does not animate.
- **Dot grid**: `--dot` (night `rgba(255,250,240,.07)`, day `rgba(60,48,30,.12)`) at a 24 px pitch behind the Canopy stage and empty areas — a quiet field, not a pattern on content.
- **No aurora washes, no colour blobs, no gradient hero, no glassmorphic cards on the canvas.** The W27 pass deleted the purple aurora (layer hidden, washes removed, drift keyframes gone) and stripped 97+ coloured glow shadows from chrome. The canvas is a flat neutral base.

## Where glow belongs

**Only in the Canopy.** Additive glow sprites for nodes, travelling pulses along edges, a soft glow on the hovered node — the ZettelFlow graph look (dark-first, additive, glass, one easing). Nowhere else: no glow on buttons, dots, icons, borders, inputs, text, or the title bar. The pre-rev-2 build had 35–52 glowing dots per screen in chrome; the slop test counts glow in chrome as a tell.

## Preferences

- **`prefers-reduced-transparency: reduce`** → `--glass-tint` and `--glass-tint-strong` fall back to `--panel-solid`; blur is 0; the rim and inset stay so the surface still reads as a panel.
- **`prefers-contrast: more`** → stronger rims (`--glass-rim` .32 night / .34 day), lifted muted inks (see `colour.md`), stronger hairlines.
- **Reduced motion** does not change the material (no animated glass, so nothing to stop).

## Why glass is on the functional layer only

- Apple's Liquid Glass is a brand direction, not evidence (HIG skills audit: **D/C**). Translucency lowers contrast; Apple's own guidance is to keep contrast and use thicker material under text.
- The evidence-backed parts are **visibility of system status** and **legibility**: the chrome can recede because it is not being read; the content cannot.
- Glass on chrome gives depth without decoration: the sidebar floats over the Canopy, the palette over everything; the note stays on solid paper.

## Counter-examples

| Don't | Do |
| --- | --- |
| A glass note body over the graph | Opaque `--panel-solid` for the note; glass only on the rail header/frame |
| Five glass layers stacked (sidebar → panel → card → popover → tooltip) | One glass strength per layer; nested overlays use Strong over Regular |
| Aurora gradient washes behind content | Flat neutral canvas + grain; colour only as data |
| Glowing dots, glowing borders, glowing text in chrome | Flat dots; glow only inside the Canopy |
| `backdrop-filter: blur(40px)` everywhere | Blur 22 px (max 28), saturate 1.25, one recipe |
| A pure white glass card in day mode | Warm paper glass (`rgba(252,248,240,.62)`), warm rim and shadow |
| Glass with no rim or inset | 1 px `--glass-rim` + inset top highlight; it is what makes it read as glass |
| Translucency that ignores `prefers-reduced-transparency` | Opaque fallback under `reduce` |

---

# Part 2 — RYZHE brand (`ryzhe.me`): paper, ink and a little aluminium

The site is made of paper and ink. A handful of its controls are made of aluminium. The metal is not a skin: the same neutral ramp is read as a machined plate, so a panel can be brushed, a well milled into it, a key stand proud, a lamp sit in a recess. **The metal adds no colour, only light (a specular edge) and shade (a cavity).**

> Status: the metal layer was authored on branch `swarm/material` (PROT-73) and is the design direction of record. Confirm it is present in `globals.css` before relying on it; the rest of this file is the vocabulary, which does not change.

## The seven primitives

| class | what it is | where it lives |
| --- | --- | --- |
| `.hw-panel` | a brushed face, lit at the top edge, shaded at its foot | the `/gate` keypad plate, the gallery's shelf board |
| `.hw-well` | material removed: dark inside, shadowed lip, lit bottom rim | gate slots, theme-switch track, volume channel, skill meter, speaker plate |
| `.hw-key` | material added: a bevel, a foot, 1px of travel on press | `Write to me`, menu button, `Check code`, status bezel |
| `.hw-grille` | perforated face, holes at a 4px pitch | the volume control's speaker plate |
| `.hw-led` | a lamp in `currentColor`, so the component owns the state colour | the `/gate` state lamp |
| `.hw-dial` | a turned thumb: domed face, knurled rim | the theme switch's thumb |
| `.hw-slot` | an inlay: a 2px bar sitting in a groove | the header's current-route mark |

Three verbs compose and that is the whole system: **panel** (a face), **well** (material removed), **key** (material added). The other four are specific ends of those verbs: a perforation, a lamp, a turned thumb, an inlay.

## The tokens

```css
:root, [data-theme="dark"] {
  --hw-face: var(--bg-elevated);
  --hw-face-hi: var(--border-strong);
  --hw-face-lo: var(--bg-canvas);
  --hw-well: var(--bg-canvas);
  --hw-spec: rgb(255 255 255 / 0.08);
  --hw-shade: rgb(0 0 0 / 0.6);
  --hw-grain: rgb(255 255 255 / 0.035);
}
[data-theme="paper"] {
  --hw-face: var(--bg-elevated);
  --hw-face-hi: var(--bg-canvas);
  --hw-face-lo: var(--border-strong);
  --hw-well: color-mix(in oklab, var(--bg-hover) 82%, var(--border-strong));
  --hw-spec: rgb(255 255 255 / 0.72);
  --hw-shade: rgb(0 0 0 / 0.16);
  --hw-grain: rgb(0 0 0 / 0.035);
}
```

Every value resolves to a neutral slot already in the set, except the specular white and shade black, which are light and shadow at fixed low alpha — not palette entries. This is why `check:tokens` is unchanged: no call site can write an arbitrary shadow, and the `shadow-*` utilities stay banned.

## Recess vs elevation

**A recess is not elevation.** Paper and ink are flat; nothing floats and nothing gains a shadow because it is "above" something. A control that a hand meets on a device is a machined plate, and a machined plate carries light on its top edge and shade in its cavities:

- **recess** (`.hw-well`, `.hw-slot`, `.hw-grille`) — material removed. Shadow at the lip, a lit rim at the bottom. Used for a control that is dragged or holds a value.
- **elevation** (`.hw-key`) — material added. A bevel, a foot, 1px of travel when pressed. Used for a control that is pressed.
- **face** (`.hw-panel`) — a plain brushed plate. Used for a surface that holds several controls.

The only box-shadow on the site is inside this layer. There is no drop shadow, no blur, no backdrop-blur and no elevation on any content surface.

## The rules that keep it from becoming a synthesiser

1. **A surface earns metal only if it is a control, or a plate that holds controls.** Type, the wordmark, the portrait, the essay, `/links`, record paper and certificates stay paper — they are read, not operated.
2. **Choose the verb, not the decoration.** Pressed → `.hw-key`. Dragged or holds a value → `.hw-well`. Holds several controls → `.hw-panel`.
3. **One plate per region.** The header has one row of metal controls, not seven separate ones; the gate has one keypad plate, not six.
4. **The metal never changes a colour.** A lamp is `currentColor`; a selected switch is `--color-signal`; a filled slot is ink on well. A page hue can sit in a groove without the metal taking a hue.
5. **Motion of the material is one specular pass.** Keys take a 520ms translate on one pseudo-element on hover; removed under reduced motion; no rAF.

## Reference

The eight hardware photographs that produced this vocabulary are catalogued in `references.md`. They are his, and the vocabulary is generalised from them; the photographs themselves are not copied into the site.
