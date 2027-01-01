# Spacing, radius, elevation, focus and hit areas

One 4px grid, one squircle radius scale, one focus rule, one elevation family. Every value below is a token; a literal `padding: 13px` or `border-radius: 14px` is a defect the slop test counts.

---

# Part 1 — Aswattha

## The spacing scale (4px grid)

| Token | Value | Typical use |
| --- | --- | --- |
| `--s-1` | 4 | icon-to-label gap, chip inner x, hairline nudges |
| `--s-2` | 8 | control inner y, tight stacks, chip padding |
| `--s-3` | 12 | button x-padding, list row gap, field gap |
| `--s-4` | 16 | card padding (compact), section inner gap, grid gutter |
| `--s-5` | 20 | card padding (default) |
| `--s-6` | 24 | block gap, panel padding, page gutter at 1180 |
| `--s-8` | 32 | section gap, modal padding |
| `--s-10` | 40 | large section gap |
| `--s-12` | 48 | page gutter at 1440, hero spacing |
| `--s-16` | 64 | the biggest breathing room (empty states, first-run) |

**Use the declared values.** The scale the slop audit checks is **4 / 8 / 12 / 16 / 24 / 32 / 48** (plus 20, 40, 64 where a layout needs it); everything else is off-grid. The pre-rev-2 build had 23 distinct spacing values including 1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 18, 22 px; the slop audit counted `0 off-grid spacing` as a release floor. The audit's fix was mechanical: replace literals with the nearest scale token, then re-check the screens.

**Spacing rules**

1. **Space inside a group is smaller than space between groups** (Gestalt proximity — the strongest grouping cue). A label sits 4 px from its field; one field group sits 16–24 px from the next.
2. **Vertical rhythm from the scale, not from margins on text.** Paragraph `margin: 0`; gap between paragraphs 12 px (small) or 16 px (body); a heading gets 24 px above, 8 px below.
3. **Padding is symmetric unless an optical reason says otherwise** (e.g. a button with an icon has 12 px left, 14 px right so the label looks centred).
4. **No element gets a unique padding.** Card = 20 px; compact card = 16 px; modal = 32 px; panel = 24 px; button = 0 12 px (sm/md), 0 14 px (lg); input = 0 10 px; chip = 0 8 px (sm) / 0 10 px (md).
5. **The page gutter is 24 px at 1180 and 48 px at 1440**; content max-width 1064 px on Home, 720–760 px for reading.

## Control heights

| Token | Value | Use |
| --- | --- | --- |
| `--h-sm` | 28 px | small buttons, chips-as-buttons, icon buttons, inline controls, status pills |
| `--h-md` | 32 px | default button, input, select, segmented control |
| `--h-lg` | 36 px | primary action in a hero/first-run, large fields |
| — | 26 px | the smallest chip (non-button, inside rows) |

Buttons are `height` + `padding-inline`, never a fixed width; a label with an icon adds 4 px gap and the icon is 14–16 px.

## Shell dimensions

| Part | Size | Note |
| --- | --- | --- |
| Title bar | 42 px (`--titlebar-h`) | tabs 30 px, 6 px air above/below, drag region, window controls native |
| Status bar | 28 px (`--statusbar-h`) | 11–12 px mono readout, sync pill centred |
| Sidebar | 240 px (`--sidebar-w`), resizable 200–360, collapsible to 0 in 240 ms | tree + compact pulse row; no second panel |
| Note rail | 300 px (`--rail-w`) | Graph / Relations / This note; one contextual rail |
| Reading measure | 62–70 ch body; 45–60 ch lede | never full width |

## The squircle radius scale

| Token | Value | Use |
| --- | --- | --- |
| `--r-xs` | **5 px** | tiny inline chips, kbd caps, the 4px dot track ends |
| `--r-sm` | **8 px** | inputs, small buttons, menu rows, thumbnail covers, code blocks |
| `--r-md` | **12 px** | default buttons, cards, list rows, popovers, panels, context menus |
| `--r-lg` | **18 px** | modals, sheets, the big content card, the Think bar |
| `--r-xl` | **26 px** | the first-run hero card, the Canopy stage frame, the largest floating surface |
| `--r-pill` | 999 px | status pills, filter chips, the sync pill, the segmented thumb |

Five values plus pill. Nothing in between: no 6, 10, 14, 16, 20, 22, 24 px. A smaller element inside a larger one takes a smaller radius on the same scale (a 12 px card holds an 8 px thumbnail; an 18 px modal holds 12 px rows). **The corner shape is a squircle, not a circle** — see `shapes.md` for the rule, the CSS and the fallback.

## Elevation (four steps, one family)

| Token | Value | Use |
| --- | --- | --- |
| `--shadow-soft` | `0 8px 22px -12px rgba(0,0,0,.8)` (Onyx) | chips over content, the hover card, a dropdown |
| `--shadow-card` | `0 12px 34px -18px rgba(0,0,0,.8)` | floating cards, the Explore card, menus |
| `--shadow-pop` | `0 28px 70px -24px rgba(0,0,0,.9), 0 0 0 1px rgba(255,250,240,.06)` | modals, the command palette, the first-run hero |
| glass shadow | `0 24px 56px -26px rgba(0,0,0,.9), 0 2px 10px rgba(0,0,0,.42)` | glass panels (see `material.md`) |

