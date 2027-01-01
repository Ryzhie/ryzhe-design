# V1 — *How to design an app SO addictive people can't stop using it* (App Breakdown)

**Source:** https://www.youtube.com/watch?v=NHIq3HnokOI · App Breakdown · transcript archived
**Type:** practitioner video essay · **Evidence grade:** C/D for the framework; A/B for the individual mechanisms
**Analysed:** 2026-12-31 · full trace: `docs/research/studies-deep-dive.md` Part 1

## What it says

Six steps, one lucid piece of marketing craft:

1. **The Itch** (0:53–3:36) — external and internal triggers; *Hooked*; Fogg's B = MAP; capture the feeling.
2. **The Lazy Thumb** (3:36–5:52) — make the core action one tap; make the button the biggest thing on screen.
3. **The Paved Path** (5:52–8:18) — defaults decide; the organ-donation story; pick the next option for the user.
4. **The Slot Machine** (8:18–10:26) — variable rewards; Skinner's pigeons; Tinder's swipe.
5. **The Bottomless Pit** (10:26–12:41) — infinite scroll; Aza Raskin; never tell them it's over.
6. **The Piggy Bank** (12:41–15:16) — investment and personalisation; "give them something they are very aware they can lose".

## What the evidence actually says

| Claim (timestamp) | Primary source | What it really shows | Grade |
| --- | --- | --- | --- |
| "93 apps on a phone; people open about half a month" (01:00) | none located | retention baseline is real (most apps abandoned fast); the number is rhetoric | D |
| Hook model / Fogg B=MAP (01:23, 03:40) | Eyal & Hoover 2014; Fogg 2009; Anselmi et al. 2025 scoping review | useful vocabulary, no peer-reviewed validation of the Hook loop as a causal mechanism | C/D |
| Duolingo: streak counts for one lesson → "retention up 3.3%" (05:33) | Duolingo blog, Anton Yu, 19 Nov 2020 | company A/B: **+3.3% relative Day-14 retention**, +1% DAU, +10.5% on-streak learners in 20 days | B− |
| Organ donation "23% vs 86%" (06:01) | Johnson & Goldstein 2003 | online experiment: **42% opt-in vs 82% opt-out vs 79% neutral**; country rates confounded (Rithalia 2009) | B (effect) / D (numbers) |
| TikTok "habit moment" after 260 videos (08:17) | Kentucky AG complaint, 8 Oct 2024 | internal docs quoted in a legal filing: 260 videos in week one; "aha" 20+ on day one | C |
| Variable rewards / Skinner / Tinder (08:43) | Ferster & Skinner 1957; Clark et al. 2009 | variable-ratio schedules produce steady responding and resistance to extinction; near-misses increase desire to gamble | A (mechanism) / X (ethics) |
| "100,000 human lives" wasted scrolling (10:32) | Aza Raskin, TED podcast 2024 | his own estimate: "on the order of a hundred thousand human lifetimes per day" — a mechanism argument, not a measurement | D |
| Netflix recommender "saves $1B a year" (12:49) | Gomez-Uribe & Hunt 2015 | Netflix authors' internal estimate published in a peer-reviewed journal | C |
| Piggy bank / "very aware they can lose it" (14:47) | Eyal's investment step; Arkes & Blumer 1985; Walasek et al. 2024 | loss aversion is real but **λ = 1.31 [1.10, 1.53]**, not 2.25; the framing is loss-framed lock-in | B (smaller) / X (loss-framed design) |

The mechanisms the video leans on but never names: Zeigarnik (memory advantage **does not replicate**, Ghibellini & Meier 2025; the resumption tendency remains), IKEA effect (Norton et al. 2012, requires successful completion), endowed progress (Nunes & Drèze 2006: 34% vs 19%), goal-gradient (Kivetz et al. 2006), flow (construct sprawl: 34 questionnaires, 63 dimensions), attention (Mark: ~47 s on screen, ~23 min to resume), habit formation (Lally et al. 2010: median 66 days, range 18–254, a missed day did not hurt), dark patterns (Mathur 2019; Di Geronimo 2020: 95% of 240 apps; EU DFA COM(2026) 1100).

## What we take

- **The Itch** → capture at the moment of the thought: global shortcut, tray/quick capture, quick note; copy that speaks to the feeling ("Keep it" / "Catch the thought"), never "We miss you".
- **The Lazy Thumb** → one-tap core action, one primary action per screen, "Keep it" as the default.
- **The Paved Path** → the default is the design: Home opens on the focused thinkbar; types, states, relations and tags are inferred with a one-tap override; every choice has a sensible default.
- **The Piggy Bank, honestly** → the vault is the person's: local-first, exportable in one click, nothing expires; growth shown as competence.

## What we reject

- **The Slot Machine** — no variable rewards, mystery boxes, loot-box reveals or "anticipation" mechanics. The only legitimate surprise is explainable discovery in the person's own material.
- **The Bottomless Pit** — no infinite scroll, autoplay, auto-refill or "never tell them it's over". Good endings: "Done for now", visible ends, explicit "Load older", "All caught up".
- **Loss-framed lock-in** — no "you'll lose it", no artificial decay, no streak-loss threats.
- **Surveillance personalisation** — local-only inference from the person's own vault; no telemetry by default.
- **Manufactured internal triggers** — no guilt copy, no notification-driven "training".

## Counter-examples

| Don't | Do |
| --- | --- |
| "You haven't opened the app in 3 days — we miss you!" | Nothing, or (opt-in) "Your note on X is still open." |
| A binary streak that resets to 0 after one missed day | "Written 5 of the last 7 days"; any small capture counts |
| Random "mystery" rewards / loot-box reveals | "On this day", set-aside resurfacing, graph neighbours — real material, with a "why this" line |
| A feed that silently appends more cards | A list with a visible end, a count of what was done, one optional "Load older" |
| "Your 47-day streak and 312 XP will be lost if you don't return today." | "Your vault grew by 4 notes this week — export it any time; nothing here expires." |
| An empty Home with a menu and a classification form | One focused capture field; save first, infer later, one-tap override |
| "Confirm-shaming: No thanks, I don't want to grow." | "Not now" — neutral, equal weight |

## Bottom line

The clearest statement in the corpus of the manipulation side of the line — and the best list of what **not** to do. Take the vocabulary and the pull mechanics (cue → one-step action → real reward → repetition in the person's own context); refuse the slot machine, the bottomless pit and the loss-framed piggy bank.
