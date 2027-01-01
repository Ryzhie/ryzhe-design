# Voice

How Rishi writes, how the site and the app write for him, and how the product talks to the person using it. One rule above all: **state what a thing is, positively, once. Then show it.**

---

# Part 1 — Aswattha (product UI)

## The product voice

**Plain, specific, quiet, on the person's side.** The app talks like a good instrument and a careful assistant: it says what happened, what it kept, what it will do next, and it never performs emotion, urgency or guilt. It does not explain itself with paragraphs; the screen does the explaining (zero-documentation comprehension). It does not use the word "we" for a local tool — the vault is the person's, not a company's.

**Five tests for any string:**

1. **The stranger test** — could this string be on any app? If yes, it is filler: cut it or make it specific to the person's own material ("Your note on X is still open", not "Welcome back!").
2. **The plain-language test** — would a layman understand it without reading docs? No jargon ("fleeting note", "state", "relation kind" are internal words; the UI says "half-formed thought", "where it is", "supports").
3. **The honesty test** — does it state what actually happened? No "Saved!" before it is saved; no "Synced" while offline; no "All caught up" with three items due.
4. **The ethics test** — would the person feel used if the string were explained to them? (See the seven questions in `checklists/habit-delight.md`.) Guilt, fake urgency, confirmshaming, loss threats: never.
5. **The verb test** — buttons are verb-led and name the outcome: "Keep it", "Add a source", "Relate", "Open folder", "Retry sync". Not "OK", "Submit", "Continue", "Got it".

## Copy patterns

