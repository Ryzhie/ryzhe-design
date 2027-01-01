# Decisions

Architecture decisions, each one paragraph. The first four are the recorded ADRs
(`docs/decisions/` in `Ryzhie/PORTFOLIO`); the rest were added after the token set
closed and follow the same form.

## 0001 — The token set is closed

The first build had 16 type sizes, three radii, five accents, ten white alphas and
an ad-hoc set of near-blacks — **513 off-scale values across 30 files**. Every one
was reasonable alone; together they made a page where no two values were related,
the visual signature of machine-made design. A documented scale had already been
tried and had drifted, because a scale with no check survives only as long as
everyone remembers it. So the set is closed and enforced: five type sizes with
their line heights, two display clamps, six spacing steps, one radius, four
measures, two faces and twelve colour slots per theme, all in `globals.css`, with
`check-tokens.mjs` as the first step of `npm run build`. Tailwind's `--text-*`,
`--radius-*` and `--container-*` namespaces are cleared so library defaults are
unreachable. The cost is real (a 13px label now means changing the system for
everyone), but the friction is the feature. Caveat: a checker sees only what it
parses, so co-located CSS, numeric props, prose and intent still need review.

## 0002 — Replacing four library components with our own

The interaction layer was chosen from a component library's demo videos, and all
four broke on a prerendered site in ways a video cannot show: `WarmTooltip` read
`window.innerWidth` at render and crashed SSR; `CountUp` server-rendered `0.000s`
where the cube record belongs, then counted up after hydration (a false number on
an evidence-first page); `SplitText` server-rendered the article `h1` as
`visibility: hidden` at 50.4 KB gzipped; `Noise` ran a permanent rAF loop. All four
were replaced with markup and CSS that keep the content in the HTML — a tooltip
that is always in the document, the number printed with `tabular-nums`, a
build-time word-stagger heading, a static grain overlay — and the measurement is
now a precondition for adopting any component (SSR render, bundle size,
reduced-motion behaviour, ARIA role).

## 0003 — Evidence first, and what it forbids

A portfolio's usual job is to make the author look as impressive as possible, and
Rishi starts things without always finishing them, so the usual conventions would
manufacture an impressive version of him that the first follow-up question would
expose. Every claim sits at the level it reached and the data structure enforces
it: projects carry a status (completed, ongoing, experimental, planned) rendered
as a drawn mark plus the word; a record is eight parts with empty parts stating
what they wait for rather than being filled; the evidence slot is always rendered
and says "Awaiting evidence" when empty; skills are levelled by use (Practised,
Familiar, Exploring) with the evidence sentence on the card; numbers are printed,
never counted up. This has already killed a personal-best date that exists in no
source, a claim about languages, and a publishable-looking write-up of an
unfinished project. The cost is that the site is thinner than a portfolio, and
honesty is an ongoing edit cost, not a one-time pass.

## 0004 — Halftone and dither as the visual language

A dark typographic site with no photographs reads flat, but the obvious fixes were
all wrong here: a stock photograph is a lie, a gradient mesh is the generated
default, illustrations would have to be invented, and anything built on a dark
assumption fights the paper theme. Two procedural print processes, both driven by
the pointer, replaced them: **dither** for the field (an interference image
screened to ink and paper, resolving toward the real image near the pointer, one
`ogl` shader reading tokens so the plate inverts with the theme), and **halftone**
for documents (a mono round-dot screen swelling to the real scan under the cursor
or tap). The treatments are exclusive per element; a third would be a second
visual system. Cost: WebGL is now load-bearing for the visual weight, and the
hero's source image is the largest asset on the site.

## 0005 — Per-page colour (added)

Every route carries its own hue inside one system: the neutrals, type, radius and
spacing do not change, only the page's accent, used for its interactive states,
rules, artefacts and section marks. The hue is declared once as `--hue-<route>`,
selected by `data-page`, and read everywhere as `--page-hue` through a registered
`@property` so a page arrives in its colour over 240ms rather than flipping. Each
hue is a desaturated ink that clears 4.5:1 against every surface of its theme;
`check:contrast` measures all seven routes in both themes, so the hues are
measured rather than chosen by eye. The global accent stays the identity colour
on every route; page hues are local and never quiet (a hue at low alpha over
near-black loses its chroma). Each route also carries a plate ink — the hue
travelled toward the text ink, selected in the same `[data-page]` rule and read
only through `--page-ink-plate` (see `colour.md`).