Day uses warm shadows (`rgba(70,55,35,…)`, see `colour.md`). **No coloured drop shadows outside the Canopy**; no glow on chrome; no shadow on flat content surfaces. A surface is raised because it is an overlay (menu, popover, modal, card over the graph), not because it looks nice.

## Focus ring (one rule)

```css
:focus-visible {
  outline: 2px solid var(--accent-hi);
  outline-offset: 2px;
  border-radius: inherit; /* the ring follows the squircle radius */
}
```

- **Never** `outline: none` without a replacement. The pre-rev-2 build had **261 missing focus rings**; the slop test counts `0 missing focus stops` as a floor.
- The ring is 2 px, offset 2 px, in `--accent-hi`; on inputs the ring is a 3 px `--accent-bloom` halo plus `border-color: var(--accent-line)`; on the accent-filled button the ring is `--ink` at 2 px offset 2 px so it is visible against the fill.
- The ring never changes the element's shape or size. `border-radius: inherit` so a pill gets a pill ring and a squircle gets a squircle ring.
- Keyboard focus is always visible; `:focus-visible` only, never on mouse click.

## Hit areas

- **Minimum 24×24 px** for every pointer target (`.tap` restores a 24 px target to a text-sized control without moving the type). Icon buttons are 28×28 (`--h-sm`) with a 16 px glyph.
- **44×44 px** for primary/touch-like targets and anything a thumb hits on a trackpad edge.
- **Never an icon-only control without a label or tooltip**; every icon button gets an accessible name and a tooltip (first after ~700 ms, then instant — `motion.md`).
- **Fitts's law** is the reason: bigger and closer is faster; edge-pinned affordances are effectively infinite-width targets. The "three-tap rule" is not the reason — it is not backed by data (NN/g) and is not in Apple's HIG.

## The layout rules the slop test enforces

| Check | Floor |
| --- | --- |
| Off-scale type sizes | 0 |
| Near-duplicate type sizes | 0 |
| Off-grid spacing values | 0 |
| Distinct radii outside the scale | 0 |
| Missing focus stops on interactive elements | 0 |
| Interactive targets under 24 px | 0 |
| Contrast failures (text < 4.5:1) | 0 |
| Horizontally overflowing screens at 1180×760 and 1440×900 | 0 |

## Where the numbers come from

- The 4/8 grid is the standard 4 px design grid; the audit's fix pass replaced 23 literals with the scale.
- Control heights 28/32/36 come from the rev-3 shell study (tabs 30 px in a 42 px title bar; 28 px status bar so 11 px mono reads as a readout).
- Radius scale 8/12/18/26 + pill was chosen in the coherence pass and shipped in the rev-3 token block; the squircle shape is `shapes.md`.
- Hit-area floor 24 px is the WCAG 2.2 "Target Size (Minimum)" floor; 44 px is the iOS convention / thumb-study optimum (Parhi et al. 2006: ~9.2 mm targets). Both are evidence-informed floors, not folklore.
- Focus ring 2 px + 2 px offset is WCAG 2.2 Focus Appearance guidance, not taste.

---

# Part 2 — RYZHE brand (`ryzhe.me`)

- **Radius: one squircle radius of 10 px** on the site's plates and cards; pills (999 px) for status pills; the mark has its own drawn geometry. No second radius.
- **Spacing:** the site uses Tailwind's 4 px scale with the same discipline (no arbitrary `p-[13px]`); sections are separated by hairline rules, not by big padding.
- **Elevation:** paper and ink are flat — nothing floats and nothing gains a shadow because it is "above" something. The only box-shadow on the site is inside the metal layer (`.hw-*`, see `material.md`), where a key has a foot and a well has a lip.
- **Focus:** the site's controls use the same `:focus-visible` ring in `--color-signal`, 2 px, offset 2 px.
- **Targets:** `.tap` restores a 24×24 px target to text-sized controls without moving the type.

---

## Counter-examples

| Don't | Do |
| --- | --- |
| `padding: 13px 18px` chosen by eye | `padding: var(--s-3) var(--s-4)` (12/16) from the scale |
| A new radius per component (6/10/14/22) | 5 / 8 / 12 / 18 / 26 + pill, squircle shape |
| A 16 px icon in a 16 px hit area | A 28 px icon button with a 16 px glyph, ≥24 px hit area, tooltip + shortcut |
| `outline: none` on focus | 2 px `--accent-hi` ring, 2 px offset, `border-radius: inherit` |
| Coloured drop shadows and glows on cards | Neutral shadow family; glow only inside the Canopy |
| `leading-6` per component | Leading owned by the size token |
| A 3 px gap between a label and its input, 40 px to the next field | 4 px label→field, 16–24 px field→field |
| Modal padding 28 px | 32 px (`--s-8`) |
| Buttons that are 44 px tall in a dense desktop toolbar | 28/32/36 px control heights; 44 px only for primary/touch-like targets |
