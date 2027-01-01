# The design record — what was decided, and why

This is the readable record of the design conversation behind RYZHE: Rishi's
own design statements and corrections, the rulings that followed, and the
reason each ruling gives. The full text of every ruling lives in the design
council's working files (`council/design/*.md` on the build machine); this
document carries the statements and the rulings so a future reader does not
have to reconstruct them from thread logs.

- **His words are quoted verbatim**, spelling as sent.
- Each ruling states what it rules and why; where a reason is the crew's
  judgement rather than something recorded in his words or a measurement, it is
  marked *(judgement)*.
- Sources: `council/design/direction-v3.md` (the law plus amendments A1–A14),
  `council/design/site-wide-thesis.md`, `route-language.md`, `rubric.md`,
  `motion-character.md`, `production-rulings.md`, `history-distillation.md`,
  `v1.1.0-amendments.md`, `pick.md`, `plate-ink-ruling.md`,
  `desktop-composition-ruling.md`; `council/DICTATOR-NOTES.md` (the 11:18 brief
  verbatim); thread reports PROT-2 (22 Dec), PROT-172 (24 Dec, the Captain
  thread), PROT-182 (THE AESTHETE).
- The picture side of the record is `brand/references/moodboard.html`; the
  per-image catalogue (name, what it is, he said, took, rejected) is in
  `references/references.md`. The source boards of the earlier site version are
  `instrument/moodboard.html`, `marginalia/moodboard.html`,
  `presswork/moodboard.html`.

## 1. The direction, in his words

On 24 December at 11:18 Rishi gave the verdict that replaced all earlier rulings:

> **Instrumental editorial archive** — quiet, precise, physical, slightly
> strange. NEVER COMBINE old+new systems. BANNED: glass pills, rounded capsules,
> strong purple bloom, red/orange accents, random shadows, multiple radii,
> floating controls everywhere, decorative cursor effects.

From the same brief:

> **THREE MATERIALS ONLY:** Ground (page bg, quiet texture, NO border) / Plate
> (content blocks, one hairline border, NO large shadow) / Instrument (controls,
> status, interactive; bevel/inset/pressed allowed). No element >1 material
> treatment.

> **HERO STRUCTURE:** identity label / wordmark / one precise sentence / portrait
> field / two doors (Explore the work, Read the record) / featured KRYPT//ON. NO
> 3rd-4th CTA. Portrait = material anchor, subtle dither response, no visible rect
> container.

> **DOCK:** single small instrument trigger, one label, no theme switch beside
> it, no permanently exposed controls, safe-area aware, opens on request — a
> physical control at the desk's edge, not a floating toolbar.

> **SKELETON LABELS NEVER SHIP:** … real content OR honest empty state
> ("Reserved — This shelf will appear when there is something real to file.") OR
> nothing.

> **PAGE GRAMMAR** (3 patterns, variety from content+hue not structure): ARCHIVE
> / RECORD / DETAIL.

> **FINAL: more authored not more decorated.**

The brief also fixes the token law (`10px squircle (one radius)`, no pills, five
text sizes + display, Anybody display / Bricolage Grotesque text / JetBrains
Mono data / Fraunces emphasis, spacing `4/8/16/32/64/128`, widths
`1180/820/62ch/44ch`, one accent per route, one data colour, one annotation
colour) and the flagship `/projects/krypt-on` structure.

### His statements and corrections, in order

