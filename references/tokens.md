# Tokens

The set is closed and enforced. Every colour, type size, spacing step, radius,
measure and face lives in one file, `src/app/globals.css`, and
`scripts/check-tokens.mjs` runs as the first step of `npm run build` so a value
outside the set cannot ship.

The block below is copied verbatim from the live token file of
`Ryzhie/PORTFOLIO`: the slot, type, radius and measure sections as captured at
v1.0.0 (22 Dec 2026), the page-hue and plate-ink sections re-extracted at main
`3d23f90` (24 Dec 2026). If it drifts from the site, the site is right and this
file is a bug; re-extract rather than retype.

```css
@theme inline {
  /* Surfaces and ink: one slot per job, identical in both themes. */
  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-surface);
  --color-surface-elevated: var(--bg-elevated);
  --color-hover: var(--bg-hover);
  --color-rule: var(--border-rule);
  --color-rule-strong: var(--border-strong);
  --color-ink: var(--text-ink);
  --color-ink-secondary: var(--text-secondary);
  --color-ink-muted: var(--text-muted);

  /* One accent, plus one data colour for measurements and status marks. */
  --color-accent: var(--color-signal);
  --color-accent-hover: var(--color-signal-hover);
  --color-data: var(--accent-data);

  --font-display: "Bricolage Grotesque", "Bricolage Grotesque Fallback", "Helvetica Neue", sans-serif;
  --font-sans: "Bricolage Grotesque", "Bricolage Grotesque Fallback", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "JetBrains Mono Fallback", ui-monospace, monospace;

  /* Five type sizes, two display clamps. Nothing below 12px. */
  --text-caption: 0.75rem;
  --text-caption--line-height: 1.4;
  --text-small: 0.875rem;
  --text-small--line-height: 1.55;
  --text-body: 1rem;
  --text-body--line-height: 1.65;
  --text-title: 1.25rem;
  --text-title--line-height: 1.3;
  --text-heading: 1.625rem;
  --text-heading--line-height: 1.15;
  --text-display: clamp(2.5rem, 5vw, 3.75rem);
  --text-display--line-height: 1.02;
  --text-mega: clamp(3.5rem, 13vw, 7.5rem);
  --text-mega--line-height: 0.92;

  /* One radius, drawn as a squircle. A hairline box is not a pill. */
  --radius-card: 10px;

  /* Measures. */
  --container-page: 1180px;
  --container-rail: 820px;
  --container-measure: 62ch;
  --container-brief: 44ch;
}

/* ── RYZHE · instrument dark ─────────────────────────────── */
:root,
[data-theme="dark"] {
  --bg-canvas: #07070A;
  --bg-surface: #12121A;
  --bg-elevated: #1C1C24;
  --bg-hover: #1E1E27;
  --border-rule: #2A2A34;
  --border-strong: #3D3D4A;
  --text-ink: #F2F1ED;
  --text-secondary: #C9C8C1;
  --text-muted: #A5A4AE;
  --color-signal: #8A7CD8;
  --color-signal-hover: #9C8FE6;
  --accent-data: #4BA3C3;
  --text-on-signal: #0B0A12;
  --spotlight-rgb: 138, 124, 216;
}

/* ── Archive paper ───────────────────────────────────────── */
[data-theme="paper"] {
  --bg-canvas: #F6F5F1;
  --bg-surface: #F4F3EE;
  --bg-elevated: #EDEBE4;
  --bg-hover: #E4E2D9;
  --border-rule: #D5D3C9;
  --border-strong: #B4B2A6;
  --text-ink: #12120F;
  --text-secondary: #46453F;
  --text-muted: #5F5E56;
  --color-signal: #4A3D8F;
  --color-signal-hover: #3B3173;
  --accent-data: #26657A;
  --text-on-signal: #FBFAF7;
  --spotlight-rgb: 74, 61, 143;
}

/* ── page hues and plate inks ────────────────────────────────────────────────
   Every route carries its own hue inside one system. The neutrals, the type
   scale, the radius and the spacing do not change; what changes is the page's
   accent, used for that page's interactive states, its rules, its artefacts
   and its section marks. Each value is a desaturated ink that clears 4.5:1 on
   every surface of its theme — `npm run check:contrast` measures every route
   in both themes and fails on a hue that does not, so these are measured
   rather than chosen by eye.

   This is the only place a page colour is written. A route selects one with
   `data-page` (see below) and components read `--page-hue`; nothing hardcodes
   a page colour. The global accent stays the identity colour on every route:
   the mark, the focus ring and the primary action are `--color-signal`. */
:root,
[data-theme="dark"] {
  /* The home takes the fold's blue family — the cobalt of the moodboard and the
     blue the art throws — rather than the identity violet, so the page's line
     and the plate's ink sit in one family. The accent and the data colour are
     separate tokens and stay where they are. */
  --hue-home: #4C8DFF; /* cobalt — held to 5.17:1 on near-black */
  --hue-about: #AB7E4E; /* ochre */
  --hue-projects: #3D92A4; /* cyan */
  --hue-explorations: var(--color-signal); /* violet — the identity accent, picked from the existing token palette */
  --hue-gallery: #B37877; /* rose — the value the writing page held */
  --hue-journey: #7C889B; /* slate — the value the profile page held */
  --hue-socials: #7686C6; /* blue — the value the card route held */

  /* The plate's ink: the same seven, travelled 76% toward the text ink. That
     is the shallowest mix that keeps every hue above 4.5:1 on the plate with
     margin — the grain layer costs about 0.6 of the ratio, so a mix that only
     just clears on the token plate does not clear on the painted one. Change a
     hue and its plate ink has to be re-derived by the same rule (the mix,
     rounded to hex); `npm run check:contrast` measures every one against its
     own plate and fails if it does not clear.
     Literal rather than a `color-mix` because the painted-contrast harness
     reads the computed colour, and a mix computes to `oklab()`, which its
     rgb() parser cannot read — a token the gate cannot measure is not a
     verified token. */
  --plate-ink-home: #75A7FD;
  --plate-ink-about: #BC9974;
  --plate-ink-projects: #6EA9B5;
  --plate-ink-explorations: #A198DF;
  --plate-ink-gallery: #C39492;
  --plate-ink-journey: #97A0AE;
  --plate-ink-socials: #929FD0;
}

[data-theme="paper"] {
  --hue-home: #1E4FA8; /* the same blue, deepened to hold 5.91:1 on paper */
  --hue-about: #7C5E3E;
  --hue-projects: #376B77;
  --hue-explorations: var(--color-signal);
  --hue-gallery: #825958;
  --hue-journey: #5A6474;
  --hue-socials: #43548A;

  /* The plate's ink, deepened for paper — see the dark theme's note. */
  --plate-ink-home: #1D4080;
  --plate-ink-about: #604A32;
  --plate-ink-projects: #2F545C;
  --plate-ink-explorations: #3B336E;
  --plate-ink-gallery: #654745;
  --plate-ink-journey: #474F59;
  --plate-ink-socials: #36436A;
}

/* The one slot components read. Registered so the value is a colour the
   cascade can interpolate: the shell sets `data-page` from the pathname just
   after hydration, and a 240ms settle is a page arriving in its own colour
   rather than a frame that flips. The initial value is the global accent, so
   a route with no hue of its own — the 404, `/gate` — is still RYZHE. */
@property --page-hue {
  syntax: "<color>";
  inherits: true;
  initial-value: #8A7CD8;
}

:root {
  --page-hue: var(--color-signal);
  transition: --page-hue 240ms var(--ease-out);
}

/* One rule per route. A route wrapper may carry `data-page` itself — that is
   what makes the hue server-rendered — and the shell otherwise sets it on the
   document element for the route it is showing. */
[data-page="home"] { --page-hue: var(--hue-home); --page-ink-plate: var(--plate-ink-home); }
/* On the document root the home's hue has to outrank the theme's own
   `:root` declaration, which sets the accent: same specificity would leave the
   paper theme showing the violet on the root while the page's own wrapper read
   the cyan. One element selector settles it in both themes. */
html[data-page="home"] { --page-hue: var(--hue-home); --page-ink-plate: var(--plate-ink-home); }
[data-page="about"] { --page-hue: var(--hue-about); --page-ink-plate: var(--plate-ink-about); }
[data-page="projects"] { --page-hue: var(--hue-projects); --page-ink-plate: var(--plate-ink-projects); }
[data-page="explorations"] { --page-hue: var(--hue-explorations); --page-ink-plate: var(--plate-ink-explorations); }
[data-page="gallery"] { --page-hue: var(--hue-gallery); --page-ink-plate: var(--plate-ink-gallery); }
[data-page="journey"] { --page-hue: var(--hue-journey); --page-ink-plate: var(--plate-ink-journey); }
[data-page="socials"] { --page-hue: var(--hue-socials); --page-ink-plate: var(--plate-ink-socials); }
/* Socials sits in its own route group, so — like the card route before it —
   the page puts its hue on the document root with `:has`, and a scan that
   reads only the root still sees the page's colour. */
html:has([data-page="socials"]) { --page-hue: var(--hue-socials); --page-ink-plate: var(--plate-ink-socials); }

/* Two values derived from the hue, declared wherever the hue is, so a wrapper
   that selects a page gets all three and no component has to mix its own.
   `--page-hue-hover` travels toward the ink, so it deepens on paper and
   brightens on near-black: both directions gain contrast, neither loses it.
   `--page-rule` is a hairline the page can tint without becoming a brand. */
:root,
[data-page] {
  --page-hue-hover: color-mix(in oklab, var(--page-hue) 76%, var(--text-ink));
  --page-rule: color-mix(in oklab, var(--page-hue) 42%, var(--border-rule));
}

/* ── the page-colour API ─────────────────────────────────────────────────────
   The only way a page colour reaches a component. Each is one property, and
   each exists because a page needed it: a word the page measures, a filled
   mark, a drawn line, a native control's accent, a tinted hairline, a border
   at full strength, a section's opening rule, and the interactive states.
   Named without a Tailwind colour prefix on purpose — the palette check stays
   closed, and a page colour can only arrive through `--page-hue`. */
.page-ink { color: var(--page-hue); }
.page-mark { background-color: var(--page-hue); }
.page-stroke { stroke: var(--page-hue); }
.page-accent { accent-color: var(--page-hue); }
.page-rule { border-color: var(--page-rule); }
.page-edge { border-color: var(--page-hue); }
.page-underline { height: 2px; background-color: var(--page-hue); }
.page-chip { background-color: var(--page-hue); color: var(--text-on-signal); }

/* A section opens on the page's own rule. The neutral hairline it replaces
   said only that something ended; four pixels of the page's ink at full
   strength says whose page this is, at the one place the eye already stops. */
.page-section { border-top: 4px solid var(--page-hue); }

/* Interactive states. `--page-hue-hover` travels toward the ink, so a hover
   gains contrast in both themes instead of losing it. */
.page-ink-hover:hover { color: var(--page-hue-hover); }
.page-edge-hover:hover { border-color: var(--page-hue); }

/* A row that answers as one object: the whole row is the target, so its hover
   state is driven by the row and not by the words inside it. */
.page-row:hover .page-row-ink { color: var(--page-hue-hover); }
.page-row:hover { border-color: var(--page-hue); }

/* The ruled lines of a register, tinted rather than neutral. */
.page-divide > * { border-color: var(--page-rule); }

/* ── Record paper ────────────────────────────────────────────
   A scanned document holds its own light: the record card and the certificate
   plates are the same paper in both themes, because print does not change
   colour when the screen does. The values are this file's paper theme neutrals,
   so no colour enters the set here. */
:root,
[data-theme="dark"],
[data-theme="paper"] {
  --doc-paper: #F6F5F1;
  --doc-tint: #EDEBE4;
  --doc-ink: #12120F;
  --doc-muted: #5F5E56;
}
```

