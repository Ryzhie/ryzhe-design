# Type

Four faces, one scale, and no exceptions. **Basteleur** is the wordmark and the quote voice; **Figtree** is the interface chrome and display headings; **Source Serif 4** is everything read or written; **JetBrains Mono** is instruments only. Inter is banned.

---

# Part 1 — Aswattha

## The four faces (all bundled, all SIL OFL, no network, `font-display: block`)

| Role | Face | Token | Weights | Where |
| --- | --- | --- | --- | --- |
| Wordmark, poster moments, blockquotes | **Basteleur** (Keussel) | `--font-poster` | Bold 700 (`basteleur-bold.woff2`), Moonlight 400 (`basteleur-moonlight.woff2`) | the wordmark (`.brand-name`), poster moments (`.welcome h1`, `.about-name`), blockquotes (`.ts-quote`, `.cm-quote-line`, `.pd-preview blockquote`) |
| Interface chrome and display headings | **Figtree** Variable (Erik Kennedy) | `--font-sans`, `--font-display` (aliases) | 300–900 roman + italic (`figtree-roman.woff2`, `figtree-italic.woff2`) | greeting, page titles, note titles, buttons, labels, tabs, chips, menus, inputs, eyebrows, status — heavy weights: **900 display / 700 headings**, tight tracking kept for the display face only |
| Reading and writing text | **Source Serif 4** Variable (Frank Grießhammer / Adobe; a Tiempos-like text serif) | `--font-serif` | 200–900 roman + italic, opsz 8–60 (`sourceserif4-roman.woff2`, `sourceserif4-italic.woff2`) | note body **16 / 1.6**, note-stream and document headings (**700, zero tracking**), the reader (**20 px**), the history reading pane, the publish preview, book descriptions / highlights / annotations, lexicon glosses, the Think/Refuge composers, ZettelFlow prose and capture text |
| Instruments | **JetBrains Mono** | `--font-mono` | 500, 600 (`jbmono-500.woff2`, `jbmono-600.woff2`) | code, kbd, status numerals, counts, paths, timestamps — **never a decorative label** |

Licences sit beside the files (`LICENSE-Basteleur.txt`, `LICENSE-Figtree.txt`, `LICENSE-SourceSerif4.txt`, `LICENSE-JetBrainsMono.txt`). The Inter woff2 files, the Inter licence and the `@fontsource-variable/inter` dependency were removed.

## Why these four

- **Basteleur** is the identity at its largest: the wordmark, the poster moments and the quote voice. It is not used for UI labels or body copy.
- **Figtree** is the heavy grotesque picked from the *"addictive."* title card (the reference frame that anchored the type study). It replaced **Inter** — banned because it is the default AI-generated look and because the previous build's hierarchy was "everything at 10–12.5 px the same weight". Figtree gives the 300–900 range: 900 for display, 700 for headings and titles, 500–600 for labels, buttons and tabs.
- **Source Serif 4** is the reading and writing face: a text serif with an optical-size axis (opsz 8–60) that holds at 16 px in the editor and at 20 px in the reader. It is what makes a note read like writing rather than like a form; headings in a note are the serif at 700 with **zero tracking** (no negative tracking on text).
- **JetBrains Mono** reads as an instrument: a counter, a shortcut, a file path, a word count. Same mono as the RYZHE brand.

**Rejected along the way.** *Inter* (the default look; banned by Rishi; removed from the bundle). *Literata* (proposed in the coherence pass as the reading serif; never shipped — Source Serif 4 took the reading/writing role). **System fonts** (SF/Segoe) as the primary — the HIG's "use system fonts" is Apple convention, not a rule for a brand app.

## The one scale (8 tokens; every `font-size` in the app maps here)

| Token | Size | Line height | Tracking | Job |
| --- | --- | --- | --- | --- |
| `--fs-display` | **40 px** | 1.02–1.1 | `--tr-display` −.03 to −.035em | screen H1 (Home "Today", a note title on its own page); Figtree 900, or a Basteleur poster moment (`.welcome h1`, `.about-name`) |
| `--fs-title` | **28 px** | 1.15 | −.022 to −.032em | section H2, note title in the reader, modal title; Figtree 700 |
| `--fs-heading` | **20 px** | 1.25 | `--tr-heading` −.015em | card headings, block titles, settings section heads, the reader's prose; Figtree 700 for UI headings, Source Serif 4 700 zero tracking for document headings |
| `--fs-body` | **16 px** | 1.6 | `--tr-body` 0 | reading body, the stream editor, note text — **Source Serif 4 400** |
| `--fs-small` | **14 px** | 1.5–1.55 | 0 | dense body, list summaries, secondary text — Source Serif 4 400 or Figtree 400 |
| `--fs-meta` | **12 px** | 1.4 | 0 | metadata, timestamps, captions, counts — Figtree 500/400 |
| `--fs-label` | **11.5 px** | 1.2 | +.015em (uppercase micro labels +.1em) | buttons, chips, tabs, field labels — Figtree 500/600 |
| `--fs-mono` | **12 px** | 1.4–1.5 | +.01em | kbd, code, counts in mono, paths — JetBrains Mono 500/600 |

