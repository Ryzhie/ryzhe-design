# Anti-patterns

The things that read as generated, defensive or machine-made. Most of them were
on the first version of every route. They are not allowed back.

## The chrome ban (structural marks that encode nothing)

Structural marks must encode something true. These do not:

| Banned | Example that was on the site | What it implied | Written instead |
| --- | --- | --- | --- |
| Eyebrow labels | small tracked capitals above a heading: `PROFESSIONAL RECORD` | the heading is insufficient without a category above it | the heading says it: "Education", "Experience", "Certificates" |
| Middle-dot meta strings | `Rishi Patel · UK`, `Local models · 2026`, `category · year` | a template filling in fields | a comma or a full stop: `Local models on a laptop, 2026` |
| Figure numbers | `Fig. 01 —` above the single home plate | a sequence of figures where there is one | a plain caption |
| Index numbers on non-sequences | `01`, `02`, `03` beside project titles | that a list is a sequence | removed. A register is numberable; the parts of one record are not |
| Arrow glyphs on links | `Read the notes ↗`, `← Register index` | navigation as a button | an underline, and words: "All writing", "Register" |
| Mono uppercase for decorative labels | `PERSONAL IDENTITY · RISHI PATEL · UK` in JetBrains Mono | instrumentation, about prose | the same words in the sans face at body or caption size |
| Traffic-light status | green/amber/red dots for level | that level is a machine state | a drawn mark plus the word, with a sentence explaining the level |

The general test: **delete the mark. If nothing is lost, it was decoration.**

Numbering appears only where content is genuinely ordered. Mono appears only on
data. Chrome that stands in for structure the content does not have is the whole
category.

## Copy tells (what reads as AI writing)

The disease, in one line: an LLM replaces specific, unusual facts with generic,
positive descriptions, so the subject becomes simultaneously less specific and
more exaggerated.

- **Negative parallelism** — "It's not X, it's Y", "Not just X, but Y", "Y rather
  than X". The single most important ban (see `voice.md`).
- **The rule of three** when there are not three things.
- **Copula avoidance** — "serves as", "stands as", "represents", "boasts",
  "features" instead of "is" / "has".
- **Significance inflation** — testament, underscore, pivotal, landscape,
  enduring, vibrant, tapestry, focal point.
- **The staccato declarative** — three or four flat 8–20-word assertions in a row.
- **Faux insight** — "what nobody tells you", "the part everyone misses".
- **The swap-test headline** — swap in a competitor's name and nothing changes.
- **Hype verbs** — elevate, unlock, empower, streamline, seamless, effortless,
  supercharge, next-level, game-changing, leverage, robust, foster.
- **World-state opener** — "In today's fast-paced digital landscape".
- **Title Case Headings** and excessive bold.
- **Curly quotes** — a markup tell; use straight quotes.

## Visual tells

- Template hero: badge → centred H1 → subline → two CTAs → gradient.
- The uniform three-card grid, and cards inside cards.
- The second-generation "tasteful" palette (cream + terracotta serif;
  near-black + acid accent) used as a shortcut to taste.
- Near-identical sizes, one grey per element, off-scale spacing.
- Glow, glass, blur, coloured shadows used as a default.
- Emoji as icons, and the sparkle.
- Uniform section rhythm; the over-designed footer.
- Pills and maximum radius everywhere.
- Low-contrast grey secondary text.
- Fake proof: stat rows, logo walls, testimonials from "Sarah J."
- Generic imagery: 3D blobs, isometric shapes, AI stock people.
- Decorative motion.
- Oversized display type with no job.

## Engineering tells

- A component that reads `window` at render time (breaks prerender).
- A counter that animates from zero — a false number in the served HTML.
- A heading that server-renders `visibility: hidden`.
- A background that runs a permanent `requestAnimationFrame` loop.
- Reveals that start at `opacity: 0` and depend on hydration (fail closed).
- Adding a dependency to get one effect.
- A gate that reads tokens and passes a real defect (see `lessons.md`).

## The chrome test, generalised

Before adding anything: **what information does this mark carry that the page does
not already carry?** If a component does not encode information the page already
has, or answer an action the visitor took, it does not earn its place.

---

# Part 2 — Aswattha: the product anti-patterns

The RYZHE list above is about marks, copy and engineering that read as generated. This part is about the product: the dark patterns, the slop tells and the engagement mechanics that are refused. The full taxonomy is in `slop.md`; the binary gate is `checklists/slop-test.md`; the evidence is in `docs/research/studies-deep-dive.md`.

## Product and engagement dark patterns (ship-blockers)