## Why the set is closed

The first full pass of the site had 16 type sizes, three radii, five accents, ten
white alphas and an ad-hoc set of near-blacks: **513 off-scale values across 30
files**. Every one of them was reasonable alone; together they made a page where
no two values were related, which is the visual signature of machine-made design.
The fix was not a better palette but a short list plus a program that checks it.
See `decisions.md` §0001.

## The budgets

| Budget | Value |
| --- | --- |
| type sizes | 5 (12 / 14 / 16 / 20 / 26 px) + 2 display clamps |
| spacing steps | 6 (4 / 8 / 16 / 32 / 64 / 128 px) |
| radius | 1 (10 px, drawn as a squircle) |
| colour slots | 12 per theme (9 neutrals, one accent, one accent-hover, one data), the annotation ink `--annot` beside them (MARGINALIA), 7 page hues + 7 plate inks |
| faces | 2 (Bricolage Grotesque, JetBrains Mono) |
| measures | 4 (page 1180, rail 820, measure 62ch, brief 44ch) |

## What the checker cannot see

A checker sees what it parses. These blind spots are where drift returns, so they
are held in review, not in the script:

- Co-located CSS: a `font-size` declaration fails, but `padding: 13px` passes.
- Props and inline styles: `<StatusMark size={13} />` sails through.
- Prose: banned chrome expressed as text ("The record · Harrow, London") is not
  regex-shaped.