| When | His words (verbatim, abridged) | What followed |
| --- | --- | --- |
| 22 Dec 09:43 | "everything is too pointy, introduce squircle edges...." | One 10px squircle radius; the single-radius rule |
| 22 Dec 12:32 | "make the buttons, navbars and everything look and feel more tactile, it should feel like a … this … then some feel like this … the subtlety … and WHOA!!! … the soft brushed aluminium feel … (NOT EVREYTHING THE CURRENT DESIGN IS GOOD WE JUST NEED SOME ELEMENTS WHICH MAKE IT LOOK BETTER AND REVAMPED…)" | The eight hardware references; the `.hw-*` material vocabulary (`material.md`, `decisions.md` §0005), later hardened by A5 |
| 22 Dec 12:39 | "add slight gradient clouds like these … the gradients should be grainy and ditherey … it should be really subtle … shouldnt feel flashy … these should match with the page's colour theme" | Grainy dithered cloud in the page's own hue — the fold gradient |
| 22 Dec 12:52 | "change the fonts for RYZHE to something like this … don't copy the entire thing … preserve some of the angular feel, but dont make it similar to the GTA font … make it unique" | The display-face brief; the GTA alphabet rejected; Anybody later chosen under the four-face law |
| 22 Dec 12:59 | "make the guitar someting like this etc" | The pale-yellow guitar reference (`brand/references/pale-yellow-guitar.png`) |
| 22 Dec 18:54 | "in order to add more life to it…" with the hand-drawn "OVERALL LAYOUT" sketch | The route structure: one spine of five routes with the complete map in the footer (`brand/references/language/layout-sketch-overall-layout.jpg`) |
| 23 Dec 22:06 | "CRATE A GODDAMN MOODBOARD AND WORK WITH THIS!!!!! VISUAL FUCKING HIERARCHY!!!!!" — 42 pictures | The 42-reference board (`moodboard.md`): blue is the ground, halftone is the image language, editorial grid, paper and ink, glass and transparency, type is structure |
| 23 Dec 22:06 | "there should be the dithers which should be dots/balls not pixels and it should be Blue (matching with the background colours)" | The blue dot-ball portrait face; the violet-bloom gate (0.5% threshold) |
| 24 Dec 09:47 | "the dithering is STRAIGHTUP BAD!!!!! … the RISHI that is written is also not god the underlying thing is not centred and adjusted to the percieved centre rather than the actual mathematical centre … in the first frame it should only be hte dithered thing and the Name and the 2 intro lines … how do I change the theme of the thing" | The first-frame law; optical centring (measured painted centroid); the dither rework; the dock law's theme control |
| 24 Dec 09:51 | "and instead of it being CAPITAL make it Rishi Patel" | The wordmark settles as "Rishi Patel" (A9), superseding the RYZHE–RISHI pair |
| 24 Dec 11:18 | the full aesthetic verdict (above) | direction-v3: the law of record |
| 24 Dec 11:29–11:35 | CRT lens, ILIAD plate, A-34 dossier, LED bulbs, toy console, translucent keyboard | A1–A5 |
| 24 Dec 11:44 | "for the main interface layout it shoud be somethin like this … but not too crowded … the overall structure should be formed from a tree structure like feel … want this level of depth and effects" — seven plates | A6 |
| 24 Dec 11:50–11:52 | "use this in order to get some elements… nothing is absolutely brilliant at stuff" (Kenobi Nothing pack); "this website is a combination of my zettlekasten + zibaldone" | A6b; the slip-box preface to A6 |
| 24 Dec 11:53–11:54 | "something fucking like this!!!!! but with our visual language… preserve the 3d things…" / "this goes into the library section under gallery" | A7: the 3D library shelf under `/gallery` |
| 24 Dec 12:03 | "Use this." — the TEIN UX Engine | A8: the method layer, with the law guard |
| 24 Dec 12:54 | "analyse YEARS OF DESIGN UI AND UX ITERATION AND THEN GIVE ME THE BEST OUTCOME EVER IN MY STYLE!!!" | A12: the history distillation and its provenance |
| 24 Dec 12:59 | "also use fucking PAPER mcp for design and stuff!!!!" | Paper MCP as the design-surface medium (pending on the device) |
| 24 Dec 17:09 | "the homepage is shit, make it better…." | PROT-250's diagnosis and A14 (density frame, first frame held, tree-marker floor, column span) |

## 2. The law: direction-v3 and its amendments

**Direction v3 (24 Dec, 11:22).** The reconciliation of Rishi's 11:18 verdict with
the night's rulings, "where his words conflict with any earlier ruling of mine,
his wins". Five parts:

- **The dock law** (§1): the SquishSwitch comes out of the permanently exposed
  rails; the theme control lives inside the dock, opened on request, one small
  instrument trigger, one label, safe-area aware. *Why:* a permanently visible
  toolbar is the "floating controls" he banned; "the site's preferences live
  here, and only here."
- **Hero spec** (§2): identity label above the wordmark; the wordmark; one
  precise sentence; the portrait as a material anchor with no visible
  rectangular container; the two doors named "Explore the work" and "Read the
  record"; the featured slot on KRYPT//ON; no third or fourth CTA. *Why:* his
  structure verbatim; the plate's rectangular container read as a frame.
- **The three-materials law** (§3): Ground (page background, quiet texture, no
  border, no shadow, no radius) / Plate (content read, exactly one hairline
  border, one radius, no glass fill, no specular) / Instrument (operated or
  carries status; bevel/inset/pressed allowed). No element carries more than
  one treatment; the banned list is an automatic fail. *Why:* his law; it is
  the 1980 Lisa Standards' ground/plate/instrument split (A12).