## 0006 — The one radius became a 10px squircle (added)

The single radius moved from 2px to 10px and is drawn with the native
`corner-shape: squircle`. 2px read as pointy, 6px was still too close to a
hairline box, 10px is the first step that reads as a soft continuous corner on
both a 1180px page and a 360px phone without turning a 32px control into a pill.
The rule that produced 2px still holds — a hairline box is not a pill — and the
token stays one (`--radius-card`); `check:tokens` also rejects a literal
`border-radius` outside the token file, with the cursor dot (`50%`) and slider
thumb (`1px`) as the only named exceptions. Native property over SVG mask because
it keeps borders, focus rings and shadows intact; unsupported browsers degrade to
a circular 10px arc.

## 0007 — The control face is metal (added)

Rishi sent eight hardware references and said the site needed elements that read
as revamped without everything becoming hardware. The closed set had one surface
language — flat paper, hairline rules, no shadow — right for reading routes and
wrong for controls, which looked like boxes drawn on the page. The set gains one
**material**, not one colour: `.hw-panel`, `.hw-well`, `.hw-key`, `.hw-grille`,
`.hw-led`, `.hw-dial`, `.hw-slot`, all built from existing neutrals, with a
specular white and a shade black at fixed low alpha because light and shade are
not palette entries. `check:tokens` is unchanged. The constraint that keeps it a
material rather than a theme is intent: metal only for something operated by hand,
or a plate that holds such controls; type, portrait, essay and record paper stay
paper. (Authored on `swarm/material`, PROT-73; verify merge status.)

## 0008 — The paper accent stays `#4A3D8F`; the brighter mass is recorded, not adopted (added; measured-alternate-not-adopted)

A brighter paper mass, `#5B4CA8`, was measured against the locked `#4A3D8F` with
the same WCAG 2.1 method that reproduces this bible's published table (council
`pick.md` §A2, 24 December 2026; PROT-192's independent measurements agree to
the hundredth). The candidate is viable — 6.32/6.21/5.78/5.32:1 on
canvas/surface/elevated/hover, and 6.61:1 for on-signal text — so it passes
every paper floor, but it is measurably weaker on every paper surface (worst
pair 5.32 vs 6.87) and names no job the locked value cannot do. The bible's own
rule decides it: the paper accent is deliberately darker to reach contrast, and
the two theme values are one slot with two measured answers. **Decision: keep
`#4A3D8F`.** `#5B4CA8` stands as the measured brighter-mass alternate; the
recommendation and its numbers are recorded here so the question stays answered
without being re-opened. No build change was made or proposed — this is a
ratification record, not an amendment.

---

# Aswattha decisions (0009–0017)

## 0009 — Night is neutral black, not purple-black: Onyx default, Ink option

The first build's night was `#07070c` with an indigo/sky/violet aurora wash — Rishi: *"the grey font colour at places really looks nasty… keep it black rather than purply."* Night becomes **Onyx** (`#050505` / `#0b0b0b` / `#121212`, neutral warm-edged glass) as the default, with **Ink** (`#0f0f0e` / `#151514` / `#1c1c1a`, soft charcoal) as an option persisted in settings (`data-night="onyx" | "ink"`). The aurora is deleted; coloured glow shadows are stripped from chrome (they survive only in the Canopy). Inks become warm-neutral (`#f4f1eb` … `#8f897d`).

## 0010 — Day is warm paper, not cold blue-white

Day moves from `#F1F5FB` / `#E9EEF7` to `#f5f1e8` / `#f8f5ee` / `#fffdf8`, with warm brown-grey inks, warm shadows, warm-tinted glass and gentle grain (`--grain-op .035`). Rishi: *"for light mode don't keep it completely white, keep it on a off whitish or slightly paper like feel… it should feel rich."* Day role hues are darkened to clear 4.5:1 (5.13–6.79:1); `--faint` rises from 2.71:1 to 5.47:1.

## 0011 — Six hue accents, one accent at a time; role hues are semantic only

