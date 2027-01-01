# V9 — *How Addictive Apps Are Made* (Tim Gabe)

**Source:** https://www.youtube.com/watch?v=AnL49w4yIOw · Tim Gabe · Feb 2026 · 13:35
**Type:** practitioner video essay · **Evidence grade:** C/D for the framework; X for the manipulation layer
**Analysed:** 2026-12-31 · full trace: `docs/research/studies-deep-dive.md` Part 9
**Rishi's note:** add to the registry + analyses — the three specific layers, the double-diamond approach and nuances, and the last layer "apps like Duolingo almost abuse to keep people hooked"; what we take and what we refuse (Duolingo-style abuse), counter-examples.

## What it says

Three layers:

1. **Experience foundation** — help people get their jobs done smoothly; the **double diamond** design process (explore horizontally before going deep vertically).
2. **Interface boosting** — the **50 ms trust test**; strong, high-contrast colour on elements that drive revenue; primary CTAs pop, secondary actions fade.
3. **Emotional design integration** — Duolingo celebrates progress, makes you feel guilty for missing days, creates emotional investment; Freecash's tiered diamonds: "if they're not careful, their whole progress can go lost in a very visually demoralizing way, which makes them not want to do that"; a note-taking app's daily branded moment; onboarding emotional connection for a web3 app.

## Claim by claim

| Claim (timestamp) | Primary source | What it really shows | Grade |
| --- | --- | --- | --- |
| "Many founders follow the classic double diamond… the most proven way to reach startup success" (00:38) | UK Design Council 2004/2005 (Discover → Define → Develop → Deliver; diverge → converge twice) | a heuristic/process map, not an empirically validated method; design-thinking evidence is contested | D |
| "People make trust decisions within 50 ms of seeing your app; a clean interface signals reliability and competence… trick your user's subconscious into feeling safe" (05:20) | **Lindgaard et al. 2006**: 50 ms → **visual appeal** ratings correlated with longer exposures; **Willis & Todorov 2006**: 100 ms face trait judgements; Todorov et al. 2008 | first impressions are fast and aesthetic, not trust decisions; trust is built by the first error recovered, the first save that held | B− (appeal) / X (as stated) |
| "Strong high-contrast colours on elements that drive revenue; CTAs pop; secondary actions fade; reduce contrast on less important content" (07:03) | Treisman & Gelade 1980 (pre-attentive processing); WCAG contrast thresholds; HIG `accessibility.md` | one high-emphasis action per screen; quiet secondary; contrast floors; never colour-only state | B (salience) / C (conversion framing) |
| "Duolingo celebrates progress, makes you feel guilty for missing days… Freecash tiered diamonds… their whole progress can go lost in a very visually demoralizing way" (08:30) | Norman 2004 (emotional design); Isen et al. 1987; **loss aversion**: Tversky & Kahneman 1992 λ = 2.25, **Walasek et al. 2024 λ = 1.31 [1.10, 1.53]**; Arkes & Blumer 1985 (sunk cost); Thaler 1980 (endowment); Duolingo backlash (Yahoo/tech, Mashable, Reddit); Van Essen & Van Ouytsel 2023 | the clearest statement of the manipulation playbook: make progress visible, then make the person fear losing it; the honest version makes progress visible and *theirs* | B (loss aversion, smaller) / X (manufactured loss) |
| "We frontloaded emotional connection during onboarding for a trust-sensitive web3 audience" (12:20) | practitioner case; Lee & See 2004 (trust calibrated by performance, process, purpose); Dietvorst et al. 2015 (one visible error destroys trust); Fröhlich et al. 2021 | trust is built early and lost fast; onboarding can establish competence and calm; charm without substance is manipulation | D (case) / B− (principle) |

## What we take

- **The experience foundation**: understand the person's real moment before designing; explore multiple directions before choosing (Dow et al. 2010); then converge and verify. The double diamond is a useful workshop map — not evidence.
- **Contrast and hierarchy for one primary action**: the primary action is the most salient thing; secondary/tertiary quieter; text meets the contrast floors; colour never the only cue.
- **Emotional design in service of the work**: the quiet satisfaction of a thought captured, a link made, a word owned, the Canopy growing; a real end to a session.
- **First-run reliability**: the first screen is the working app; the first capture is saved before anything else; trust through reliability (saves hold, errors recover).

## What we reject

- **The 50 ms "trust decision"** (it measured visual appeal).
- **The double diamond** as "the most proven way".
- **Duolingo-style guilt** and loss-framed "demoralizing" resets — the last layer "apps like Duolingo almost abuse to keep people hooked".
- **"Trick the subconscious"**; polish as a substitute for reliability.
- **Loud CTAs for monetisation** and low-contrast grey text below the floor.
- **Emotional priming** as a substitute for a working product.

## Counter-examples

| Don't | Do |
| --- | --- |
| "We ran the double diamond, so the design is validated." | "We watched 5 people, generated 5 directions, tested 3, and verified the states." |
| A slick splash screen over a fragile save | The first screen is the working app; the first capture is saved before anything else |
| Three filled buttons and a red "Upgrade" pill on Home | One filled primary ("Keep it"), quiet secondary actions, contrast checked |
| "Don't lose your 3-day streak — your progress will reset!" | "Your vault is yours; it grows as you think. Nothing resets." |
| A five-screen "welcome to your calm mind" tour | The person writes one thought in the first 10 seconds and sees it saved in their vault |
| "You broke your rings — you're 48% more likely to sleep badly!" | "You've written 4 days this week; the thread is here when you want it." |
| Low-contrast grey text to "reduce contrast on less important content" | The muted ink floor (≥4.5:1) for all text; hierarchy by size/weight/position |
| "Progress can be lost in a very visually demoralizing way" | Export in one click; nothing expires; growth as competence |

## Bottom line

The most explicitly manipulation-oriented video in the corpus, with the thinnest evidence: the 50 ms claim is about visual appeal, the double diamond is a heuristic, and the loss-framing is a dark pattern. Take the experience foundation and the contrast/hierarchy craft; refuse the guilt and the manufactured loss outright — and note that the EU Digital Fairness Act now names several of these patterns as "addictive design".
