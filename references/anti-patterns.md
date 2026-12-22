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