Accent presets: indigo (default), sky, violet, amber, **emerald**, **rose**; each rewrites `--accent`, `--accent-hi`, `--accent-soft`, `--accent-line`, `--accent-glow`, `--accent-bloom` on the neutral base. Role hues (sky, green, amber, violet, rose, emerald, teal) never appear on buttons, tabs, borders or backgrounds without data meaning. The 12-hue Charm wheel is data only. `prefers-contrast: more` lifts muted inks and edges; `prefers-reduced-transparency` falls glass back to opaque.

## 0012 — The interface is Figtree + Source Serif 4; Inter is banned

Inter was 70–85% of visible text and the loudest "unchosen default" tell. **Figtree** (variable 300–900, roman + italic, SIL OFL) takes the interface chrome and display headings — 900 for display (40 px, −.035em), 700 for headings and titles, 500–600 for labels, buttons and tabs. **Source Serif 4** (variable 200–900 roman + italic, opsz 8–60, SIL OFL) takes reading and writing text: note body 16/1.6, note-stream and document headings 700 with zero tracking, the reader 20 px, the history reading pane, the publish preview, book descriptions / highlights / annotations, lexicon glosses, board cards, and the composers. Basteleur keeps the wordmark, poster moments and blockquotes; JetBrains Mono keeps instruments (code, kbd, status, numerals). One 8-token scale: display 40 / title 28 / heading 20 / body 16 / small 14 / meta 12 / label 11.5 / mono 12. Tracking is derived from the size token (display −.03 to −.035, title −.022 to −.032, heading −.015, body / small / meta / label 0). Minimum 11.5 px; raw px sizes and the old \`--fs-*\` tokens were removed.

## 0013 — One squircle shape and one radius scale

Every rounded corner is a squircle (`corner-shape: squircle`, superellipse n ≈ 5) with `border-radius` from one scale (5 / 8 / 12 / 18 / 26 + pill); pills stay round. The app icon is the n = 5 superellipse SVG path (100 px inset at 1024). The fallback is a plain rounded corner — no JS shim, no clip-path on scrolling panels. Rishi: *"PLEASE USE SQUIRCLES…"*. Evidence: curvature preference modest; squircle-vs-rounded advantage untested — brand craft, not science.

## 0014 — Glass on the functional layer only

Translucent glass (tint + blur 22 px + saturate + rim + inset top highlight + noise) is for chrome: title bar, sidebar, status bar, menus, popovers, palette, hover card, modal frames. Content (note body, editor, source reader, settings panels) is opaque `--panel-solid`. Four strengths: off / subtle / regular / strong; one per layer. Glow only in the Canopy. No aurora, no wash blobs, no glassmorphic cards on the canvas.

## 0015 — One easing, four durations, and know what not to animate

`--ease: cubic-bezier(.22,1,.36,1)` and `--ease-move`; durations 120 / 180 / 240 / 400 ms. Menus animate from the trigger; tooltips first after ~700 ms then instant; safe triangle + hover intent; rubber-band 40 px at 0.3 resistance, 460 ms spring-back; no animation on keyboard actions or high-frequency surfaces; idle = zero frames; reduced motion removes travel, keeps information.

## 0016 — Block forms, not sigils; inference over administration

Blocks have eleven visual forms (Claim, Question, Definition, Evidence, Contrast, Fleeting, Aside, Step, Branch, Plain, Heading); the kind is inferred from the sentence as you type with a one-tap picker (`K`); flow connectors and margin chips show what a block connects to; sources render in their real formats (PDF/EPUB/image/audio) with locators and dynamic annotations; relations are a living strip + one-motion relate flow + inline shorthand. This is Design Laws 1 and 7 made concrete.

## 0017 — The dark-pattern line is a ship-blocker; no PBL

No infinite scroll, autoplay, variable rewards, loot boxes, loss-framed streaks or progress, guilt/confirmshaming copy, fake urgency, default-on notifications or telemetry, roach motel, forced classification, playing by appointment, points/badges/leaderboards/XP for thinking. If a technique would make the person feel used if it were explained, it does not ship. Growth is competence feedback on real work; the EU Digital Fairness Act proposal (COM(2026) 1100, Nov 2026) names several of these as "addictive design".
