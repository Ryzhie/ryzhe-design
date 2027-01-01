# V3 — *How Top 1% Apps Earn Your Second Visit* (Tim Gabe)

**Source:** https://www.youtube.com/watch?v=YA3QpYIKqNI · Tim Gabe
**Type:** practitioner video essay (agency case study: Undertone) · **Evidence grade:** B− for peak–end/resurfacing; D for the case numbers
**Analysed:** 2026-12-31 · full trace: `docs/research/studies-deep-dive.md` Part 3

## What it says

The Undertone case (a therapy-notes app) told as a retention story: the onboarding number was flattering but meaningless (high-intent users); the real leak was the first interaction with the core feature (the mic test dead end) and the long gap between sessions; the one moment people showed up on their own was the **recap**, a median of 10 minutes after a session; the agency built seven things into that moment: hold the thread while they leave (processing in the Dynamic Island), bring them back when the recap is ready, give it a surface worth opening, make them do it themselves ("pull the tape"), pay it off on two sensory channels (confetti + haptic), frame what they just got, and put the ask inside the peak.

## Claim by claim

| Claim (timestamp) | Primary source | What it really shows | Grade |
| --- | --- | --- | --- |
| "Onboarding completion beat the industry average; half who finished never used it for the thing they downloaded it for" (00:00, 01:35) | Undertone client data; Fröhlich et al. 2021 (onboarding improved *perceived usability*, not retention) | onboarding completion is a weak proxy for value, confounded by intent | D (numbers) / C (principle) |
| "People hit record for ~20 seconds, told it's too short, got a wall, never came back" (03:06) | Undertone founder estimate | a first attempt that fails with a punitive message is a classic dead end | D |
| "Median 10 minutes between session end and opening the summary; the one time people show up on their own every week" (05:44) | Undertone's PostHog data | the *pattern* is sound: find the moment of highest intrinsic motivation and design around it | D (numbers) |
| The seven things built into the moment (14:45) | maps to system status (Nielsen #1; Myers 1985), notifications (opt-in only; EU DFA names re-engagement push), aesthetic–usability, IKEA effect (Norton 2012), rituals (Vohs 2013), multimodal feedback (Hoggan 2008), self-reference (Rogers 1977), peak–end (Alaybek 2022) | the second-visit moment as a design bundle: status → notification → surface → effort → payoff → meaning → next step | B− for the bundle; C for confetti |
| "The peak–end rule: you remember an experience by its biggest moment and how it ends" (14:25) | Fredrickson & Kahneman 1993; Kahneman et al. 1993; Alaybek et al. 2022 (174 effect sizes) | holds for *remembered* affective episodes; not a licence for a fake peak | B |
| "Emotional design: UX, UI, branding are table stakes; connection and personality are the difference" (16:26) | Norman 2004; Isen et al. 1987 (positive affect and creative problem solving) | personality in service of the work; reflective level matters most for a thinking tool | C |
| "Aha moment / Facebook 7 friends in 10 days" (lineage) | founder anecdote; no paper or dataset | find your own leading indicators in your own data | D |
| "Habit loops in tools: Readwise Daily Review, Day One On This Day, Anki/FSRS" (lineage) | Cepeda et al. 2006 (254 studies); Roediger & Karpicke 2006; FSRS benchmark (10k users, ~727M reviews); reminiscence bump (Munawar 2018) | resurfacing the person's own material is the strongest evidence-backed return loop | B/B− |

## What we take

- **The second-visit moment.** For Aswattha the moments people return to on their own are: capturing a thought, connecting two notes, crystallising a note, returning to a thread, the daily review/resurfacing. Design those first.
- **A real recap of the person's own thinking**, one effortful act they perform (drag a link to connect, pull the thread to reveal the connection), two agreeing channels (motion + optional sound/haptic, off by default, reduced-motion-safe), and **one next thinking step** — never a payment or a streak extension.
- **Make endings real**: a session ends with a visible change in the vault and a clean "Done for now".
- **Resurfacing from their own material**: "On this day / From your archive", set-aside resurfacing, a review queue that can be paused and says "caught up".
- **Measure outcomes, not DAU**: first captured thought, notes returned to, links made, words owned, sessions ended with a visible change, time-to-resume.

## What we reject

- Confetti for its own sake; celebration on every save.
- "The ask" as a growth prompt inside the peak (purchases, streak extensions, ratings).
- Notification-driven returns with nothing new; re-engagement push (EU DFA names it).
- "Invite 7 friends to unlock the app."
- The agency numbers as evidence.

## Counter-examples

| Don't | Do |
| --- | --- |
| "87% completed onboarding — ship it." | "Did they capture a thought and come back to it within 7 days?" — the metric that matters |
| "Too short to count as a session." | "Saved — here's the start of your note; add to it whenever you're ready." |
| A daily "come back!" notification with nothing new | The person's own recap: "This week you connected 3 notes — here's the thread." |
| A confetti burst and "Rate us 5 stars!" after saving a note | The note settles into the graph with its first neighbour visible; "1 link — open the thread" |
| A celebration animation on every save | Celebration only for genuine milestones (first link, first crystallised note, a word owned) — and a quiet end screen |
| A mascot that guilt-trips you | A quiet, characterful voice in microcopy that respects the person ("Parked. It'll resurface when it's relevant.") |
| "247 cards due — you're falling behind!" | "3 things worth revisiting today — or pause until Monday." |
| "Session length is up 12%." | "Notes returned to (resurfaced and acted on) is up; time-to-resume after a break is 4 s." |

## Bottom line

The *pattern* — find the moment users already show up on their own and design it as the second-visit moment — is genuinely useful, and for a thinking tool the honest version is resurfacing the person's own material. The numbers are agency data; the mechanics mix strong evidence (peak–end, system status, effort/ownership) with weak or absent evidence (the aha moment, "make them pull the tape", confetti).
