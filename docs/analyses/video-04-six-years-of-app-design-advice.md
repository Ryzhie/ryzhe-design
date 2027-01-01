# V4 — *6 Years of Brutally Honest App Design Advice in 18 Minutes* (App Breakdown)

**Source:** https://www.youtube.com/watch?v=x68ZPO8lJ4E · App Breakdown
**Type:** practitioner video essay · **Evidence grade:** B/B− for the studies; C/D for the heuristics' evidence
**Analysed:** 2026-12-31 · full trace: `docs/research/studies-deep-dive.md` Part 4
**Rishi's note:** "a really important one" — the laws must reflect all six pieces.

## What it says (chapters)

1. **Choose useful over pretty** (0:44) — the 2012 app-review study: >50% of worst reviews are "broken / crashed / doesn't do what I needed"; polish complaints ~3 in 100.
2. **Keep only one thing unique** (4:01) — von Restorff 1933: one item that stands out is remembered; it only works because everything else is similar.
3. **Highlight one thing at a time** (6:53) — "if I'm highlighting more than two things, I probably don't know what I should be highlighting"; ask what the user needs to do right now.
4. **Trust numbers over opinions** (9:25) — Obama's $60M A/B test (family photo +40% sign-ups); the "Eat at Joe's" false-consensus study.
5. **Watch real people use your app** (12:27) — five users find 85% of problems; the tapper study (3 of 120 guessed).
6. **Make a lot of bad designs** (15:22) — Apple's 10-3-1; the photography-class quantity parable; 100 Days of UI.

## Claim by claim

| Claim (timestamp) | Primary source | What it really shows | Grade |
| --- | --- | --- | --- |
| "6,000 worst reviews; >50% broken/crashed/doesn't do what I needed; polish ~3 per 100" (01:26) | Khalid, Shihab, Nagappan & Hassan 2015 (IEEE Software): **6,390 low-star reviews of 20 free iOS apps**; functional error **26.68%**, feature request **15.13%**, crash **10.51%**; interface design **3.44%** | functional failures dominate *low-star complaints*; polish is a small slice | B |
| "1933: one item that stands out is remembered better; only because everything else was similar" (04:42) | von Restorff 1933; Hunt 1995 (distinctiveness *relative to context*); Bireta et al. 2008 | the isolation effect is real (lab lists) — one distinctive element per screen | B |
| "More than two highlights = you don't know what to highlight" (06:47) | Treisman & Gelade 1980 (pre-attentive features pop out; conjunctions need serial search); banner blindness (Benway 1998; Burke 2005) | a screen with five competing loud elements gets attention on none; "one thing" is a rule of thumb, not a law | B− |
| "Obama: family photo won every time, ~40% more sign-ups, $60M" (09:32) | Siroker (Optimizely): **11.6% vs 8.26%** sign-up (≈ +40%); "$60M" is a campaign estimate | a real A/B test; the $60M is not a measured causal effect | B− (test) / C ($60M) |
| "Eat at Joe's sign: we assume others think like us" (10:37) | Ross, Greene & House 1977 (Study 3): false consensus; Marks & Miller 1987 review | robust but moderate effect sizes | B− |
| "Watch five people, find 85% of problems" (12:20) | Nielsen & Landauer 1993; Virzi 1992; **Faulkner 2003**: ~85% on average, huge variance (some 5-user groups ~55%; 10 users ~95%; 20 ~98%); **Hwang & Salvendy 2010: 10±2** for 80% | 5 is a budget heuristic; **5–10 per round** | B− |
| "Tappers expected half to guess; 3 of 120 guessed" (12:20) | Newton 1990 unpublished dissertation (120 songs, 3 guessed); Camerer et al. 1989; Gilovich et al. 1998 | the curse of knowledge is real; the study is small and unpublished | C |
| "Apple does 10 mockups → 3 → 1" (15:17) | Kocienda 2018 (insider anecdote) | consistent with parallel-prototyping research, not a study | D |
| "Photography class: quantity group made the best pictures" (15:51) | Bayles & Orland, *Art & Fear* (1993) — a parable the video admits is not a study | no study | D |
| Parallel prototyping / fixation / practice | Dow et al. 2010: 3 parallel prototypes rated **μ = 24.4 vs 21.7**, more divergence, higher self-efficacy; Jansson & Smith 1991 (design fixation); Ericsson 1993; Macnamara et al. 2014: deliberate practice explains 26%/21%/18%/4%/<1% of variance | generate multiple options in parallel; volume plus feedback beats perfectionism | B− / B |

## What we take (and where it lives)

- **Useful over pretty** — ship the core before polishing; a broken save or a lost note is the one-star event. Keep the craft on top. (`taste.md`; `checklists/polish.md`)
- **Keep only one thing unique** — one signature element per surface, used consistently; everything else familiar and quiet. For Aswattha the signature is the block forms + the Canopy. (`taste.md`; `components.md`)
- **Highlight one thing at a time** — one primary action, one loud thing per screen; quiet baseline. (`taste.md`; `components.md`)
- **Trust numbers over opinions** — measure contrast, sizes, timings, hit areas, focus stops; test real behaviour; receipts over adjectives. Know the limits of A/B (power, local maxima, metric myopia — Kohavi et al. 2020). (`checklists/slop-test.md`)
- **Watch real people use it** — 5–10 people per round, silent, non-leading, on the real task; any hesitation over two seconds is a finding. (`checklists/polish.md` review procedure)
- **Make a lot of bad designs** — 3–5 cheap directions in parallel before committing; iterate in the prototype, not in the app. (`taste.md` weekly craft loop)

## What we reject

- "Five users find 85%" as a law; "5 people said it was great" as a test.
- Apple 10-3-1 and the photography parable as evidence.
- "$60M" as a measured effect; "trust numbers" as "ignore craft".
- "Make every screen special" (the video's own counter-example: custom tab bar, moved back button, novel icons).

## Counter-examples

| Don't | Do |
| --- | --- |
| A beautiful note editor that loses text on crash | Local-first save before UI confirmation + undo + the craft on top |
| A novel back button, custom tab bar and bespoke icons on every screen | Native, familiar navigation; spend the craft on the one thing that is Aswattha — block forms and the graph |
| A Home with five filled buttons and a carousel | Home opens on the focused thinkbar; "where you left off" is quiet; one tended idea |
| "Our team loves the video hero, ship it." | Test the photo vs the video with real people; measure sign-up; ask *why* the photo won before generalising |
| "We showed 5 people and they said it was great." | "We watched 5 people try to capture a thought and link it; 3 hesitated at X; we fixed X and re-tested." |
| "We polished one Home screen for three weeks." | "We generated five Home directions, tested three with five people, and shipped the one that won on the checklist." |
| "We can only show 7 tags because Miller." | Show the 3 most relevant tags + "more" — attention is the constraint, not a magic number |

## Bottom line

The most evidence-friendly video of the nine: two real papers with accurate numbers, one real classic experiment, and useful heuristics whose evidence is weaker than the telling. All six pieces are laws in this repository; the folklore is named as folklore.
