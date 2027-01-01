# Shapes — squircles (superellipses)

Rishi's instruction: **"PLEASE USE SQUIRCLES…"**. Every rounded corner in Aswattha is a squircle — a superellipse with continuous curvature (G2), not a circular arc. This file is the rule, the CSS, the fallback, the SVG for the app icon and the assignment table.

## The rule

A squircle is the Lamé curve $|x/a|^n + |y/b|^n = 1$ with $n \approx 5$ (a circle is $n = 2$; Apple's app-icon shape is about $n = 5$). Its curvature changes smoothly along the whole corner, so there is no visible point where the straight edge "starts turning" — the corner reads as a continuous surface rather than a rounded rectangle.

**Use a squircle for:** the app icon, the brand mark tile, icon buttons, cards, modals, popovers, menus, inputs, chips, thumbnails, the Canopy stage frame, the first-run hero, the window's own content frame where the OS allows it.

**Do not use a squircle for:** the pill (status pills, filter chips, the sync pill, the segmented thumb — those are `--r-pill: 999px` true semicircles); a 2 px hairline; the drawn RYZHE mark paths (its geometry is its own); the Canopy's circular nodes (data marks, not containers).

**One shape, five radii.** The squircle is the shape; the radius scale (`--r-xs` 5, `--r-sm` 8, `--r-md` 12, `--r-lg` 18, `--r-xl` 26, `--r-pill` 999) decides how much of the corner is curved. Do not invent a shape per component (no `round`, no `bevel`, no `scoop`).

## CSS

```css
:root {
  --corner: squircle; /* continuous curvature where supported */
}

/* every rounded surface: radius from the scale, shape from the one rule */
.card,
.modal,
.input,
.button,
.chip,
.icon-button,
.thumb,
.menu,
.popover,
.kbd {
  border-radius: var(--r-md); /* or --r-sm / --r-lg / --r-xl / --r-xs */
  corner-shape: squircle;
}

/* the pill stays a true semicircle — do not squircle it */
.pill {
  border-radius: var(--r-pill);
  corner-shape: round;
}
```

**Support and fallback.** `corner-shape` is a CSS Borders 4 feature (Chromium 139+, Safari 26+); where it is not supported the declaration is ignored and `border-radius` renders a plain rounded corner — which is the intended graceful fallback. Never write a JavaScript shim, never an SVG mask for ordinary UI, never a `clip-path` on a scrollable container (it clips shadows, focus rings and hit-testing). A browser without `corner-shape` must still look right: the radius scale and the spacing do the work; the squircle is the finish.

For a slightly squarer curve than the `squircle` keyword on a surface where it is supported, `corner-shape: superellipse(2.5)` is available; treat it as an optional refinement, not a requirement. Figma's equivalent is corner smoothing 60%.

**Shadows, borders and focus rings follow the shape automatically.** `border`, `box-shadow` and `outline` with `border-radius: inherit` all trace the same squircle path; that is the reason to use `corner-shape` rather than a clip-path.

## The app icon and brand mark (SVG superellipse)

For the icon file itself (a 1024×1024 SVG), draw the superellipse as a path — no CSS involved. This is the n = 5 superellipse, 100 px inset in a 1024 viewBox (so the tile is 824×824 with the standard transparent margin):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <clipPath id="sq">
      <path d="M924 512 L922.6 694.5 L918.3 751.9 L911.2 792.6 L901 824.2 L887.6 849.8 L870.7 870.7 L849.8 887.6 L824.2 901 L792.6 911.2 L751.9 918.3 L694.5 922.6 L512 924 L329.5 922.6 L272.1 918.3 L231.4 911.2 L199.8 901 L174.2 887.6 L153.3 870.7 L136.4 849.8 L123 824.2 L112.8 792.6 L105.7 751.9 L101.4 694.5 L100 512 L101.4 329.5 L105.7 272.1 L112.8 231.4 L123 199.8 L136.4 174.2 L153.3 153.3 L174.2 136.4 L199.8 123 L231.4 112.8 L272.1 105.7 L329.5 101.4 L512 100 L694.5 101.4 L751.9 105.7 L792.6 112.8 L824.2 123 L849.8 136.4 L870.7 153.3 L887.6 174.2 L901 199.8 L911.2 231.4 L918.3 272.1 L922.6 329.5 Z"/>
    </clipPath>
  </defs>
  <g clip-path="url(#sq)">
    <!-- the brand tile: Onyx ground + the Basteleur/leaf mark, drawn inside the squircle -->
    <rect width="1024" height="1024" fill="#050505"/>
    <!-- mark paths here -->
  </g>
</svg>
```

- The clip is the superellipse; the tile, gradient and mark all live inside it. Do not put a circular `rx` on the icon — that is the one place the squircle must be exact.
- The **brand mark** itself (the RYZHE hand-drawn monogram, `brand/mark/`) is not re-cut to a squircle; its own geometry is the identity. When it sits on a tile, the tile is the squircle.
- A 100-unit normalized version for `clip-path` or a `<symbol>` is in the appendix below.

## The assignment table

| Element | Radius token | Value | Shape | Note |
| --- | --- | --- | --- | --- |
| App icon | — (SVG path) | n = 5 superellipse, 100 px inset at 1024 | squircle | the path above; 824×824 tile |
| Brand mark tile | `--r-xl` | 26 px | squircle | the mark inside is untouched |
| First-run hero / Canopy stage frame | `--r-xl` | 26 px | squircle | the largest floating surface |
| Modal, sheet, command palette | `--r-lg` | 18 px | squircle | holds 12 px rows |
| Card, list row, menu, popover, panel | `--r-md` | 12 px | squircle | the default surface |
| Button, input, select, segmented control | `--r-md` (button) / `--r-sm` (input) | 12 / 8 px | squircle | inputs are 8, buttons 12 |
| Thumbnail, cover, code block, menu row | `--r-sm` | 8 px | squircle | inside a 12 px card |
| kbd cap, inline code, tiny chip | `--r-xs` | 5 px | squircle | the smallest |
| Status pill, filter chip, sync pill, segmented thumb | `--r-pill` | 999 px | round | a true pill — not a squircle |

**Concentric corners.** A child's radius = parent radius − inset (within the scale). A 12 px card with 8 px padding takes an 8 px thumbnail? No: 12 − 8 = 4 → use `--r-xs` 5 px (nearest on the scale). A 18 px modal with 12 px padding takes an 8 px row. The rule is "nearest on the scale", never a literal.

## Zoomed-crop proof (Design Law 4)

The squircle was checked with 4× crops of the brand tile and a card corner, committed at:

- `docs/images/prototype/squircle-brand-4x.webp`
- `docs/images/prototype/squircle-card-4x.webp`

A zoomed crop is the evidence: a circular corner shows a visible tangent break against the straight edge; the squircle does not. Re-shoot the crops after any change to the radius tokens.

## Evidence and honesty

- **What is real:** superellipses and G2-continuous curvature are real geometry; Figma, Apple and CSS all implement them. People prefer curved over angular objects on average (Bar & Neta 2006; Munar et al. 2015; Cotter et al. 2017: individual differences are large).
- **What is not established:** no study compares squircles with rounded rectangles on perceived quality or trust. "Your brain notices; theirs feel cheap" is plausible craft language, not a finding. Use squircles because Rishi asked for them and because the curvature is genuinely smoother — **do not cite them as science**, and do not claim a measured advantage.
- **What the HIG skills say:** nothing about squircle-vs-rounded as evidence; Apple's icon shape is a platform convention. Take the shape as brand craft.

## Counter-examples

| Don't | Do |
| --- | --- |
| `border-radius: 14px` on one card and `10px` on the next | The radius scale; shape `squircle` on all of them |
| A circular-cornered app icon (`rx="180"` on a 1024 square) | The n = 5 superellipse path above |
| `clip-path: path(...)` on a scrolling panel | `corner-shape: squircle` + `border-radius` (shadows, rings and hit-testing follow) |
| Squircle on the status pill | `--r-pill: 999px` + `corner-shape: round` |
| A JS polyfill or SVG mask for every card | Native `corner-shape`; plain rounded corner as the fallback |
| Claiming "squircles increase trust by X%" | "Continuous curvature, requested by Rishi, verified with 4× crops" |
| Re-cutting the RYZHE monogram to a squircle | The mark is its own geometry; the tile is the squircle |
| A different corner shape per component (`bevel`, `scoop`, `notch`) | One shape: squircle |

## Appendix — normalized 100-unit squircle path (n = 5)

For a `<symbol>` or a `clip-path` in a 0–100 box (scale with `viewBox="0 0 100 100"`):

```
M100 50 L99.8 72.1 L99.3 79.1 L98.4 84 L97.2 87.9 L95.6 91 L93.5 93.5 L91 95.6 L87.9 97.2 L84 98.4 L79.1 99.3 L72.1 99.8 L50 100 L27.9 99.8 L20.9 99.3 L16 98.4 L12.1 97.2 L9 95.6 L6.5 93.5 L4.4 91 L2.8 87.9 L1.6 84 L0.7 79.1 L0.2 72.1 L0 50 L0.2 27.9 L0.7 20.9 L1.6 16 L2.8 12.1 L4.4 9 L6.5 6.5 L9 4.4 L12.1 2.8 L16 1.6 L20.9 0.7 L27.9 0.2 L50 0 L72.1 0.2 L79.1 0.7 L84 1.6 L87.9 2.8 L91 4.4 L93.5 6.5 L95.6 9 L97.2 12.1 L98.4 16 L99.3 20.9 L99.8 27.9 Z
```

To regenerate for another exponent: sample $x = a\,\mathrm{sgn}(\cos t)\,|\cos t|^{2/n}$, $y = b\,\mathrm{sgn}(\sin t)\,|\sin t|^{2/n}$ for $t = 0 \ldots 2\pi$ in 48 steps (the formula used above; n = 5 for Apple-like, n = 4 for a slightly rounder squircle).