| Banned | Why | Do instead |
| --- | --- | --- |
| Guilt notifications ("We miss you", "You haven't opened…") | Manufactures a feeling; named in dark-pattern research | Nothing, or an opt-in line about the person's own thread: "Your note on X is still open." |
| Binary streak that resets to 0 after one missed day | The streak cliff; Lally 2010: one missed day does not hurt habit formation | "Written 5 of the last 7 days"; any small capture counts |
| Streak-loss copy, streak freeze purchases, "you'll lose it" framing | Loss-framed lock-in; loss aversion λ = 1.31, smaller than claimed; EU DFA names streaks | Ownership: "Your vault is yours; export any time; nothing expires." |
| Variable rewards, mystery boxes, loot-box reveals, "anticipation" | Variable-ratio reinforcement is the paradigm case of manipulation; EU DFA names variable rewards and loot boxes | Explainable discovery in the person's own vault ("why this") |
| Infinite scroll, autoplay, auto-refill, no stopping cues | Removes the person's ability to choose to stop; EU DFA names infinite scroll and autoplay | "Done for now", visible ends, explicit "Load older", "All caught up" |
| "You'll lose your progress if you don't come back" | Manufactures loss; sunk-cost lock-in | "Your vault is yours; it grows as you think. Nothing resets." |
| Confirmshaming ("No thanks, I don't want to grow") | Named dark pattern | "Not now" — neutral, equal weight |
| Fake urgency, scarcity, countdowns, "only today" | Named dark patterns | Nothing time-limited exists in the app |
| Default-on notifications, telemetry, sharing | Defaults against interest | Local-only by default; opt-in reminder at the person's chosen time |
| Roach motel (hard export, locked data) | Named dark pattern | Export in one click; local-first Markdown vault |
| Forced classification (a form before saving) | Logistics pushed onto the person (Design Law 1) | Infer type/state/relations/tags; one-tap override |
| Playing by appointment / "come back at 8pm" | Manufactures a schedule | The app is there when the thought arrives |
| Leaderboards, global rankings, "most active thinkers" | PBL fallacy; social comparison without the work | Local, activity-derived acknowledgement if any |
| Points, XP, levels, badges for thinking | Expected tangible rewards undermine intrinsic motivation (Deci et al. 1999) | Competence feedback: words owned, links made, the Canopy growing |
| Due-count guilt ("247 cards due — you're falling behind!") | Obligation without agency | "3 things worth revisiting today — or pause until Monday"; "All caught up." |
| A mascot that guilt-trips | Emotional pressure | A quiet, characterful voice that respects the person |
| Cute distraction over lost work | Design theatre | Errors keep the work and say what to do next |

**The rule:** if a technique would make the person feel used if it were explained to them, it does not ship — no matter how well it converts.

## Aswattha slop tells (from the measured baseline)

- **Inter** (or any default face) for the interface; nine sizes with near-duplicates; 10–14 sizes per screen; off-scale type; 8–10.5 px uppercase tracked micro-labels.
- **The aurora wash** behind every screen; hue gradients; gradient text; **glowing dots in chrome** (35–52 per screen); coloured drop shadows; glass on content; a new grey per element.
- **Pill everything** (56% Library, 48% Reader, 44% History); cards inside cards (7 in History); 6–7 icon sizes; 6–20 control variants per screen; 40–70% off-grid spacing; 25 radii; 30 z-index values.
- **A greeting headline** ("Good afternoon."); exclamation marks in UI; hype words; unexplained jargon and letter chips ("fleeting", "cultivate", "canopy", "DNA", "mirror coverage", "sigil", "zettel"); raw syntax doing design's job.
- **The cold blue-white day** (`#F1F5FB`, hue 216°) and the **purple-black night** (`#07070c`); low-contrast grey (`--faint` 3.78:1 night, 2.71:1 day); pills that vanish.
- **Focus and targets:** missing focus rings (2 of 34 stops), a pill mutating to 8 px on focus, 7–40 controls under 24×24 per screen.
- **Motion:** a 42 s aurora drift, 90–900 ms one-off durations, 178 transition rules with gaps, decorative loops.
- **Copy:** "No data."; "Something went wrong."; "Recording too short — try again."; "Welcome back!"; "Rate us 5 stars!"; "Oops!".

## Engineering tells (Aswattha)

- A re-render storm on a keystroke; a hidden `requestAnimationFrame` loop; an animation running off-screen; a permanent grain animation.
- A save that blocks on the network before the UI confirms; a sync error that loses text; a spinner over local data.
- A reveal that starts at `opacity: 0` and depends on hydration; an entrance from `scale(0)`.
- A literal colour/size/duration outside the token file; a new component where a primitive exists; a dependency added for one effect.
- A design rationale (human or AI) that is not implemented — "design theatre": verify against the running app (Playwright asserts text preserved on error and undo restores).
- A checklist that reads tokens and passes a real defect.
