# Type

Three faces, one scale, and no exceptions. **Basteleur** is the display and wordmark voice; **Figtree** is everything read at UI size and heavy display; **JetBrains Mono** is instruments only. Inter is banned.

---

# Part 1 — Aswattha

## The three faces (all bundled, all SIL OFL)

| Role | Face | Token | Weights | Where |
| --- | --- | --- | --- | --- |
| Display, wordmark, quotes | **Basteleur** (Keussel) | `--font-poster`, `--font-serif` | Bold 700 (`basteleur-bold.woff2`), Moonlight 400 (`basteleur-moonlight.woff2`) | the wordmark, poster/display titles, quote blocks, the reading voice when Basteleur Moonlight is chosen in Settings |
| Interface, headings, body, UI, labels, heavy display | **Figtree** Variable (Erik Kennedy) | `--font-sans`, `--font-display` (aliases) | 300–900 roman + italic (`figtree-roman.woff2`, `figtree-italic.woff2`) | every screen: display 40, titles, headings, body, small, meta, labels, buttons, inputs |
| Instruments | **JetBrains Mono** | `--font-mono` | 500, 600 (`jbmono-500.woff2`, `jbmono-600.woff2`) | numbers, shortcuts/kbd, code, paths, counts, timestamps — **never a decorative label** |

All faces load with `font-display: block` from local files — no network request, no FOIT flash, no system-fallback look (Design Law 6). Licences sit beside the files (`LICENSE-Basteleur.txt`, `LICENSE-Figtree.txt`, `LICENSE-JetBrainsMono.txt`, `LICENSE-SourceSerif4.txt`).

## Why these three

- **Basteleur** is the identity: a characterful display face that makes the wordmark and a poster title unmistakably Aswattha. It carries the brand at large sizes and the quote voice; it is not used for UI labels or body copy.
- **Figtree** is the heavy grotesque picked from the *"addictive."* title card (the reference frame that anchored the rev-3 type study). It replaced **Inter** — banned because it is the default AI-generated look and because the previous build's hierarchy was "everything at 10–12.5 px the same weight". Figtree gives a wide 300–900 range: 700–800 for display and titles (tight tracking), 500–600 for labels and buttons, 400 for body. It is warm, geometric-humanist, and holds up at 11.5 px.
- **JetBrains Mono** reads as an instrument: a counter, a shortcut, a file path, a word count. It is the same mono the RYZHE brand uses.

**Rejected along the way.** *Inter* (the default look; banned by Rishi). *Literata* (proposed in the coherence pass as the reading serif; never shipped — Figtree took the interface and Basteleur kept the reading/quote voice). *Source Serif 4* (a reading-serif experiment in the W29 worktree, bundled but not the interface face; do not use it for UI). **System fonts** (SF/Segoe) as the primary — the HIG's "use system fonts" is Apple convention, not a rule for a brand app.

## The one scale (8 tokens; every `font-size` in the app maps here)

| Token | Size | Line height | Tracking | Job |
| --- | --- | --- | --- | --- |
| `--fs-display` | **40 px** | 1.02–1.1 | `--tr-display` −0.03em | screen H1 (Home "Today", a note title on its own page); Figtree 700–800, or Basteleur for a poster moment |
| `--fs-title` | **28 px** | 1.15 | −0.02em | section H2, note title in the reader, modal title |
| `--fs-heading` | **20 px** | 1.25 | `--tr-heading` −0.015em | card headings, block titles, settings section heads |
| `--fs-body` | **16 px** | 1.55 | `--tr-body` 0 | reading body, the stream editor, note text |
| `--fs-small` | **14 px** | 1.5 | 0 | dense body, list summaries, secondary text |
| `--fs-meta` | **12 px** | 1.4 | 0 | metadata, timestamps, captions, counts |
| `--fs-label` | **11.5 px** | 1.2 | 0.01em (uppercase labels 0.08–0.1em) | buttons, chips, tabs, eyebrows, field labels |
| `--fs-mono` | **12 px** | 1.3 | 0 | kbd, code, counts in mono, paths |