| Moment | Write | Never |
| --- | --- | --- |
| Primary capture action | **Keep it** (or "Catch the thought" on first run) | "Submit", "Save", "Continue" |
| Autosave status | the sync dot settles; "Saved locally" / "Synced" / "Offline — saved here" | a toast per save; "Saved!" before it is |
| Empty state | "Nothing on the shelf yet." + [Add a source] | "No data." / "Nothing here yet!" |
| Zero results | "No notes match “garden”. Try fewer words or search everything." + [Search all] | an empty list with no next step |
| Error (file moved) | "This source's file moved. It was in ~/Downloads; it isn't there now." + [Locate file…] [Open folder] | "Something went wrong." |
| Error (sync) | "Sync failed — your 3 notes are saved here. [Retry sync] [Export a copy]" | "Oops! Please try again later." |
| Offline | "Offline — notes still save here. 2 changes will sync when you're back." | a blocked editor |
| Destructive | "Archived — Undo" (8 s) | "Are you sure you want to delete?" for reversible things |
| Unfinished thread | "Your note on X is still open." (opt-in, at the person's chosen time) | "We miss you!" / "You haven't opened the app in 3 days" |
| Rhythm | "Written 5 of the last 7 days. Missed days are fine." | "Your 47-day streak will be lost in 3 hours!" |
| Review queue | "3 things worth revisiting today — or pause until Monday." / "All caught up." | "247 cards due — you're falling behind!" |
| Progress on real work | "You've connected 3 notes this week — the Canopy grew a branch." | "+10 XP for opening a note! Level 4 unlocked!" |
| Milestone | "You own 12 words now — here's the one you learned first." | confetti + "Rate us 5 stars!" |
| Exit / decline | "Not now" — neutral, equal weight | "No thanks, I don't want to grow" |
| First run | "Write one thought. It's kept in your vault." (no tour) | a five-screen "welcome to your calm mind" tour |
| Parked / set aside | "Parked. It'll resurface when it's relevant." | "Snoozed until tomorrow — don't forget!" |
| Toast with consequence | "Moved to Archive — Undo" (one action) | a toast for every autosave |

## Error-copy formula

**What happened → where it was / what is kept → what to do next → one action.**

- Name the object and the place: "This source's file moved. It was in ~/Downloads; it isn't there now."
- Say what is kept, always: "your 3 notes are saved here", "your text is kept in Quick note".
- Give one next action (two at most): [Locate file…] [Open folder]; [Retry sync] [Export a copy].
- Never blame the person, never apologise for its own existence ("Sorry!"), never say "something went wrong", never use an error code without a sentence.
- The text the person wrote is never lost by an error — the copy promises it only because the code does it.

## Engagement copy rules

1. **No guilt.** No "you missed", "you haven't", "don't lose", "we miss you", "still waiting".
2. **No urgency or scarcity.** No countdowns, no "only today", no "last chance".
3. **No fake social proof.** No "3 people are thinking about this" unless it is a real, local, activity-derived fact.
4. **No confirmshaming.** The decline is neutral and equal weight.
5. **No streak-loss, XP, level, badge or leaderboard language.** Growth is named as competence on real work: words owned, links made, notes grown, the Canopy growing.
6. **No exclamation marks in system copy.** One is allowed in a genuine milestone, never in an error or a nudge.
7. **No anthropomorphic mascot that nags.** A quiet, characterful voice in microcopy that respects the person is fine ("Parked. It'll resurface when it's relevant.").
8. **Notifications are opt-in, user-timed, one-shot, and name a real thing that is ready** — never a re-engagement push with nothing new.
9. **Never use "we" for a local-first tool**; the vault is the person's. "Your vault", "your notes", "you wrote".
10. **No hype verbs** (elevate, unlock, supercharge, seamless, effortless, robust, empower, streamline). No significance inflation (testament, pivotal, vibrant, tapestry, landscape). No faux insight ("what nobody tells you"). No copula avoidance ("serves as", "stands as") — use "is" and "has".

## Labels and chrome

- Buttons, tabs, chips: **verb or noun, 1–3 words**, sentence case. No uppercase mono labels for decoration; uppercase only for a real eyebrow at 11.5 px 600 with +0.08em tracking, and only where the screen already has a heading that needs it (usually it doesn't — delete the eyebrow).
- Metadata: the plain unit ("2,140 notes", "14 words", "12 min read", "today, 14:02") in Figtree 12 px or JetBrains Mono 12 px for instruments.
- Shortcuts in copy: `Ctrl+K`, `K`, `Esc` in kbd caps.
- No "click here", no "learn more" as a bare link; the link text names the destination ("open source ↗", "All writing").

---

# Part 2 — RYZHE brand (`ryzhe.me`)

How Rishi writes, and how the site must write for him.

## The rule

**State what a thing is, positively, once. Then show it.**

The failure this replaces is the antithesis construction, which the site had eleven times before a copy pass killed it:

- "not a company, not a brand"
- "not a CV"
- "this is not a portfolio"
- "X isn't Y, it's Z"
- "not a … but a …"

Defining a thing by what it refuses is a defensive move. Repeated, it reads as preening. The fix is to name the thing and let the reader judge.

## The stranger test

**Could a stranger have written this sentence about anyone? If yes, cut it.**

This is the single mechanical pass that subsumes most copy rules. Highlight every sentence that contains a proper noun, a number with a unit, a date, or a stated limitation. If fewer than half the sentences on a page are highlighted, the page is describing a category rather than a person.

## Concrete over abstract

A named object beats a category. "A Kindle with the bootloader unlocked" beats "hardware experimentation". "A converter is far less forgiving than a compiler" beats "hands-on electronics experience". "A tenth of a degree" is a fact; "the seam where maths, physics and code meet" is significance inflation with a diagram attached.

## Banned register

- Manifesto: "we believe", "the point is", mission statements.
- Slogans and hype verbs: elevate, unlock, empower, streamline, seamless, effortless, supercharge, next-level, game-changing, leverage, robust, foster.
- Significance inflation: testament, underscore, pivotal, landscape, enduring, vibrant, tapestry, focal point.
- Faux insight: "what nobody tells you", "the part everyone misses".
- The disclaimer habit: sentences that close a paragraph by promising the site is honest. Where the paragraph already made the point structurally, the promise is preening. Where honesty is load-bearing (evidence levels, empty slots), say the fact plainly once.
- The rule of three when there are not three things. Two concrete verbs beat three abstract ones.
- Copula avoidance: use "is" and "has" instead of "serves as", "stands as", "represents", "marks".
- The staccato declarative run: three or four flat 8–20-word assertions in a row is the sampler's rhythm, not a writer's.
- Jokes at other people's expense (e.g. "most personal sites are a résumé with animations"). The best cut of the copy pass.
- Title Case Headings and excessive bold.

## Punctuation

Use em dashes rarely, unspaced, and never to punch up a short line. Use parentheses and semicolons sometimes, because a person writing carefully does. The 2026 AI tell is not the em dash; it is the absence of punctuation variety — every sentence comma-and-full-stop, all the same length. Curly quotes are a markup tell; use straight quotes.

## Register examples from the live site (keep these)

- "A converter is far less forgiving than a compiler."
- "The second run is the one I believe."
- "A Kindle with the bootloader unlocked, and the write-up."
- "Review not on file." (each book on the shelf, beside the writing in the
  gallery: the review is the open slot, stated once, per book)
- "No scan yet. One may come."
- "I can draw. The evidence is two certificates from two schools eight years apart."
- "Write to me." (the contact action)

## Captions

A caption is what the object shows and nothing more, written in first person, specific and dry where true. "15.876, stopwatch at home, one afternoon" is a caption; "Hardware" is a label and is banned. See `anti-patterns.md`.

---

## Counter-examples

| Don't | Do |
| --- | --- |
| "We miss you! You haven't opened the app in 3 days" | Nothing, or (opt-in) "Your note on X is still open." |
| "Something went wrong. Please try again later." | "Sync failed — your 3 notes are saved here. [Retry sync] [Export a copy]" |
| "No thanks, I don't want to grow" | "Not now" |
| "+10 XP for opening a note! Level 4 unlocked!" | "You've connected 3 notes this week — the Canopy grew a branch." |
| "Your 47-day streak will be lost in 3 hours!" | "Written 5 of the last 7 days. Missed days are fine." |
| "247 cards due — you're falling behind!" | "3 things worth revisiting today — or pause until Monday." |
| "Recording too short — try again." | "Saved — here's the start of your note; add to it whenever you're ready." |
| "This is not a portfolio." | "The record: things built." |
| "Welcome to your calm mind" (a five-screen tour) | "Write one thought. It's kept in your vault." |
| Uppercase mono eyebrow `PERSONAL IDENTITY · RISHI PATEL · UK` | Plain words in Figtree at 12 px, or nothing |