**No ninth size.** No 10 px, no 10.5 px, no 12.5 px, no 13 px, no 15 px, no 15.5 px, no 17 px, no 24 px, no 34 px, no 42 px, no 46 px. Raw px sizes and the old `--fs-*` tokens were removed in the type pass; the previous build had **9 sizes with 3 near-duplicates** (10/10.5/11/11.5/12/12.5/13/14/15.5/16/24/34/42) and 57% of text at ≤11.5 px in `--faint`; the slop audit counted every one. The 8-token scale is what the slop test checks (`0 off-scale sizes`, `0 near-duplicate sizes`).

**Minimum size: 11.5 px.** Nothing smaller. If a label cannot survive at 11.5 px, it is not worth printing — or it is metadata that belongs at 12 px in `--dim`.

**Tracking is derived from the size token, not chosen per screen.** Display −.03 to −.035em, title −.022 to −.032em, heading −.015em, body / small / meta / label **0**; uppercase micro labels +.1em; mono +.01em. **No negative tracking on body text** (the small negative body tracking was removed).

**Line height belongs to the size token.** A size and its leading are one decision; there is no `leading-*` utility. Body 1.6 (Source Serif 4), small 1.5–1.55, meta 1.4, heading 1.25, title 1.15, display 1.05, mono 1.4–1.5.

## Weights

- **Basteleur**: 700 for the wordmark, a poster moment, a blockquote; 400 (Moonlight) only as the optional reading voice.
- **Figtree**: 400/500 for UI labels, buttons, tabs, chips, metadata; 600 for emphasis, active tab, small titles; 700 for titles and headings; 900 for display. **Never below 400 at small sizes** (legibility: thin strokes vanish under 14 px; the HIG's "avoid light weights for small text" is legibility research, not taste).
- **Source Serif 4**: 400 for body and reading; 700 for note-stream and document headings with **zero tracking**; italic for quotes/emphasis.
- **JetBrains Mono**: 500 for instruments, 600 for emphasis (kbd, active count).

## Optical rules (checked with crops, not by eye)

1. **Optical centring beats box centring.** Icon + label pairs, chips, buttons and the wordmark lockup are centred on glyph bounds, not the element box; measure with a zoomed crop (Design Law 4). The wordmark study (`docs/images/type/wordmark-basteleur-vs-figtree.webp`) compares Basteleur against Figtree matched to the same ascender height.
2. **Measure**: body prose 62–70ch; a lede can run 45–60ch; never full-width body on a 1440 screen.
3. **`text-wrap: balance`** on display/title/heading; **`text-wrap: pretty`** on paragraphs and list items so no line strands a single word.
4. **Hanging punctuation and tabular numbers** where numbers align (counts, dates, word counts): `font-variant-numeric: tabular-nums` on tables, lists of counts, timers.
5. **Caps are for labels only**, never for sentences; uppercase labels get +.08–.1em tracking and are 11.5 px Figtree 600 or 12 px mono.
6. **The display face is used once per screen.** A second poster moment competes with the first (one loud thing — von Restorff; see `taste.md`).
7. **Content zoom scales content surfaces only** (`--content-zoom`, 80–150%); the chrome never zooms (Design Law 5).
8. **No serif for chrome, no grotesque for reading.** Figtree never sets a note body; Source Serif 4 never sets a button, a tab or a label; Basteleur never sets UI copy.

## Where the type rules come from

- The slop audit of the pre-rev-2 build: 9 sizes, 3 near-duplicates, 57% of text ≤11.5 px in `--faint`, every screen's hierarchy flattened. Fixed by one scale + warm inks (contrast in `colour.md`).
- The reference study: Eden uses a 60.8 px serif H1 → 49.6 px H2 → 16 px sans body (scale jumps, not more labels). Aswattha's answer: display 40 → title 28 → heading 20 → body 16, with nothing in between.
- The type specimen (`docs/images/type/reference-vs-figtree.webp`): the "addictive." title card set in Figtree at the same ascender height to pick the grotesque.
- The reading/writing face: Source Serif 4 (variable 200–900, roman + italic, opsz 8–60, SIL OFL) — chosen so the note body, the reader and document headings read as writing, while the chrome stays Figtree.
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
| Inter for the interface ("it's clean") | Figtree for interface chrome + display headings; Source Serif 4 for reading/writing; Basteleur for wordmark/poster/blockquotes; JetBrains Mono for instruments |
| Nine sizes, three near-duplicates, 57% of text at 10–11.5 px in `--faint` | The 8-token scale, minimum 11.5 px, muted inks measured ≥4.5:1 (`colour.md`) |
| Letter-spaced uppercase mono used as decoration (`PERSONAL IDENTITY · RISHI PATEL`) | Plain Figtree at 11.5–12 px for labels; mono only for real data |
| Negative tracking on body copy | Tracking by role: display −.03 to −.035em, title −.022 to −.032em, heading −.015em, body/small/meta/label 0 |
| A serif set on a button, a tab or a label | Source Serif 4 only for reading and writing; Figtree for chrome |
| A grotesque setting a note body | Source Serif 4 16/1.6 for note body; Figtree for the chrome around it |
| Document headings with negative tracking | Source Serif 4 700, zero tracking |
| A new size chosen per screen | The token, or the copy is wrong |
| "7 items max because Miller" | Chunk by meaning; the constraint is attention, not a magic number |
| "1.618× font size for spacing because golden ratio" | The 4/8 spacing scale + optical alignment checked with crops |
| System fonts (SF/Segoe) as the brand voice | Bundled Figtree/Source Serif 4/Basteleur/JetBrains Mono; system fonts only in the fallback stack |