**No ninth size.** No 10 px, no 10.5 px, no 12.5 px, no 13 px, no 15 px, no 15.5 px, no 17 px, no 24 px, no 34 px, no 42 px, no 46 px. The previous build had **9 sizes with 3 near-duplicates** (10/10.5/11/11.5/12/12.5/13/14/15.5/16/24/34/42) and 57% of text at ≤11.5 px in `--faint`; the slop audit counted every one. The 8-token scale is what shipped in W29 and what the slop test checks (`0 off-scale sizes`, `0 near-duplicate sizes`).

**Minimum size: 11.5 px.** Nothing smaller. If a label cannot survive at 11.5 px, it is not worth printing — or it is metadata that belongs at 12 px in `--dim`.

**Tracking is owned by the role, not chosen per screen.** Display −0.03em, heading −0.015em, body 0, labels +0.01em (uppercase +0.08–0.1em). Never negative tracking on body text; never letter-spaced lowercase prose.

**Line height belongs to the size token.** A size and its leading are one decision; there is no `leading-*` utility. Body 1.55, small 1.5, meta 1.4, heading 1.25, title 1.15, display 1.05.

## Weights

- **Basteleur**: 700 for the wordmark, a poster title, a pull-quote; 400 (Moonlight) only as the optional reading voice.
- **Figtree**: 400 body · 500 UI/labels/buttons · 600 emphasis, tab active, titles · 700–800 display/titles. **Never below 400 at small sizes** (legibility: thin strokes vanish under 14 px; HIG's "avoid light weights for small text" is legibility research, not taste).
- **JetBrains Mono**: 500 for instruments, 600 for emphasis (kbd, active count).

## Optical rules (checked with crops, not by eye)

1. **Optical centring beats box centring.** Icon + label pairs, chips, buttons and the wordmark lockup are centred on glyph bounds, not the element box; measure with a zoomed crop (Design Law 4). The wordmark study (`docs/images/type/wordmark-basteleur-vs-figtree.webp`) compares Basteleur against Figtree matched to the same ascender height.
2. **Measure**: body prose 62–70ch; a lede can run 45–60ch; never full-width body on a 1440 screen.
3. **`text-wrap: balance`** on display/title/heading; **`text-wrap: pretty`** on paragraphs and list items so no line strands a single word.
4. **Hanging punctuation and tabular numbers** where numbers align (counts, dates, word counts): `font-variant-numeric: tabular-nums` on tables, lists of counts, timers.
5. **Caps are for labels only**, never for sentences; uppercase labels get +0.08–0.1em tracking and are 11.5 px Figtree 600 or 12 px mono.
6. **The display face is used once per screen.** A second poster moment competes with the first (one loud thing — von Restorff; see `taste.md`).
7. **Content zoom scales content surfaces only** (`--content-zoom`, 80–150%); the chrome never zooms (Design Law 5).

## Where the type rules come from

- The slop audit of the pre-rev-2 build: 9 sizes, 3 near-duplicates, 57% of text ≤11.5 px in `--faint`, every screen's hierarchy flattened. Fixed by one scale + warm inks (contrast in `colour.md`).
- The reference study: Eden uses a 60.8 px serif H1 → 49.6 px H2 → 16 px sans body (scale jumps, not more labels). Aswattha's answer: display 40 → title 28 → heading 20 → body 16, with nothing in between.
- The type specimen (`docs/images/type/reference-vs-figtree.webp`): the "addictive." title card set in Figtree at the same ascender height to pick the grotesque.
- HIG typography (legibility: size, weight, contrast, line length, no thin weights at small sizes) — the legibility floor only; not SF, not Dynamic Type as a requirement.
- Design folklore to ignore: **"7±2 items"** is memory span, not a type rule (Cowan 2001: ~4±1 chunks); **golden-ratio sizing** is a myth (Markowsky 1992). Use the scale.

---

# Part 2 — RYZHE brand (`ryzhe.me`)

Two faces, both self-hosted, on the site's own scale.

- **Bricolage Grotesque** — `--font-display` and `--font-sans`. Everything readable: display, body, interface.
- **JetBrains Mono** — `--font-mono`. Real data only: grades, times, dates, keys, addresses, measurements. Never a decorative label (see the chrome ban in `anti-patterns.md`).

Weights: normal, medium, semibold, bold. Letter-spacing: `tighter`, `tight`, `normal`, `wide`; display tracking is owned by `.display`.

## Scale — five sizes, two clamps

| Utility | Size | Line height | Job |
| --- | --- | --- | --- |
| `text-caption` | 12px | 1.4 | metadata, dates, status words, fine print |
| `text-small` | 14px | 1.55 | dense body, interface text, list summaries |
| `text-body` | 16px | 1.65 | article and narrative body |
| `text-title` | 20px | 1.3 | row titles, project and entry names |
| `text-heading` | 26px | 1.15 | section headings (`h2`) |
| `text-display` | `clamp(2.5rem, 5vw, 3.75rem)` | 1.02 | route `h1` |
| `text-mega` | `clamp(3.5rem, 13vw, 7.5rem)` | 0.92 | the home wordmark, once |

Nothing is smaller than 12px. There is no caption-of-a-caption; if a label cannot survive at 12px it is not worth printing.

**Leading belongs to the size token.** A size and its leading are one decision, which is why `leading-*` is a build failure rather than a style question. Split them and you get 14px text with three rhythms on one page.

## Display vs text

- `text-mega` is used once: the home wordmark.
- `text-display` is the route `h1`. `.display` sets `font-family`, `font-weight: 500`, `letter-spacing: -0.035em` and `text-wrap: balance`.
- `text-heading` and below are text sizes with their own line heights.
- Body prose sits at `text-body`, `line-height` from the token (1.65), measure `62ch`. A lede that runs long on a phone takes `.lede` (line-height 1.45).
- Prose uses `text-wrap: pretty` (`p, li, figcaption`) so a paragraph never closes on one or two stranded words. It moves a line break, never the measure.

## Rules the checker enforces

- No `text-sm`, `text-3xl`, `text-[13px]`, or any sixth size.
- No `font-size` declaration outside the token file.
- No `leading-*` utility.
- `tracking-[…]` outside the four values fails.
- `font-serif` fails: two faces, and a serif is not one of them.
- `max-w-[…]` outside the four measures fails.

## The display face is unfinished work

The typeface is still Bricolage Grotesque; a display face of Rishi's own is queued, not shipped. Treat the current face as the interim truth, not as the finished brand. Do not invent a "final" typeface in any artefact.

---

## Counter-examples

| Don't | Do |
| --- | --- |
| Inter for the interface ("it's clean") | Figtree for interface; Basteleur for display/wordmark; JetBrains Mono for instruments |
| Nine sizes, three near-duplicates, 57% of text at 10–11.5 px in `--faint` | The 8-token scale, minimum 11.5 px, muted inks measured ≥4.5:1 (`colour.md`) |
| Letter-spaced uppercase mono used as decoration (`PERSONAL IDENTITY · RISHI PATEL`) | Plain Figtree at 11.5–12 px for labels; mono only for real data |
| Negative tracking on body copy | Tracking by role: display −0.03em, heading −0.015em, body 0 |
| A new size chosen per screen | The token, or the copy is wrong |
| "7 items max because Miller" | Chunk by meaning; the constraint is attention, not a magic number |
| "1.618× font size for spacing because golden ratio" | The 4/8 spacing scale + optical alignment checked with crops |
| System fonts (SF/Segoe) as the brand voice | Bundled Figtree/Basteleur/JetBrains Mono; system fonts only in the fallback stack |
