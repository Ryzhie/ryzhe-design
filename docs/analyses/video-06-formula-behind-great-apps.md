# V6 — *The Only Formula Behind Truly Great Apps* (Tim Gabe)

**Source:** https://www.youtube.com/watch?v=YS7uOXjmJTA · Tim Gabe · Sep 2026
**Type:** practitioner video essay (editorial) · **Evidence grade:** D as a framework; C for Contra; B− for consistency/craft
**Analysed:** 2026-12-31 · full trace: `docs/research/studies-deep-dive.md` Part 6

## What it says

Scores an AI-built alarm app at four "levels" on three dimensions — **point of view** ("does the app actually stand for something?"), **consistency** ("one system instead of five stitched together"), **execution** ("interesting product craft or thoughtful execution") — each 1–5, and argues AI raises the floor for everyone while the ceiling is human direction/taste. The useful part is the scorecard as a **critique tool**; the weak part is presenting taste/direction as a measured formula.

## Claim by claim

| Claim (timestamp) | Primary source | What it really shows | Grade |
| --- | --- | --- | --- |
| "Four levels; a scoreboard: point of view, consistency, execution, each 1–5" (00:46) | practitioner framework created by the video | useful as a critique lens; not evidence | D |
| "Contra study: best-taste models won on vague briefs; direction-followers won on specific briefs" (02:51) | **Contra Labs, Human Creativity Benchmark** (arXiv 2606.30561; 2026): professional evaluators split into **convergence** (agreement on verifiable dimensions: correctness, hierarchy, prompt adherence) and **divergence** (legitimate disagreement on taste: direction, mood, risk); models tend toward mode collapse; **no current model is reliably both convergent and steerable** | the video's specific "taste wins on vague, direction wins on specific" is a popularised gloss, not the headline | C |
| "Point of view: does the app stand for something?" (00:55) | no direct study; Byron Sharp (penetration, availability, distinctive assets; "differentiation is largely a myth"); Kantar "meaningfully different"; brand purpose research mixed; opinionated software is practitioner | point of view = **distinctiveness + coherence**: a small number of recognisable consistent choices | C/D |
| "Consistency: one system instead of five stitched together" (01:00) | processing fluency (Reber et al. 2004; Alter & Oppenheimer 2009); transfer of learning (Thorndike & Woodworth 1901); mental models (Norman 1988); Nielsen #4 | one type/colour/radius/spacing/easing system lowers learning cost; "consistency → trust" is a plausible chain, not a measured law | B− / C |
| "Execution: is there any interesting craft or thoughtful execution?" (01:04); the 15-second-shake alarm with no snooze (12:07) | Kano 1984; effort heuristic (Kruger 2004; replication mixed, Ziano 2023); peak–end (Alaybek 2022); progress principle (Amabile & Kramer 2011: ~12,000 diary entries, 238 professionals) | execution = making the function match the human moment; test it with people | C/D (alarm) / B− (background) |
| "Level three: every scrap of context at once makes the system come apart" (05:07) | no direct study; Contra relates (convergence vs steerability) | for Aswattha the lesson is about design systems: one direction per screen, enforced by tokens and the checklist | D |
| "Porto Rocha delivered an insane brand on Nano Banana; AI is the ship, human the captain" (10:47) | agency anecdote and opinion | use AI for volume and speed with human direction and checklist verification | D |

## What we take

- **The three questions as a review lens**: does this screen stand for something? does it belong to one system? is there real craft? — run alongside the checklists; the scorecard in `checklists/habit-delight.md` uses them.
- **Direction is a real artefact**: Aswattha's design laws, the Canopy, the type/colour system, the block forms are the direction every screen must honour. Give the model (or a new engineer) those, then verify with the checklist and with people.
- **Consistency = one system**: one type scale, one colour system, one radius/spacing scale, one motion easing, one interaction grammar; "the same product from screen 1 to screen 80".
- **Execution as a weekly craft loop**: one quality fix per week; states checked; 5–10 user tests; parallel directions.

## What we reject

- The 1–5 scores as measurements; "we scored 11/15, ship it".
- "Taste beats execution"; "taste" as a substitute for testing.
- Citing Contra as proof that direction wins — the paper shows a measurement problem (convergence vs divergence), not a formula.
- Purpose-washing: an About page that says "We believe in the power of ideas."
- "Add every cool pattern from every app we like."

## Counter-examples

| Don't | Do |
| --- | --- |
| "We scored 11/15, ship it." | Every screen passes the one-system check and the neglected-states check; a human decided what Aswattha stands for |
| "Prompt the model with 'make it premium' and hope." | Give the model Aswattha's design laws, tokens, block forms and states checklist, then verify with the checklist and with people |
| An About page that says "We believe in the power of ideas." | The app itself looks and behaves like no other thinking tool: block forms read as questions/contrasts/evidence, and the Canopy grows as the vault grows |
| Screen 1 uses 8 px radii, screen 80 uses 14 px and a new grey | One radius scale, one neutral ramp, one easing — checked by a token audit |
| A pretty snooze button on an alarm | An alarm designed for a half-asleep body: the interaction matches the human moment |
| "Add every cool pattern from every app we like." | One system, one easing, one distinctive thing per screen |
| "The model made it, so it's done." | The model generated 5 variants; a human picked one against the design laws; the states and a11y checks passed |

## Bottom line

The most editorial video of the nine: almost every claim is a judgement. The three dimensions are a good **critique lens** and a fair scorecard; they are not a formula. Take the lens and the consistency/craft practices; reject the scores and the taste-over-execution frame.
