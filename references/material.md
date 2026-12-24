# Material

The site is made of paper and ink. A handful of its controls are made of
aluminium. The metal is not a skin: the same neutral ramp is read as a machined
plate, so a panel can be brushed, a well milled into it, a key stand proud, a
lamp sit in a recess. **The metal adds no colour, only light (a specular edge) and
shade (a cavity).**

> Status: the metal layer was authored on branch `swarm/material` (PROT-73) and
> is the design direction of record. Confirm it is present in `globals.css` before
> relying on it; the rest of this file is the vocabulary, which does not change.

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

Three verbs compose and that is the whole system: **panel** (a face), **well**
(material removed), **key** (material added). The other four are specific ends of
those verbs: a perforation, a lamp, a turned thumb, an inlay.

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

Every value resolves to a neutral slot already in the set, except the specular
white and shade black, which are light and shadow at fixed low alpha — not
palette entries. This is why `check:tokens` is unchanged: no call site can write
an arbitrary shadow, and the `shadow-*` utilities stay banned.

## Recess vs elevation

**A recess is not elevation.** Paper and ink are flat; nothing floats and nothing
gains a shadow because it is "above" something. A control that a hand meets on a
device is a machined plate, and a machined plate carries light on its top edge and
shade in its cavities:

- **recess** (`.hw-well`, `.hw-slot`, `.hw-grille`) — material removed. Shadow
  at the lip, a lit rim at the bottom. Used for a control that is dragged or
  holds a value.
- **elevation** (`.hw-key`) — material added. A bevel, a foot, 1px of travel
  when pressed. Used for a control that is pressed.
- **face** (`.hw-panel`) — a plain brushed plate. Used for a surface that holds
  several controls.

The only box-shadow on the site is inside this layer. There is no drop shadow,
no blur, no backdrop-blur and no elevation on any content surface.

## The rules that keep it from becoming a synthesiser

1. **A surface earns metal only if it is a control, or a plate that holds
   controls.** Type, the wordmark, the portrait, the essay, `/links`, record
   paper and certificates stay paper — they are read, not operated.
2. **Choose the verb, not the decoration.** Pressed → `.hw-key`. Dragged or holds
   a value → `.hw-well`. Holds several controls → `.hw-panel`.
3. **One plate per region.** The header has one row of metal controls, not seven
   separate ones; the gate has one keypad plate, not six.
4. **The metal never changes a colour.** A lamp is `currentColor`; a selected
   switch is `--color-signal`; a filled slot is ink on well. A page hue can sit
   in a groove without the metal taking a hue.
5. **Motion of the material is one specular pass.** Keys take a 520ms translate
   on one pseudo-element on hover; removed under reduced motion; no rAF.

## Reference

The eight hardware photographs that produced this vocabulary are catalogued in
`references.md`. They are his, and the vocabulary is generalised from them; the
photographs themselves are not copied into the site.