- Intent: `text-data` on a heading passes and still breaks the rule that the data
  colour is for measurements.

## Measured contrast (the real numbers)

`npm run check:contrast` reads the token file and computes WCAG 2.1 relative
luminance for every ink against every surface, both themes. The floor is 4.5:1;
the worst pair on the site is dark accent on hover at 4.69:1.

```
DARK                          canvas   surface  elevated     hover
ink                            17.80     16.48     14.97     14.63
secondary                      11.99     11.10     10.09      9.85
muted                           8.16      7.56      6.87      6.71
accent                          5.71      5.28      4.80      4.69
accent-hover                    7.17      6.64      6.03      5.89
data                            7.02      6.50      5.90      5.77
annot                           8.03      7.43      6.75      6.60
on-accent 5.58   on-ink 17.80

PAPER                         canvas   surface  elevated     hover
ink                            17.20     16.89     15.73     14.46
secondary                       8.82      8.66      8.06      7.41
muted                           5.97      5.87      5.46      5.02
accent                          8.17      8.03      7.47      6.87
accent-hover                   10.28     10.09      9.40      8.64
data                            5.97      5.86      5.46      5.02
annot                           7.15      7.02      6.54      6.01
on-accent 8.54   on-ink 17.20
```

(`annot` is the MARGINALIA annotation ink `--annot`, PR Ryzhie/PORTFOLIO#17 —
see `colour.md`.)

## Surfaces and inks are opaque

There are no alpha modifiers (`bg-canvas/85`, `text-ink-muted/70`), no tinted
near-blacks and no second accent. Translucency was how the first version got
eleven shades of dark, each of which changed the contrast of the text on it and
none of which was checkable. The one exception is the metal layer (`material.md`),
whose specular white and shade black are light and shadow at fixed low alpha, not
palette entries.

## Changing the set

The set is closed, not frozen. To change it: name the job the current set cannot
do, try to do it with an existing slot, and only then add the slot to
`globals.css` in both themes and to this table in the same commit; run
`check:contrast` for a new colour and `check:tokens` for everything else. Expect
the change to be read as a cost, because every value is one more thing a person
has to hold in their head.