- **The page-pattern law** (§4): ARCHIVE (route label → title → one-sentence
  purpose → index register → entries → empty state → related), RECORD,
  DETAIL; variety comes from content and hue, never from structure. *Why:*
  three patterns cover every route; "more authored not more decorated."
- **Token law + audit** (§5): the closed set; four faces (Anybody, Bricolage
  Grotesque, JetBrains Mono, Fraunces — his four-face law supersedes the
  bible's two-face rule); `--glass-*` removed; TargetCursor ruled out;
  skeleton-label ban scoped to labels; the seam/page-turn shadow removed.
  *Why:* the measured audit against the head; his ban list outranks a
  component comment.

**A1 — Focus gradient (11:35; CRT reference, 11:29).** A static CSS
progressive-blur lens over the ground: a sharp centre band sized to the content
column, soft blur toward the edges, a static monochrome glimmer in the ground —
a ground-depth effect, not a material. Full lens only where nothing scrolls
beneath it (fixed surfaces); scrolling pages and phones get a zero-cost
vignette. *Why:* Rishi's "fonts slightly blurred … middle focused … slightly
glimmery"; the glass ban kills translucent panes, not the ground's depth of
field.

**A2 — Littered art (11:35).** Fragments of the archive's own material
(feathered dither patches, 1px ink lines, caption-size marginal labels, halftone
scraps, glyph fields — never invented content) in the Ground, sparse at the
centre and denser at the edges; scroll-scrubbed through one shared rAF writer,
never time-based; zero rAF at idle; never behind reading text. Blue derives from
`--hue-home` (paper derives its own hue). *Why:* his "patches or areas of
littered art which is animated"; the idle-zero law stands, so motion is tied
to his scroll.

**A3 — Type-in-plate and the blue anchor (11:35; ILIAD plate).** Type sits in
the plate; dither unifies type, art and ground; the marginal labels are the
MARGINALIA grammar; blue is the hero mood in dark, paper derives its own
family. *Why:* the ILIAD reference is the site's own system at full commitment.

**A3 (dossier, 11:38; SUBJECT A-34).** Corner brackets + hairline + tick is the
frame of record for Plates and Instruments; the dossier table grammar
(small-caps labels, ruled rows, mono values) for evidence surfaces; evidence
images live as dithered strips inside plates; readouts stay instrument-only.
*Why:* the reference is already the site's grammar — register rows, mono data
tables, bracket frames, evidence-in-plates.

**A4 — Bulb text (11:38; LED reference, 11:32).** The hero wordmark is the one
bulb-text surface; body prose never. Static per-bulb brightness variance
(server-rendered seeds) is the base truth; a subtle scroll-scrubbed field
intensity rides on top; no hover wave; the same blue family; density halves at
390; a legibility floor. *Why:* his scope words "some of the text"; static
variance satisfies "shimmer individually" at zero animation cost.

**A5 — Tactile Instrument (11:42; toy console + HNU PHY keyboard).** Buttons
get full physical depth on Instruments (chunkier bevels, 1–2px press travel,
inset line — depth through edges and travel, never floating shadows).
Translucency is ruled inside the law where real structure sits behind it (the
keycap model: frosted cap over a drawn switch, LED glow behind translucency for
indicators; no backdrop-filter anywhere). The dock trigger is a knurled knob or
toggle in a recessed well; embossed grille and dot-matrix legends are
instrument-only textures. Colour stays ours. *Why:* his words "look at the
shape and depth of the buttons (along with the translucent retro device effect
we need to get that into our design…) dont copy the colour"; the test is that
translucency needs real structure behind it and belongs to an object a hand can
meet.

**A6 — Main interface composition and depth (12:00; seven plates).** The site
is an instrumental Zettelkasten + Zibaldone: the tree is the slip-box made
visible. Square node markers in the page hue at grid intersections, 1px
connective hairlines, section blocks branching from nodes; tree at page and
navigation level; Zettel addresses in mono (real addresses only); the Zibaldone
gathering is varied entries on one plate. Density ceiling 40–50% of the
composition area with at most three clusters per viewport; cluster widths vary.
The data-poster grammar (register labels, node squares, hairlines, scatter
fields, grid blocks, charts, dials, brackets, dot-matrix fragments) maps each
element to a material. The depth level is adopted, not the style: a named
elevation scale (`--elev-1..3`), inset wells, one instrument depth vocabulary
split by size class (small = machined bevel, large = soft depth), radius stays
the 10px squircle. The first-frame law and the zero-lag gate survive. *Why:*
his "the overall structure should be formed from a tree structure like feel",
"but not too crowded", "want this level of depth and effects"; the tree
encodes real structure, so "more authored, not more decorated" passes.

**A6b — Nothing element source (12:00).** The Kenobi "Nothing" design pack is
an element source: take dot-matrix legends, LED state indicators, dot-grid
instrumentation, monochrome-plus-one-accent discipline, transparent internals
showing real structure. Refuse its rounded-chip controls, consumer-phone
styling, wordmark and red/yellow accents. *Why:* "nothing is absolutely
brilliant at stuff" is an endorsement of their element discipline, not their
product styling; colour stays the blue family.

**A7 — The 3D library shelf (12:00).** ThreeUI CompleteShelfLandingPage lands
as the Library section under `/gallery`; the 3D shelf and its authored motion
stay untouched; props map to our tokens (Fraunces heading, Bricolage body,
JetBrains Mono call numbers, primaryColour = `--hue-gallery` rose). One
interaction per viewport; idle in view only; reduced motion renders it still.
*Why:* his "something fucking like this!!!!! but with our visual language…
preserve the 3d things"; "library section under gallery".

**A8 — The TEIN UX Engine (12:10).** The engine is a method layer, not a
visual system: ux-design = exploration procedure; ux-charter = priority
interview; ux-interface = interaction-states audit; ux-critique / ux-polish /
ux-score = review and polish; `measure.js` and `klm.py` adapted into our tools.
Law guard: its mockups and fonts never ship; where it disagrees with the law,
the law wins. *Why:* "Use this." — and the method must not import a second
design system.

**A9 — The wordmark (12:10).** The hero wordmark is the settled string
**"Rishi Patel"** with the A4 bulb treatment and the LayeredWord ghost; the
identity label stays; "Rishi Patel's living archive" is the working label copy.
*Why:* his verbatim "and instead of it being CAPITAL make it Rishi Patel";
the string cannot change again without his word.

**A10 — Portrait height law (12:15).** Columns 8–12 are the portrait's
horizontal placement; its height is the full hero, bottom-clipped by the
mask-fade (width from aspect; left edge on the gutter datum). The portrait
region carries ≥8% painted ink at 1440/1920; no horizontal band reads 0.00%.
*Why:* the spine's narrower plate shrank the anchor 60% and emptied the lower
third — the disoriented desktop in a new form.

**A11 — Ink on datum (13:05).** The datum governs painted ink, not the box:
blocks compensate their padding so glyphs land on the datum; the spine test
measures painted ink from composited pixels. *Why:* his principle "adjusted to
the percieved centre rather than the actual mathematical centre"; box-on-datum
with inset ink is the mathematical read he already rejected.

**A12 — Historical provenance and the distilled rulings (14:40).** The 1980
Lisa Standards' ground/plate/instrument split is cited as the historical
provenance of the three materials law; seven dead fashions recorded. Four
challenges ruled: the vignette is the default (the full lens is a rare named
exception); the bulb legibility floor is the veto on the scrub's wake peak;
littered art stands on the marshal's measurements; the functional-mono
exception is codified. Five laws accepted: return-state on back-navigation;
feedback completeness; focus-parity gate; keyboard shortcuts printed in the
dock panel; no unexplained state change. **A12-X:** the ±2% optical band
targets the full-composition centroid (copy ×2 + portrait + field ink), never
dragging the copy off its datum. A12-X2: at columnar widths (≤759) the band
audits the centred column box; ink inside it is the typographic form. *Why:*
"analyse YEARS OF DESIGN UI AND UX ITERATION…"; the perceived centre is about
the composition the eye sees; on a phone the form's balance is the column.

**A13 — Contrast classes and conventions (15:00).** Display-class text (the two
display clamps) carries a 3:1 floor, provided it carries no unique information;
everything ≤26px keeps 4.5:1. The face-at-~78vw claim gets a bounded test
matrix (760, 900, 1024, 1199, both themes). A mask-faded edge is defined by its
50% opacity crossing, measured from composited pixels. *Why:* WCAG's own
large-text distinction; a geometry needs more than two samples; a fade band has
no single edge pixel.

**A14 — Homepage recomposition (18:00).** Four rulings after PROT-250's
diagnosis ("clean, legible, law-compliant and completely uncomposed"):
1. **Density frame** — every page declares its frame; it carries 40–50%
   content-block area, a floor as well as a ceiling. The ceiling alone had
   invited emptiness (the 2.56% ink verdict is a law breach).
2. **The first-frame law holds verbatim** — "first frame should hold ONLY
   dither + Name + 2 intro lines"; nothing is added; the fold gains weight
   through the portrait anchor, the repaired ghost signature, and the 01 node
   peeking 40–64px at the fold boundary below 100svh. A door in the fold would
   be a proposal to Rishi, not a ruling.
3. **Tree-marker floor** — spine and plate-rule hairlines clear 3:1 non-text
   against the canvas (alpha, not weight); every leaf node sits on one fixed
   vertical rail; nodes stay 6–8px squares and clear the same 3:1; siblings
   never indent.
4. **Varied width = column span** — cluster width varies by span on the 12-col
   grid (e.g. 6/5/4, 8/5/6); `margin-left` between siblings is banned because
   it encodes a hierarchy that does not exist.

*Why:* "the homepage is shit, make it better…."; the law was not broken, it
was starved; the tree grammar must not lie about its relations.

**A14-5 — The air ruling (18:20).** The density floor measures the frame's
composition, not vertical stacking; branch-to-branch air stays at the 128px
step; a branch reaches its floor by spanning wider, not by stacking tighter.
At columnar widths the floor band is 40–65%. *Why:* the compression from
128→64px was a misreading of the floor's object.

## 3. The rulings at a glance

| What he asked for | Ruling | Where |
| --- | --- | --- |
| The dock | One small instrument trigger at the desk's edge, one label ("Theme"), safe-area aware, opened on request; theme switch removed from rails | direction-v3 §1; A5 §3 |
| The wordmark | "Rishi Patel", A4 bulb treatment, LayeredWord ghost, no CAPS | A9; A14-2 |
| The materials | Ground / Plate / Instrument; no element carries more than one; metal only for controls or a plate holding them | direction-v3 §3; A5; A6; A12 |
| The first frame | Only dither + Name + the two intro lines to 100svh; the tree's 01 node peeks at the boundary | 24 Dec 09:47; A6 §7; A14-2 |
| Density | A declared frame at 40–50% (floor and ceiling), max three clusters per viewport; air at 128px between branches | A6 §4; A14-1; A14-5 |
| Tree markers | Square page-hue nodes at datum intersections, one hairline treatment, 3:1 contrast floor, one fixed leaf rail | A6 §1; A14-3 |
| Column span | Varied cluster width by column span on the 12-col grid; never margin-left indent | A6 §4; A14-4 |
| Type | Four faces — Anybody display, Bricolage Grotesque text, JetBrains Mono data, Fraunces emphasis | direction-v3 §5 |
| Radius | One 10px squircle; no pills | 22 Dec 09:43; direction-v3 §3 |
| Dither | Blue dot/ball face matching the background hue; no pixels, no violet | 23 Dec 22:06; A6; violet gate 0.5% |

## 4. The reference pictures

Every picture Rishi sent during the design work is committed under
`brand/references/` (his own uploads; other people's work is linked and
described only):

| Folder | Pictures | What they are |
| --- | --- | --- |
| `brand/references/hardware/` | 8 | The 22 Dec hardware photographs — the metal vocabulary |
| `brand/references/moodboard/` | 42 | The 23 Dec moodboard batch — the 42-reference read |
| `brand/references/language/` | 21 | CRT, ILIAD, A-34 dossier, LED bulbs, console, keyboard, the seven plates, clouds, type studies, the hand-drawn layout sketch |
| `brand/references/pale-yellow-guitar.png` | 1 | The guitar reference (22 Dec) |

`brand/references/moodboard.html` is the picture-version board: a single sheet
of all 72 with a short label on each — what it is, what he said, what we took,
what we rejected. The same rows, with the source ids and dates, are in
[references.md](references.md).

## 5. Where the record lives

| Record | File (council working files on the build machine) |
| --- | --- |
| The law and A1–A14 | `council/design/direction-v3.md` |
| The site-wide thesis | `council/design/site-wide-thesis.md` |
| Route language | `council/design/route-language.md` |
| The pick rubric and its evidence | `council/design/rubric.md` |
| Motion character | `council/design/motion-character.md` |
| Production rulings | `council/design/production-rulings.md` |
| History distillation | `council/design/history-distillation.md` |
| The v1.1.0 amendments | `council/design/v1.1.0-amendments.md` |
| The reduced-motion settle and alternates | `council/design/pick.md` |
| Plate inks | `council/design/plate-ink-ruling.md` |
| Desktop composition | `council/design/desktop-composition-ruling.md` |
| The three earlier site boards | `council/design/instrument/`, `marginalia/`, `presswork/` |
| Rishi's 11:18 brief verbatim | `council/DICTATOR-NOTES.md` (11:19 entry) |
| The design and reference threads | PROT-2 (22 Dec), PROT-172 (24 Dec), PROT-182 (24 Dec) |
