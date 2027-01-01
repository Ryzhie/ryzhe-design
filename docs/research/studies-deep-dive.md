# Aswattha studies deep dive — tracing the claims behind the design research to primary sources

**Research pass:** 2026-12-31 · research only; this is a knowledge-base record, not a build log.
**Companions:** the checklists in `references/checklists/` and the source registry in `references/sources.md`.

> Rishi's brief: *"for the studies and researches mentioned, you have a go at researching deeper into them and getting your own analysis of them on top of gaining understanding from what the video is telling you to do…"*

This document does five things for every claim the nine videos make:

1. **What the video actually says** — quote or close paraphrase with a timestamp from the transcript.
2. **What the primary source actually found** — citation, method, sample, effect size (or an explicit "no primary source located").
3. **Evidence quality and replication** — graded, with critiques and failed replications named.
4. **Our own analysis** — what holds, what is overstated, what is folklore, and whether the technique is *pull* (serves the person's own goal) or *manipulation* (serves the product against the person).
5. **What Aswattha takes and what it rejects** — a concrete rule or feature, or a concrete refusal, plus a **counter-example** ("what NOT to do → what to do instead").

It ends with **the 10 findings that should shape Aswattha's design** and **the 5 popular claims we will not build on**, then an appendix of all counter-examples and the full source list.

---

## How to read the evidence grades

| Grade | Meaning | What it can carry |
|---|---|---|
| **A** | Meta-analysis or many independent replications / large field experiments / regulatory text | A design rule with confidence; still check context |
| **B** | One or more good peer-reviewed studies (experiment, longitudinal, large-N survey) with some replication or converging evidence | A rule, with the boundary conditions named |
| **B−** | Solid study but single-paper, lab-only, company-run, or mixed findings | A default, to be tested on our users |
| **C** | Single small study, cross-sectional survey, correlational data, benchmark/preprint, or practitioner research | A hypothesis or a nudge, never a law |
| **D** | Anecdote, agency case study, company claim, founder story, quote, or "no primary source located" | Storytelling; do not cite as evidence |
| **X** | Failed replication, contradicted by better evidence, or a known myth | Refuse; replace with the accurate version |

Where a video's claim is *true in the source but wrong in the telling*, the entry says so explicitly (e.g. the Apple Watch "49.5% completion drive" claim is real data about a **standing reminder**, not about rings; the Duolingo "3.3%" is a **relative Day-14 retention lift** from a company A/B test, not "retention" in general).

**What was searched.** OpenAlex (metadata + abstracts) for ~110 queries; targeted web search for news, company claims, retractions and replications; direct fetches of the primary PDFs/pages where accessible (Johnson & Goldstein 2003; Nunes & Drèze 2006; Duolingo's streak post; Apple ML's AHMS paper; Kurosu & Kashimura 1995; the Design Theater benchmark; Contra's Human Creativity Benchmark; the Habitica paper; the 2024 gamification meta-analysis; the 2024 loss-aversion meta-analysis; the Khalid et al. thesis table). Where a claim could not be traced, the entry says "not located" rather than inventing a citation.

**The nine videos and their transcripts** (all fetched to `the transcript archive `):

| ID | Video | Length | Role |
|---|---|---|---|
| V1 | App Breakdown — *How to design an app SO addictive people can't stop using it* (`NHIq3HnokOI`) | ~15:15 | The six-step addictive framework |
| V2 | Tim Gabe — *The Psychology of Premium Apps* (`8EAYZe6y3I8`) | ~10:10 | Premium signals, neglected states, recovery |
| V3 | Tim Gabe — *How Top 1% Apps Earn Your Second Visit* (`YA3QpYIKqNI`) | 19:35 | Undertone case: the second-visit moment |
| V4 | App Breakdown — *6 Years of Brutally Honest App Design Advice in 18 Minutes* (`x68ZPO8lJ4E`) | ~18:30 | Six design laws |
| V5 | Tim Gabe — *I Studied 500+ Gamified Apps (Here's What Actually Works)* (`LXX_qOA5D8E`) | ~12:40 | PBL fallacy, streaks, completion drive |
| V6 | Tim Gabe — *The Only Formula Behind Truly Great Apps* (`YS7uOXjmJTA`) | ~14:15 | Four levels: point of view, consistency, execution |
| V7 | Enrico Tartarotti — *Behind The Scenes Of Linear's INSANE Design* (`icRjQePEa_A`) | 32:56 | Linear's craft loop and opinionated software |
| V8 | Tim Gabe — *What Founders Can Learn From Apple's Design Domination* (`doiaMtD80p8`) | ~14:10 | Physics, cues, micro-feedback, math |
| V9 | Tim Gabe — *How Addictive Apps Are Made* (`AnL49w4yIOw`) | ~13:35 | Three layers, double diamond, 50 ms, loss-framed progress |

Plus the two Apple HIG skills cloned on the build machine (`the apple-design-skill clone`, 124 HIG pages + tokens/contrast; `the HIGAgentSkills clone`, 156 distilled pages) audited in Part 10.

---

## Executive verdict — what the evidence actually supports

**The strongest evidence in the whole corpus is unglamorous.** It is about *speed, defaults, one-thing-at-a-time, error recovery, forgiveness, repetition in context, and ownership of one's own work*. The weakest and most dangerous claims are the ones the videos sell hardest: variable-ratio slot-machine rewards, never showing a way out, loss-framed piggy banks, and pop-gamification numbers that turn out to be about something else.

| Claim cluster | Video(s) | What the source really shows | Grade | Verdict for Aswattha |
|---|---|---|---|---|
| Hook model / Fogg B=MAP | V1 | Conceptual syntheses, no peer-reviewed validation of the Hook loop; Fogg's model is a scoping-review-level framework, not a causal law | C/D | Useful vocabulary; not a law. Take trigger→action→investment as *design questions* |
| Variable-ratio reinforcement | V1, V5 | Robust in operant conditioning (Ferster & Skinner 1957); near-miss and LDW effects real in gambling (Clark et al. 2009) | A (mechanism) / X (ethics) | **Reject as a product mechanic.** It is the definition of manipulation in a thinking tool |
| Zeigarnik effect | V1 lineage | 2025 meta-analysis: **no memory advantage** for unfinished tasks; a general *resumption* tendency (Ovsiankina) remains | X (memory) / B− (resumption) | Use "unfinished threads" as resumption cues, never as anxiety |
| IKEA effect | V1 lineage | Real lab effect (Norton et al. 2012); requires **successful completion**; children show it (Marsh et al. 2017) | B− | Let people build their own vault; never let a failed action feel like wasted effort |
| Endowed progress | V1 lineage | Car-wash field experiment: 34% vs 19% completion (Nunes & Drèze 2006) | B | Frame progress on real work already done; no fake stamps |
| Goal-gradient | V1 lineage | Café card data: purchases accelerate near the goal; 12-stamp-with-2-bonus beats 10-stamp (Kivetz et al. 2006) | B | Show distance-to-done for things the person chose to finish |
| Flow | V1 lineage | Construct sprawl: 34 questionnaires, 63 dimensions; operationalisation inconsistent | C | Take the conditions (clear goal, immediate feedback, challenge match); don't cite it as proof |
| Attention (Mark) | V1 lineage | ~47 s average screen attention (her logging studies, since 2004); ~23 min to resume (Mark et al. 2005); interruptions cost stress (2008) | B− | Design for interruption and return; one thing at a time; quiet baseline |
| Habit formation (Lally) | V1 lineage | 96 volunteers; median 66 days to 95% automaticity, range 18–254; missing one day did not materially hurt | B− | Forgiving rhythm, not a streak cliff; smallest act counts |
| Dark patterns | V1, V5, V9 | 1,818 instances on ~11K shopping sites (Mathur 2019); 95% of 240 apps contain ≥1 (Di Geronimo 2020); EU Digital Fairness Act proposal (Nov 2026) names streaks, variable rewards, infinite scroll, autoplay | A | Hard refusals; a written dark-pattern line |
| Packaging "2010/2021 studies" | V2 | Vague; real packaging literature is about cues and premiumness (e.g. Romeo-Arroyo et al. 2022, n=741) | C/D | Aesthetic cues matter; "evidence of quality" is the real premium |
| Design theater | V2 | 120 interfaces by 5 generative-UI tools: **>25%** of stated design rationales not implemented (34% for functional requirements) | B− | The neglected states are the product |
| Aesthetic–usability effect | V2 | r = 0.589 between beauty and apparent usability (Kurosu & Kashimura 1995, 252 raters); later studies mixed and bidirectional | B− | Aesthetic craft is real; it does not replace usability |
| York 2009 layout study | V2 | **Not located**; the specific claim is unverified | D | Use change-blindness/overconfidence evidence instead |
| Service recovery paradox | V2 | Meta-analysis (de Matos et al. 2007): positive on **satisfaction**, **not** on repurchase/WOM/image | B− | Recovery is worth designing — for satisfaction, not as a growth hack |
| PwC 32% one bad experience | V2 | PwC 2018 survey, 15,000 consumers, 12 countries; industry data | C | Directionally useful; not a law |
| Doherty 400 ms; Nielsen 0.1/1/10 s | V2 lineage | Doherty & Thadhani 1982 IBM report; Nielsen 1993 from Miller 1968 / Card et al. 1991 | B | <100 ms feels instant; <1 s keeps flow; >10 s loses attention |
| Fitts's law | V2 lineage | Robust motor law (1954; MacKenzie 1992; ISO 9241-9) | A (motor) | Bigger, closer, edge-pinned targets; don't over-extend to non-pointing |
| Hick's law | V2 lineage | Choice reaction time law (1952; Hyman 1953; Proctor & Schneider 2018 review) | A (RT) / C (menus) | Fewer choices helps reaction time; it is not a menu-size law |
| Miller 7±2 | V2 lineage | Memory span, not menu capacity; Cowan 2001: ~4±1 chunks | X (as used) | Never cite 7±2 to cap menus or blocks |
| Peak-end rule | V2, V3 | Meta-analysis of 174 effect sizes: large and robust (Alaybek et al. 2022); duration neglect common | B | End interactions well and make the peak meaningful — never as a trick |
| Undertone case | V2, V3 | Agency case study, client numbers, no public dataset | D | Use the *pattern* (the second-visit moment), not the numbers |
| Facebook 7 friends in 10 days | V3 | Founder talk; no paper, no public dataset; correlation not causation | D | Find our own activation moment with our own users |
| Spacing/testing effect | V3 | Cepeda et al. 2006 meta-analysis (254 studies); Roediger & Karpicke 2006; FSRS open benchmark (10k Anki users, ~727M reviews) | B | Review queue and resurfacing are evidence-backed; the scheduler is engineering, not magic |
| Useful over pretty (Khalid 2015) | V4 | 6,390 low-star reviews, 20 iOS apps: functional error 26.7%, feature request 15.1%, crash 10.5% (>50%); interface design 3.4% | B | Ship the core; polish is not a substitute for working |
| Von Restorff 1933 | V4 | Isolation effect is real (Hunt 1995); context-dependent | B | One distinctive thing per screen; everything else conventional |
| "Trust numbers" / Obama $60M | V4 | Photo vs video: 11.6% vs 8.26% signup (≈+40%); $60M is a campaign estimate; false-consensus research explains why teams pick the loser | B− (A/B) / C ($60M) | Test with real people; know the limits of A/B (power, local maxima, metric myopia) |
| 5 users find 85% | V4 | Nielsen/Landauer 1993; Virzi 1992; **Faulkner 2003**: 5 finds ~85% on average but huge variance; 10±2 for 80% (Hwang & Salvendy 2010) | B− | Test with 5–10 real people per round; don't treat 5 as a law |
| Tapper / curse of knowledge | V4 | Newton 1990 dissertation: 120 songs, 3 guessed (2.5%) vs ~50% predicted; unpublished, small | C | Watch real people; shut up; don't explain |
| Make a lot of bad designs | V4 | Art & Fear parable is fiction (the video admits it); parallel prototyping improves outcomes (Dow et al. 2010); deliberate practice explains 26%/21%/18%/4%/<1% of variance (Macnamara 2014) | C | Generate many, test in parallel, keep the reps |
| PBL fallacy / overjustification | V5 | Deci, Koestner & Ryan 1999 (128 experiments): expected tangible rewards undermine intrinsic motivation; Cameron & Pierce counter-tradition; Li et al. 2024: g=0.257 overall, competence g=0.277 | B (with debate) | No points/badges/leaderboards for thinking; build competence signals |
| LinkedIn / Foursquare / Google News badges | V5 | LinkedIn retired gold Top Voice badge Oct 2024; Foursquare split into Swarm 2014; Google News badges killed Oct 2012 (as "low use", not for the video's reason) | B (dates) / D (motives) | Badges age badly; don't build identity on them |
| Strava | V5 | 180M users, 14B kudos in 2025 (company data); kudos ↔ running frequency (Franken et al. 2022, 5 clubs, RSiena); "winnability 2022 study" **not located** | B− / D | Local, winnable, social acknowledgment is a pull mechanic; verify numbers |
| S-curve gamification | V5 | Frontiers in Psychology 2025: cross-sectional survey, N=632 students, self-reported intention | C | Less is more is plausible; don't cite as causal proof |
| Habitica | V5 | Diefenbach & Müssig 2019: IPA of **one** user + field study of 45; seven counterproductive themes | C | The video's "100% of participants" is false; the warning is still worth heeding |
| Streaks | V5 | Van Essen & Van Ouytsel 2023 (Belgian adolescents, ~2,500, cross-sectional); JCR 2023 broken-streak studies; Decision Lab is a blog; Nevada AG suit Jan 2024; EU DFA 2026 | B− | Streaks optional at most; forgiving rhythm by default; no loss threats |
| Apple Watch 49.5% / 160k | V5 | Nazaret & Sapiro 2022: 76B minutes, >160k AHMS subjects; a **standing nudge** raises standing probability up to 49.5%; ring-closers respond more; sleep 48% is observational | B (study) / X (video's causal story) | Completion cues work when they point at a real goal; don't call it completion drive |
| 2024 Springer meta-analysis | V5 | Li, Hew & Du 2024: 35 interventions, 2,500 participants; overall g=0.257; autonomy 0.638; relatedness 1.776; competence 0.277 | B | Design for competence feedback (real progress), not recognition theatre |
| Contra HCB | V6 | arXiv 2606.30561: convergence vs divergence; no model reliably both correct and steerable | C | Direction/taste is the human edge; the video's specific "vague vs specific brief" framing is a gloss |
| Point of view / differentiation | V6 | Byron Sharp: growth comes from penetration + distinctiveness, not differentiation; Kantar argues "meaningfully different"; purpose research mixed | C | A point of view matters as *distinctiveness and coherence*, not as a slogan |
| Consistency | V6, V8 | Processing fluency (Reber et al. 2004); transfer of learning (Thorndike 1901); Nielsen heuristic #4; brand-consistency evidence mostly correlational | B− | One design system; consistent patterns; break them only on purpose |
| Execution / craft | V6, V7 | Kano 1984; effort heuristic (Kruger 2004; replication mixed, Ziano 2023); peak-end; progress principle (Amabile & Kramer 2011) | B−/C | Craft is testable: watch people, fix blockers, ship small quality fixes weekly |
| Linear's "not what users ask for" | V7 | Linear designers say they talk to customers *and* hold a POV; lead-user research (von Hippel 1986; Lilien 2002) shows users are best at needs, not solutions; "faster horses" quote has no source | B−/D | Ask about problems; design solutions; don't ask users to design |
| Safe triangle / hover intent | V7 | Explained by Fitts (1954) and steering law (Accot & Zhai 1997); practitioner-documented (Smashing 2023) | B− | Keep submenu paths forgiving; delay first tooltip, instant after |
| Menu animation from trigger | V7, V8 | Spatial continuity; JCR 2026: moderate-speed animations minimise perceived wait (convex); Material 200–300 ms | B− | Animate from the trigger; 150–300 ms; animate what explains, not everything |
| Local-first sync / no loading | V7 | Kleppmann et al. 2019 (position paper); Card et al. 1991; Myers 1985 (progress indicators); Doherty 1982 | B | Local-first; optimistic UI; skeletons; determinate progress |
| Rubber-band overscroll | V8 | 1:1 touch transfer functions maximise perceived direct control; elastic edge UIST 2015 improves precision/cueing; WWDC 2018 fluid interfaces | B− | Physics-based, interruptible, reduced-motion-safe overscroll |
| Squircle / golden ratio / 3-tap | V8 | Squircle: no direct study; curved-preference is modest (Bar & Neta 2006); golden ratio myth (Markowsky 1992); 3-click rule false (NN/g) | C/D/X | Squircle as brand craft; drop golden ratio and 3-tap as "science" |
| iOS 17 77% vs Android 14 13% | V8 | Real figures (Apple/9to5Google, 2024); causal story unsupported | B (numbers) / D (cause) | Nothing to take; platform update policy explains it |
| 50 ms trust decision | V9 | Lindgaard et al. 2006: 50 ms **visual appeal** ratings, not trust; Willis & Todorov 2006: 100 ms face judgments | B− / X (as stated) | First impressions are fast and aesthetic; they don't decide trust |
| Double diamond | V9 | Design Council heuristic (2004/05); no empirical validation | D | Use as a workshop map, not evidence |
| Loss aversion / sunk cost | V9 | Tversky & Kahneman 1992 λ=2.25; **Walasek et al. 2024 meta-analysis: λ=1.31 [1.10, 1.53]**; sunk cost (Arkes & Blumer 1985) | B (smaller than claimed) / X (loss-framed design) | Never manufacture loss; ownership and export are the honest version |

---

## Part 1 — V1: App Breakdown's six-step "addictive" framework (`NHIq3HnokOI`)

The video's structure: **The Itch** (internal/external triggers, Hooked), **The Lazy Thumb** (Fogg, make the core action one tap, lower the bar for "done"), **The Paved Path** (defaults, organ donation, pick the next option for the user), **The Slot Machine** (variable rewards, Skinner, Tinder), **The Bottomless Pit** (Aza Raskin, infinite scroll, no stopping cues), **The Piggy Bank** (investment, personalization, "very aware that they can lose if they never come back"). It is a lucid piece of marketing craft. It is also the clearest statement in the corpus of the manipulation side of the line — and the evidence for the underlying mechanisms is a mix of solid (variable schedules, defaults, attention cost), weak (Zeigarnik memory), and unverified (the numbers).

### 1.1 "The average person has 93 apps on their phone, but on any given month they only open about half of them" — 01:00

**Primary source:** No primary study located. The closest public data: TechCrunch (2014) reporting that consumers use roughly two dozen apps per month; industry reports (App Annie/Sensor Tower, Comscore) vary widely by year and market. **Grade D.**

**Analysis:** The rhetorical job is done by any plausible number; the exact 93/half is unverifiable. What is well established is the retention baseline: most downloaded apps are abandoned quickly (Andrew Chen's widely-cited retention curves; the industry rule that losing ~80% of users in 90 days is normal). **Aswattha take:** none from the number; the useful fact is that *being remembered at all is the hard part*, which is why capture must live where the thought happens (global shortcut, tray, quick note), not behind an icon.

**Counter-example:** NOT: "We need push notifications because users forget we exist." → INSTEAD: make the moment of need reachable in one keystroke from anywhere on the desktop, and let the person's own unfinished material bring them back.

### 1.2 "There's this great book called Hooked… external triggers… internal triggers, which are feelings" — 01:23; "BJ Fogg runs a behavioral design lab at Stanford… motivation goes up and down… what you can control is how easy it is to take action" — 03:40

**Primary source:** Eyal & Hoover, *Hooked: How to Build Habit-Forming Products* (2014) — a practitioner synthesis (trigger → action → variable reward → investment). No peer-reviewed validation of the Hook model as a causal loop exists. Fogg's Behaviour Model (B = MAP; Fogg 2009; *Tiny Habits* 2020) is a conceptual framework; a 2025 scoping review of Fogg-model applications in health (Anselmi et al., PubMed 41088011) finds many applications but limited causal tests. Jason Hreha (a behavioural scientist who worked with Fogg at Stanford) published a detailed critique, *"Hooked: How to Build Habit-Forming Products Is Wrong"* (The Behavioral Scientist, 2022/2026), arguing the book is not a research-backed overview and its loop mis-specifies habit formation. **Grade C/D.**

**Analysis — what holds:** the *questions* are good. Internal triggers (boredom, curiosity, "I'll forget this") are real and under-used by product teams; making the action easy (Fogg's ability axis) is supported by decades of behaviour-change work (implementation intentions, Gollwitzer & Sheeran 2006 meta-analysis: d ≈ 0.65; choice architecture). **What's overstated:** the Hook loop presents a descriptive taxonomy as a mechanism and implies that a product can *install* an internal trigger; the habit literature (Lally 2010; Gardner, Rebar & Lally 2022) says habits form through repetition in a stable context, not through a four-step funnel. **Manipulation vs pull:** a trigger that answers a feeling the person already has ("I have a thought I don't want to lose") is pull; a trigger that *creates* the feeling (boredom → feed; anxiety → streak) is manipulation.

**Aswattha takes:** the Itch → make capture reachable at the moment of the thought (F1–F3 in the habit research pass: global shortcut, tray/quick capture, quick note) and speak to the feeling in copy ("Keep it" / "Catch the thought"), never "We miss you". **Rejects:** manufactured internal triggers, guilt copy, notification-driven "internal trigger" training.

**Counter-example:** NOT: "You haven't opened the app in 3 days — we miss you!" → INSTEAD: nothing, or (opt-in, at the person's chosen time) a single quiet line that names their own unfinished thread: "Your note on X is still open."

### 1.3 "Duolingo used to only count a streak if you completed your full daily goal… moved to counting the streak even if you do just one lesson. As a result, retention went up 3.3%" — 05:33–05:47

**Primary source:** Duolingo's own blog, *"Improving the streak: Forming habits one lesson at a time"* (Anton Yu, 19 Nov 2020). They ran an A/B test separating the daily goal from the streak: one lesson extends the streak. Results: **+3.3% Day-14 retention** (relative), **+1% daily active learners**, and **+10.5% of daily learners on a streak within 20 days**. They also report (correlational) that learners reaching a 7-day streak are 2.4× more likely to continue the next day, and that the change increased learners on 7+ day streaks by over 40%. **Grade B−** (company-run A/B test, self-reported, no peer review; Day-14 retention is a relative lift, not "retention" in the abstract).

**Analysis — what holds:** lowering the bar for "what counts" is a strong, replicable behavioural lever: it matches Lally et al. (2010) — missing one opportunity did not materially affect habit formation — and goal-gradient/endowed-progress research (progress framing increases persistence). **What's overstated:** the video turns a specific, relative D14 lift into "retention went up 3.3%" and implies the streak is the cause of habit; Duolingo's own post notes that streak-chasers can drift to the easiest lesson (the Decision Lab "streak creep" critique). **Manipulation vs pull:** a streak that can be kept by a tiny genuine act is pull-ish; a streak that is designed to become a loss you fear is manipulation.

**Aswattha takes:** the *principle* — any small act of thinking counts toward the rhythm (the habit research pass F4–F6: "Keep it" as one primary action; forgiving rhythm "Written 5 of the last 7 days"); never a binary streak cliff. **Rejects:** streak-loss threats, "you'll lose your 47-day streak" copy, and the loss-framed daily counter.

**Counter-example:** NOT: a binary "day writing streak" that resets to 0 after one missed day (the current Home streak cliff identified in the habit research pass). → INSTEAD: "Written 5 of the last 7 days" + the smallest capture counts + no penalty for a missed day.

### 1.4 "A study done in 2003 around organ donation in Europe… only about 23% of people donate… about 86%… simply because in some countries they have one paved path" — 06:01–06:25

**Primary source:** Johnson & Goldstein, *"Do Defaults Save Lives?"*, Science 302 (2003) 1338–1339. The paper's online experiment: consent to be a donor was **42% under opt-in, 82% under opt-out, 79% under neutral**; across European countries, effective consent rates differ by nearly an order of magnitude and track the default. The video's 23%/86% does not match the paper's figures (it appears to be a garbled average or a second-hand version). **Critique/replication:** Rithalia et al., *BMJ* 2009 (systematic review): the 5 before-after studies (3 countries) all reported increases after presumed consent, but "there was little investigation of other factors"; between-country comparisons are confounded by transplant infrastructure, religion, culture. Steffel, Williams & Tannenbaum (2019, *Behavioral Science & Policy*) review: presumed consent is associated with higher consent/donation/transplantation, but is one factor among many. **Grade B** for the default effect in experiments; **C** for the country numbers; **D** for the video's exact numbers.

**Analysis — what holds:** defaults are one of the most robust findings in behavioural economics (organ donation; 401(k) auto-enrolment — Madrian & Shea 2001; organ-donor experiments). People take the path of least resistance, especially when the decision is unpleasant or effortful. **What's overstated:** the video treats country-level donation rates as a clean natural experiment; they are not (and opt-out countries with presumed consent can still have lower *actual* transplantation rates for logistical reasons). **Manipulation vs pull:** a default that the person would endorse if asked ("Keep this thought") is pull; a default that exploits inertia against their interest is a dark pattern (e.g., default-on notifications, pre-ticked consent).

**Aswattha takes:** the default *is* the design — Home opens on the focused thinkbar; "Keep it" is the default primary action; types, states, relations and tags are inferred with a one-tap override (Design Law 1); every choice has a sensible default. **Rejects:** default-on notifications/telemetry, pre-ticked sharing, and any default that benefits the app against the person.

**Counter-example:** NOT: an empty Home with a menu of options and a form asking the person to classify a note before saving. → INSTEAD: Home opens on one focused capture field; the note is saved first, classified by inference later, with one-tap override.

### 1.5 "In 2024, a lawsuit in Kentucky made some of TikTok's internal documents public by mistake… they call it the habit moment, and it happens exactly after you watch 260 videos" — 08:17–08:35

**Primary source:** Kentucky Attorney General's civil complaint, filed 8 Oct 2024 (24-CI-00824), quoting TikTok internal documents: the "Habit Moment" occurs if a young user has watched **260 videos or more during the first week**; the "Aha Moment" is 20+ videos on day one; the complaint notes videos can be 8 seconds, so "in under 35 minutes an average user is likely to become addicted." **Grade C** — a primary legal document with quoted internal presentations, but an adversarial filing, not a peer-reviewed study, and the "addiction" framing is the plaintiff's.

**Analysis:** This is the most concrete piece of the *repetition* story: habit formation through repeated exposure within a short window. It is consistent with Lally et al. (context-stable repetition) and with the default/effort story (autoplay removes the decision to continue). It says nothing about *whether the content is valuable*. **Manipulation vs pull:** the "habit moment" is engineered with autoplay + an infinite feed + variable rewards; that is the manipulation playbook, and it is exactly what the EU Digital Fairness Act proposal (Nov 2026) lists as "addictive design". **Aswattha take:** repetition matters, but the repetition should be of *the person's own thinking* (capture → connect → return), not of feed consumption; and there must be stopping cues. **Rejects:** autoplay, auto-refill, "never tell them it's over".

**Counter-example:** NOT: "When the list ends, load another list so they never see an end." → INSTEAD: a real end: "Done for now — 6 thoughts captured today", with one optional next thread.

### 1.6 "Skinner… pigeons… variable reward… Tinder's own co-founder has said that this study inspired the swipe" — 08:43–09:38

**Primary source:** Ferster & Skinner, *Schedules of Reinforcement* (1957): variable-ratio schedules produce high, steady response rates and the greatest resistance to extinction (compared with fixed-ratio/interval and continuous reinforcement). This is one of the most replicated findings in experimental psychology. The gambling analogues are real: near-misses increase desire to play (Clark, Lawrence, Astley-Jones & Gray, *Neuron* 2009: 15 healthy volunteers? — the paper reports near-misses rated less pleasant but increased desire to play, recruiting striatal/insula win circuitry; Chase & Clark 2010 extended to regular gamblers); "losses disguised as wins" are miscategorised as wins (Dixon et al. 2010). The "Tinder co-founder" claim is widely reported in interviews (Jonathan Badeen citing Skinner's variable-ratio work as the inspiration for the swipe); I did not locate a primary transcript, so treat as **C/D** attribution. **Grade A** for the schedule effect; **C** for the attribution.

**Analysis — what holds:** unpredictable rewards do drive persistent behaviour — that is why slot machines work. **What's overstated:** the video slides from "pigeons peck" to "make your reward unpredictable and vary when and how large they are", which is a recipe for a gambling mechanic. In a thinking tool, the "reward" is comprehension, connection, and the pleasure of seeing one's own ideas cohere; randomising it corrupts the meaning of the work. **Manipulation vs pull:** variable-ratio rewards are the paradigm case of manipulation (the product's gain is the person's compulsion); the EU DFA proposal explicitly names variable rewards as addictive design. **Aswattha rejects the Slot Machine outright** (as the habit research pass already ruled). The only legitimate variability is *genuine discovery in the person's own material*: a resurfaced note, a neighbour in the graph, a Gardener question that happens to be newly relevant — explainable, not random, and never withheld.

**Counter-example:** NOT: random "mystery" rewards, loot-box-style reveals, or surprise streaks for opening the app. → INSTEAD: "On this day", "Set-aside resurfacing", and graph neighbours — real material the person wrote, surfaced when relevant, with a "why this" line.

### 1.7 "Aza Raskin, the designer that invented the infinite scroll… by his own estimate 100,000 human lives are wasted scrolling every single day" — 10:32–10:43

**Primary source:** Aza Raskin, *ReThinking with Adam Grant* (TED podcast, 14 May 2024): "wastes on the order of a **hundred thousand human lifetimes per day**". Raskin invented infinite scroll around 2006 for blog search (Humanized); he is describing his own invention's misuse, and the figure is his own estimate, not a measurement. **Grade D.** The video's "100,000 human lives" (not lifetimes) and "every single day" are a paraphrase of an estimate.

**Analysis:** The valuable part is Raskin's mechanism argument: "your brain doesn't wake up to ask 'do I want to continue?' unless it gets a stopping cue". That is a plausible and important design claim, consistent with the attention/interruption research (Mark) and the defaults literature. The number is rhetoric. **Manipulation vs pull:** removing stopping cues is manipulation by omission — the person cannot easily choose to stop. **Aswattha takes:** explicit stopping cues and good endings (the habit research pass F13–F15: "All caught up / Done for now", explicit Load more, no autoplay/auto-refill). **Rejects:** infinite scroll, autoplay-next, "never tell them it's over".

**Counter-example:** NOT: a feed that silently appends more cards whenever the person nears the end. → INSTEAD: a list with a visible end, a count of what was done, and a single optional "Load older" button.

### 1.8 "Netflix estimates that their recommendation algorithm saves them a billion dollars a year… canceling Netflix feels like starting over… every time you use them, you leave a little bit of yourself behind… the piggy bank" — 12:49–13:33

**Primary source:** Gomez-Uribe & Hunt, *"The Netflix Recommender System: Algorithms, Business Value, and Innovation"*, ACM TIST 6(4) (2015) — Netflix authors state the recommender and personalisation "save Netflix more than $1 billion per year" (an internal estimate published in a peer-reviewed journal). **Grade C** for the estimate. The "piggy bank" is Eyal's *investment* step plus the **sunk-cost fallacy** (Arkes & Blumer 1985) and **endowment effect** (Thaler 1980; Kahneman, Knetsch & Thaler 1990); the **IKEA effect** (Norton, Mochon & Ariely 2012) is the lab version: people value what they helped build — *provided the build succeeded* (failed completion removes the effect; Marsh, Kanngiesser & Hood 2017 show the bias in 5–6-year-olds and that effort amount and ownership alone don't explain it). **Grade B−.**

**Analysis — what holds:** accumulated personalisation and effort create real switching costs; that is not inherently evil — a vault full of your own thinking *should* be valuable to you. **What's overstated / manipulative:** the video's instruction at 14:49–14:54 — "give them something they can build on every day and that they are very aware that they can lose if they never come back" — is a loss-framed lock-in. The 2024 loss-aversion meta-analysis (Walasek, Mullett & Stewart, *Journal of Economic Psychology* 103:102740) finds λ = **1.31** [1.10, 1.53], far below the canonical 2.25, with much of the data poor quality; and even a real loss aversion does not justify manufacturing loss. **Manipulation vs pull:** the honest version of the piggy bank is *ownership*: the vault is the person's, exportable, local-first, growing visibly with their competence; the dishonest version is "you'll lose your progress if you leave". **Aswattha takes:** the vault is the piggy bank and it is theirs (F16–F18: growth shown as competence, local personalisation, one-click export, never loss-framed). **Rejects:** "very aware they can lose it", artificial decay, locked-in data, and any retention mechanism that depends on fear.

**Counter-example:** NOT: "Your 47-day streak and 312 XP will be lost if you don't return today." → INSTEAD: "Your vault grew by 4 notes this week — export it any time; nothing here expires."

### 1.9 The mechanisms the framework leans on but the video never names

These are the studies the design-research corpus (the habit research pass and the videos' wider lineage) uses to justify the framework; each is traced here because the videos' claims depend on them.

#### 1.9.1 Zeigarnik effect (1927) — "unfinished tasks stick in memory"

**Primary source:** Zeigarnik, *"Das Behalten erledigter und unerledigter Handlungen"*, Psychologische Forschung 9 (1927): interrupted tasks were recalled more often than completed ones. **Replication status:** Ghibellini & Meier, *"Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects"*, Humanities and Social Sciences Communications (2025): **"We found no memory advantage for unfinished tasks but found a general tendency to resume tasks."** The memory effect "has proven particularly difficult to replicate"; it may depend on situational influences (experimenter authority, task involvement) that were more prevalent historically. Wendsche, Weigelt & Syrek (2026, *Anxiety, Stress & Coping*) meta-analyse the modern work-recovery version: unfinished work tasks are positively associated with work-related thoughts during off-job time (k=17, N=2,473 between-person; k=14, N=12,129 within-person). **Grade X** for the memory-advantage claim; **B−** for the resumption/intrusion claim.

**Analysis:** The design-relevant claim is not "unfinished tasks are remembered better" — that failed to replicate — but "unfinished tasks pull to be resumed and intrude on the mind". That is the **Ovsiankina effect** (1928), and it is the honest basis for "pick up where you left off" and for showing an open thread. **Manipulation vs pull:** a visible unfinished thread that the person cares about is pull; a UI that manufactures incompleteness (endless progress bars, "you're only 80% done", daily missions) to create anxiety is manipulation. **Aswattha takes:** resurface the person's *own* unfinished threads ("where you left off", set-aside resurfacing, "3 threads open") and let them close or park a thread with one tap. **Rejects:** artificial incompleteness and "don't let them finish" design.

**Counter-example:** NOT: an endless checklist that never lets the person feel done. → INSTEAD: "3 threads open — close one or park it for later", and a real "Done for now" state.

#### 1.9.2 IKEA effect (Norton, Mochon & Ariely 2012)

**Primary source:** *"The IKEA effect: When labor leads to love"*, Journal of Consumer Psychology 22(3): 453–460 — four experiments (assembling IKEA boxes, origami, etc.): people value their own completed creations more than identical others' creations; the effect depends on **successful completion** (when builders fail, the effect disappears); Mochon, Norton & Ariely (2012, IJRM) show the effect is about **feelings of competence**; Marsh, Kanngiesser & Hood (2017, *Cognition*) find the bias emerging at age 5, not moderated by effort amount, and not explained by ownership alone. **Grade B−** (robust lab effect with clear boundary conditions; not a licence to make users do pointless work).

**Analysis:** The honest use is *real work on one's own material*: writing a note, naming a word, linking two ideas, shaping a block — the person's effort makes the result more valuable to them. The dishonest use is forced labour disguised as engagement (onboarding chores, "complete your profile", meaningless setup). **Aswattha takes:** make the meaningful act small and completable (capture, connect, crystallise, name a word); never require setup labour; if an action fails, keep the person's input and let them retry (failure kills the IKEA effect and trust). **Rejects:** forced configuration, "complete your profile" gamification, and effort for effort's sake.

**Counter-example:** NOT: a 10-step onboarding that asks the person to build a folder tree before they can write. → INSTEAD: write first; the vault organises itself around what they wrote, and they can rename/re-link later in one tap.

#### 1.9.3 Endowed progress (Nunes & Drèze 2006)

**Primary source:** *"The Endowed Progress Effect: How Artificial Advancement Increases Effort"*, Journal of Consumer Research 32(4): 504–512. Field experiment: 300 car-wash loyalty cards; half required 10 stamps, half required 8 — but the 10-stamp card came with 2 stamps already filled. Completion: **34% vs 19%** (p < .01). Lab studies replicate; the mechanism is perceived task completion (the task is framed as *undertaken and incomplete* rather than *not yet begun*), and the effect depends on the reason offered for the endowment and the currency of progress. **Grade B** (one field experiment plus lab studies; independent replications are modest).

**Analysis:** Works when the endowed progress represents something real (you already wrote 3 notes; you already know 2 of the 5 words) and backfires when it is a fake stamp. **Aswattha takes:** show real progress already made at the start of a session ("2 of 3 threads connected", "4 notes this week"), especially at first run; show distance-to-done for things the person chose to finish. **Rejects:** fake stamps, "2 free stamps" tricks, and progress bars for the app's benefit.

**Counter-example:** NOT: a new user sees "0% — start building your graph" with an empty vault. → INSTEAD: first run creates a real note and shows the vault already contains it ("Your vault: 1 note, 0 links — add one thought").

#### 1.9.4 Goal-gradient effect (Hull 1932; Kivetz, Urminsky & Zheng 2006)

**Primary source:** Hull (1932): rats run faster as they approach the goal. Kivetz, Urminsky & Zheng, *"The Goal-Gradient Hypothesis Resurrected"*, Journal of Marketing Research 43(1) (2006): café reward-card data show purchase acceleration as the goal nears; customers given a 12-stamp card with 2 bonus stamps completed the 10 required purchases faster than those with a plain 10-stamp card ("illusionary goal progress"); the effect also predicted retention. Mutter & Kundisch (2014) find badge-driven contribution spikes before the badge in a Q&A community (quantity rises, quality falls slightly). **Grade B.**

**Analysis:** Real and useful for *chosen* goals; the dark side is that it is also the engine of grind and "just one more". **Aswattha takes:** show "2 to go" on a thread the person chose to finish; let them see the end. **Rejects:** endless goalposts and chains that never complete.

**Counter-example:** NOT: "47 more days to your next badge." → INSTEAD: "This note is 1 link away from connecting to the Canopy — link it or leave it."

#### 1.9.5 Flow (Csikszentmihalyi)

**Primary source:** Csikszentmihalyi, *Beyond Boredom and Anxiety* (1975), *Flow* (1990) — experience-sampling studies of people in absorbing activities; conditions: clear goals, immediate feedback, challenge–skill balance, merged action and awareness, sense of control, loss of self-consciousness, altered time. **Critique:** the construct has sprawl — a systematic review found **34 validated questionnaires** measuring **63 different dimensions** (Rosas, Padilla-Zea & Burgos, *Electronics* 2023); operationalisation is inconsistent (PMC7033418); the DFS-2/FSS-2 have validity questions (PMC9581250). **Grade C** as a causal theory of engagement; the conditions overlap with good UX but are not a validated design recipe.

**Analysis:** Flow is best used as a *description of the state we want to protect* (uninterrupted, clear next step, feedback that keeps pace) rather than a claim ("flow makes apps addictive"). The attention research (Mark) is the stronger evidence for protecting concentration. **Aswattha takes:** the conditions — one clear next action, immediate feedback, challenge matched to the person, no interruptions while writing, reduced motion/no hidden animation loops (Design Law 6). **Rejects:** "flow" as a justification for longer sessions or for removing stopping cues.

**Counter-example:** NOT: "Keep them in flow by auto-playing the next thing." → INSTEAD: protect flow while they are writing (no toasts, no re-render storms), and let them end cleanly when they stop.

#### 1.9.6 Attention: Gloria Mark's 47 seconds and 23 minutes

**Primary source:** Mark's research using computer logging of knowledge workers since 2004: average attention on a screen ≈ **47 seconds** (Mark, *Attention Span*, 2023; APA *Speaking of Psychology* podcast 2023: "we started measuring this back in 2004, and we found it to average about 47 seconds, and others have replicated this result within a few seconds"); **23 minutes 15 seconds** average to return to the original task after an interruption (Mark, Gonzalez & Harris, *"No Task Left Behind? Examining the Nature of Fragmented Work"*, CHI 2005); interrupted work is completed faster but with higher stress and frustration (Mark, Gudith & Klocke, *"The Cost of Interrupted Work: More Speed and Stress"*, CHI 2008). **Caveats:** these are averages from specific samples of information workers using logging software, not a universal "human attention span"; the viral "8-second attention span" is a different, non-peer-reviewed claim (Microsoft Canada 2015 citing Statistic Brain) and should not be mixed in. **Grade B−.**

**Analysis:** Holds as a design constraint: people switch screens constantly and interruptions are costly to resume. It argues for *returnability* (state preserved, "where you left off") and against *interruption* (notifications, modals, motion). **Aswattha takes:** restore state on return; one quiet "pick up where you left off" block; no notifications while writing; no animation that pulls the eye; measure "time to resume the thread", not session length. **Rejects:** "since attention is 47 seconds, make everything shorter/feed-like" — the opposite conclusion: a thinking tool should *protect* longer thought, not fragment it.

**Counter-example:** NOT: "Users only have 47 seconds, so break everything into swipeable cards." → INSTEAD: one thread, one screen, state preserved, so a 3-minute thought is not lost to a 47-second attention window.

#### 1.9.7 Habit formation: Lally et al. 2010

**Primary source:** Lally, van Jaarsveld, Potts & Wardle, *"How are habits formed: Modelling habit formation in the real world"*, European Journal of Social Psychology 40(6): 998–1009 (2010). 96 volunteers chose an eating, drinking or activity behaviour to do daily in the same context for 12 weeks; 82 provided sufficient data; the asymptotic model fitted 62, of whom 39 showed a good fit. **Median time to 95% of asymptote: 66 days; range 18–254 days.** Missing one opportunity did not materially affect the habit-formation process. **Limits:** self-report (SRHI), self-selected behaviours, modest N, single study; a 2024 systematic review/meta-analysis ("Time to Form a Habit", PMC11641623) confirms the wide range and high variability. **Grade B−.**

**Analysis:** Holds: habits are context-cued repetitions; the timeline is long and highly variable; one missed day is not a catastrophe. This is the strongest single argument against the binary streak cliff and for a forgiving rhythm. **Aswattha takes:** forgiving rhythm ("Written 5 of the last 7 days"), context cues in the person's own workflow (global shortcut, where the thought occurs), and a small act that counts. **Rejects:** the 21-day myth, streak-loss threats, and "habit" framing that makes the person feel bad on day 3.

**Counter-example:** NOT: "Day 1: 0-day streak; miss a day and start over." → INSTEAD: "Written 5 of the last 7 days — any capture counts; missed days are fine."

#### 1.9.8 Dark patterns: Gray et al. 2018; Mathur et al. 2019; Di Geronimo et al. 2020; regulation

**Primary source:** Gray, Kou, Battles, Hoggatt & Toombs, *"The Dark (Patterns) Side of UX Design"*, CHI 2018 — content analysis of practitioner-identified dark patterns; user value supplanted by shareholder value; designers can become complicit. Mathur, Acar, Friedman, Lucherini, Mayer, Chetty & Narayanan, *"Dark Patterns at Scale"*, PACM HCI / CSCW 2019 — crawl of ~53K product pages from ~11K shopping websites: **1,818 dark-pattern instances, 15 types, 7 categories**; 183 sites with deceptive practices; 22 third-party entities selling dark patterns as turnkey services. Di Geronimo, Braz, Fregnan, Palomba & Bacchelli, *"UI Dark Patterns and Where to Find Them"*, CHI 2020 — 240 popular mobile apps: **95% contain ≥1 dark pattern, average ≥7 types**; online experiment with 589 users: most users do not recognise dark patterns, but can be taught. Gunawan et al. (2021, PACM HCI) — 105 services across mobile/web modalities. OECD (2022) *"Dark commercial patterns"*. **EU Digital Fairness Act proposal**, COM(2026) 1100 final (11 Nov 2026), explicitly targets "addictive design" including infinite scrolling, autoplay, loot boxes, streaks, variable rewards, engagement-optimised recommenders and re-engagement push notifications. **Grade A** for prevalence and regulatory direction.

**Analysis:** This is the external check on the whole V1 framework: the mechanics V1 teaches (variable rewards, infinite scroll, no stopping cues, loss-framed investment) are now named in regulation as addictive design. **Aswattha takes:** the dark-pattern hard lines in the habit research pass (§6.1) as ship-blockers, and the "seven-question ethics test". **Rejects:** everything in the V1 playbook that requires coercion, deception, or exploitation of inertia.

**Counter-example:** NOT: "Confirm-shaming: 'No thanks, I don't want to grow.'" → INSTEAD: "Not now" — neutral, equal weight, no guilt copy.

### 1.10 V1's own counter-example: the video's own advice is the best list of what NOT to do

| V1 instruction | What it is | What Aswattha does instead |
|---|---|---|
| "Make rewards unpredictable and vary when and how large they are" (10:05) | Variable-ratio reinforcement | Real discovery in the person's own material; no random payouts |
| "Never tell them that it's over" (12:34–12:39) | Removing stopping cues | "Done for now", visible ends, explicit Load more |
| "Give them something they can build on every day and that they are very aware that they can lose" (14:47–14:54) | Loss-framed lock-in | Ownership + export; growth as competence; nothing expires |
| "Track every search, every click… treat it as very valuable" (14:15–14:28) | Surveillance personalisation | Local-only inference from the person's own vault; no telemetry by default |
| "Make the button the biggest thing on screen… at the bottom" (05:14–05:28) | One primary action (this part is fine) | Keep the one-primary-action idea; drop the "make it addictive" frame |
| "The best apps start with external triggers and over time associate themselves with the feeling" (02:37) | Trigger conditioning | Capture at the moment of the thought; no engineered cravings |

---

## Part 2 — V2: Tim Gabe, *The Psychology of Premium Apps* (`8EAYZe6y3I8`)

The video's thesis: there is a "marketability ceiling" — good-looking AI-era apps all look the same, and "premium" is not more polish but **evidence of quality**. That evidence lives in three places: what AI omits ("design theater" — neglected states like undo, help, system status), cohesive experiences across screens (not just screen 1 next to screen 80), and service recovery in the worst moments. The strongest parts of this video are the parts that are *not* backed by a single dramatic study: they are convergent design principles (visibility of system status, error recovery, consistency, progressive disclosure) with decades of HCI evidence behind them. The weakest parts are the borrowed numbers.

### 2.1 "The brain doesn't have a premium detector, but it quietly counts every indication that the product is of high quality… the marketability ceiling" — 00:12–00:26

**Primary source:** This is a synthesis of quality-signalling and processing-fluency research, not a single study. Related evidence: **processing fluency** (Reber, Schwarz & Winkielman, *"Processing Fluency and Aesthetic Pleasure"*, Personality and Social Psychology Review 2004; Alter & Oppenheimer 2009): stimuli that are easier to process are judged more positively, more trustworthy, more familiar. **Kano model** (Kano, Seraku, Takahashi & Tsuji 1984): "must-be" qualities (working, no errors) are invisible when present and damning when absent; "attractive" qualities delight when present. **Effort heuristic** (Kruger, Wirtz, Van Boven & Altermatt 2004): more effort → higher quality judgments — but replication is mixed (Ziano, Yeung, Lee, Shi & Feldman 2023, *Collabra: Psychology*: "mixed results for replications of Kruger et al. (2004)'s Experiments 1 and 2"). **Grade C** for the "ceiling" as a named theory; **B−** for fluency/Kano as background.

**Analysis:** "Premium" is a real perceptual judgement and it is mostly *absence of friction plus evidence of care*: things work, state is visible, nothing is lost, the system holds together. That is consistent with the Kano "must-be" logic. It is not a single "ceiling" with a number. **Manipulation vs pull:** signalling quality is pull when the quality is real (undo actually works; errors actually recover); it is manipulation when it is *theatre* (a shiny animation over a broken flow). **Aswattha takes:** the three places are the right three places — neglected states, cross-screen coherence, recovery — and they are already the spine of the coherence pass/the polish research pass. **Rejects:** "premium" as decoration or as a pricing trick.

**Counter-example:** NOT: a glossy onboarding with a broken empty state. → INSTEAD: every state — loading, empty, zero-results, error, offline, slow, long content, undo — designed with the same care as the success screen.

### 2.2 "Packaging studies from 2010 and 2021 showed that appearance makes you choose, but it is the evidence of a quality product that makes it premium" — 01:28–01:40

**Primary source:** No exact pair of "2010 and 2021" studies located; the claim is a gloss on the packaging/premiumness literature. Examples: Immonen (2010, Aalto University thesis) on package cues and premium private-label coffee; Romeo-Arroyo, Jensen, Hunneman & Velasco (2022, *International Journal of Gastronomy and Food Science*): online study n = 741 across four food categories — **symmetry** had a significant positive effect on premiumness; curvature and mark effects varied by category; Song, Fan & Jiang (2026, *Journal of Marketing*): glossiness → preference via "pristineness"/recency perception. General packaging literature (Silayoi & Speece 2007; Underwood 2003; Wells et al. 2007) finds packaging cues influence quality inferences and choice. **Grade C/D** for the video's specific framing.

**Analysis:** "Appearance makes you choose, quality evidence makes it premium" is directionally consistent with Kano (attractive vs must-be) and with the aesthetic-usability literature, but it is a dichotomy, not a finding: appearance *is* part of quality evidence (craft signals care), and poor appearance can stop people reaching the quality at all (Lindgaard 2006). **Aswattha takes:** craft is evidence of care — consistent spacing, one easing, real states, the brand lockup measured to the pixel (Design Law 4). **Rejects:** treating "premium" as a coat of paint or citing packaging numbers as proof.

**Counter-example:** NOT: a beautiful hero screen on top of an app that loses the person's text on error. → INSTEAD: the premium is in the error state: "Your text is kept in Quick note — Try again" with the text intact.

### 2.3 "In mid-2026, researchers gave the same design tasks to five AI-based development tools… about a quarter of these justifications never made it into the interface… 'design theater'" — 01:58–02:30

**Primary source:** Imteyaz, Imteyaz, Rajpal, Shaikh, Muller & Savage, *"Design Theater: A Benchmark for Generative UI"* (arXiv 2607.22928; AIES 2026). Benchmark: **24 UI generation tasks** spanning structural, styling and functional requirements; **120 interfaces** generated by **five generative UI tools**; three metrics. Findings: on average **over 25%** of user-facing design rationales are **not implemented** in the generated interface; the failure rises to **34% for functional requirements**; tools recognise roughly half of the UX principles embedded in prompts (mean 0.54); **four of five tools implement 6% or fewer functional principles**; interfaces converge in visual appearance and layout, with more variation in colour. **Grade B−** (systematic benchmark, single paper, not yet independently replicated; 2026 preprint/conference).

**Analysis:** This is a genuinely useful, recent finding: the stated reasoning of generative UI tools is *plausible theatre* that does not reliably reach the implementation — especially the "unglamorous" functional requirements (undo, system status, error help). It supports the video's point that neglected states are where AI-built products are weakest. **Aswattha take:** treat "the stated design rationale" as a claim to verify against the running app; the neglected-states spec (the coherence pass) and the state checks in the polish research pass/the slop-test pass are the countermeasure. **Rejects:** trusting a design description (or an AI's explanation) without testing the state.

**Counter-example:** NOT: "The AI says it added undo and error handling." → INSTEAD: a Playwright check that triggers an error and asserts the text is preserved and Undo restores it.

### 2.4 "Decades of research show that what is easily perceived is usually evaluated more favorably" — 02:38–02:42 (the aesthetic–usability effect)

**Primary source:** Kurosu & Kashimura, *"Apparent Usability vs. Inherent Usability"*, CHI 1995 short paper (Hitachi Design Center): 26 subjects generated 26 ATM layout patterns; **252 subjects** rated them for apparent usability and beauty on 10-point scales; correlation between beauty and apparent usability **r = 0.589**; "apparent usability is more strongly affected by the aesthetic aspects than the inherent usability." Tractinsky, Katz & Ikar (2000, *Interacting with Computers*): "What is beautiful is usable" — strong correlation in their study. **Mixed later evidence:** De Angeli, Sutcliffe & Hartmann (2006) found usability more important than aesthetics in user preferences; Hamborg, Hülsmann & Kaspar (2014, N=88): aesthetics did **not** affect perceived usability; instead usability affected perceived beauty ("what is usable is beautiful"); Perrig, Ueffing, Opwis & Brühlmann (2023, *Frontiers in Psychology*, N=281): aesthetics had a positive effect on perceived usability **and** on objective performance (questions answered correctly). **Grade B−** (a real, well-replicated association, but bidirectional, context-dependent, and not a single "decades of research" law; no definitive meta-analysis located).

**Analysis — what holds:** people's judgement of usability is contaminated by looks, and looks can also affect performance (via affect/motivation). **What's overstated:** "easily perceived → evaluated more favorably" is processing fluency (Reber et al. 2004) and "what is beautiful is good" (Dion, Berscheid & Walster 1972), which is broader than usability. The practical implication is *not* "make it pretty and people will forgive brokenness" — De Angeli and Hamborg show the reverse can dominate. **Manipulation vs pull:** aesthetics that clarify (hierarchy, contrast, calm) are pull; aesthetics that disguise (pretty error pages, hidden costs) are manipulation. **Aswattha takes:** craft and beauty as real, measurable qualities (Design Law 4) — and the *usability* must be real, because users judge the two together. **Rejects:** using the aesthetic–usability effect to excuse a broken flow.

**Counter-example:** NOT: "The screen looks premium, so the slow save is fine." → INSTEAD: measure the save; then make it feel instant (optimistic UI, local-first) and keep the craft.

### 2.5 "People would check their microphone, press 'stop' and get a message that the recording was too short… 'I was expecting something, but I got nothing… this is where we lose them'" — 02:42–03:08

**Primary source:** Undertone is the agency's client (Sips/Zips — the video series' agency). The quote is from the founders' interview in the video; no independent data. The related general evidence: **error handling and recovery** are among the most important usability factors; Khalid et al. (2015) show functional errors/crashes/feature gaps dominate low-star complaints (see 4.1); Nielsen's heuristic #9 ("help users recognise, diagnose and recover from errors") and #1 ("visibility of system status") are conventions backed by decades of usability practice; **service recovery** research (2.9) shows recovery matters for satisfaction. **Grade D** for the specific case; **B−** for the principle.

**Analysis:** The dead-end pattern — a first interaction with the core feature that punishes the person for trying ("too short — doesn't count") — is a real and common failure (a "wall" instead of a demo). **Aswattha takes:** never punish a first try; show a real result from the smallest attempt (a recap, a link, a rendered block) before asking for more; if something can't be done yet, say what will happen and keep the person's input. **Rejects:** validation walls, "not enough" dead ends, and progress spinners that end in nothing.

**Counter-example:** NOT: "Recording too short — a session needs 10 minutes. Try again." → INSTEAD: record 20 seconds → show a real mini-recap of those 20 seconds ("This is what a session looks like") and invite them to continue.

### 2.6 "A 2009 study by the University of York… while performing a task on a website, the researchers moved the navigation bar from left to right… the time spent on that page more than doubled… most people noticed the changes but still thought it didn't slow them down much" — 04:44–05:20

**Primary source:** **Not located.** Searches of OpenAlex, Google and the web for a 2009 University of York study moving a navigation bar from left to right with doubled page time found no matching paper. The claim is *plausible* in light of related, well-established findings: **change blindness** (Simons & Levin 1998; "change blindness blindness" — Levin, Momen, Drivdahl & Simons 2000: people dramatically overestimate their ability to detect changes); **layout change / interaction cost** research (e.g., "banner blindness" — Benway 1998; "ad blindness" — Burke et al. 2005); and the general finding that users under-report effort ("what people say vs what they do"). **Grade D (unverified).**

**Analysis:** The underlying point — users are poor at noticing and reporting friction; layout changes cost more than they say — is well supported by change-blindness and say–do gap research, but the video's specific numbers ("more than doubled", "2009 University of York") should not be cited. **Aswattha take:** measure behaviour (time-to-complete, error rate, return-to-task) rather than asking "was that easy?"; watch people use it. **Rejects:** citing the York study; treating self-reported ease as evidence.

**Counter-example:** NOT: "Users said the new layout is fine, so it's fine." → INSTEAD: time five people doing the real task before and after; watch where they hesitate.

### 2.7 "When sessions ended, the app would take you to one of two separate screens… without a counter and without a date… we developed one clear template… 'Used two out of two sessions'" — 05:38–06:09

**Primary source:** Undertone case study (agency, unverifiable); the general principle — **consistency and standards** (Nielsen heuristic #4), **internal consistency** of feedback, and **visibility of system status** (heuristic #1) — is long-standing HCI convention (Nielsen 1994; Shneiderman's "consistency" golden rules). **Grade D** for the case; **B−** for the principle.

**Analysis:** Two screens for the same state, without counter or date, is a coherence failure (the video's "screen 80 next to screen 1" point). **Aswattha takes:** one template per state; the same state always looks the same and says the same kind of thing (what happened, how much, when); the "neglected states" spec (the coherence pass). **Rejects:** bespoke one-off screens for the same state.

**Counter-example:** NOT: an empty state that says "No data" in one place and "Nothing here yet!" in another. → INSTEAD: one EmptyState component with a plain sentence and one action.

### 2.8 "In 2014, Google… you lose your connection, and instead of a dead page, you see a little pixelated tyrannosaurus… four years after launch, people were playing it about 270 million times a month" — 06:51–07:15

**Primary source:** The Chrome Dino (launched 2014) is Google's own story; the "270 million times a month" figure is a Google-reported stat (2018, Chrome's 10th anniversary press coverage). **Grade D** (company claim, not independently measured).

**Analysis:** The design lesson is real and does not need the number: a failure state can be *useful or even delightful* rather than a dead end. **Aswattha takes:** error/offline states keep the person's work, explain what happened, and offer the next action (e.g., "Offline — notes still save here" + "Retry sync"). **Rejects:** dead-end error pages and cute distractions over lost work.

**Counter-example:** NOT: "Something went wrong." → INSTEAD: "This source's file moved. It was in ~/Downloads; it isn't there now." + [Locate file…] [Open folder].

### 2.9 "The service recovery paradox… a large 2007 study showed that if a failure is well-repaired, people can remain as satisfied as before it, or even more so" — 07:45–08:04

**Primary source:** McCollough & Bharadwaj (1992) introduced the "recovery paradox" (satisfaction after a well-handled failure can exceed pre-failure satisfaction, under disconfirmation/attribution theories). **The "large 2007 study" is de Matos, Henrique & Rossi, *"Service Recovery Paradox: A Meta-Analysis"*, Journal of Service Research 10(1): 60–77 (2007).** Its finding is more nuanced than the video: the cumulative mean effect of the SRP is **significant and positive on satisfaction**, but **nonsignificant on repurchase intentions, word-of-mouth and corporate image** — i.e. "no effect of the SRP on [behavioural outcomes]". McCollough, Berry & Yadav (2000, JSR) found the paradox holds only under specific conditions (high failure expectations, low recovery expectations, high recovery performance); Ok, Back & Shanklin (2007) report "mixed findings". **Grade B−** (satisfaction only; not a general law).

**Analysis — what holds:** a well-handled failure can leave the person *more* satisfied than before, especially when expectations were low and the recovery is fast, fair and informative. **What's overstated:** the video implies recovery wins loyalty and growth; the meta-analysis says it does not reliably move repurchase/WOM/image. **Manipulation vs pull:** recovery is pull when it restores the person's goal (their text is kept, the file is found, the payment is explained); it is manipulation when "recovery" is used to excuse a failure the product keeps causing. **Aswattha takes:** the service-recovery spec (the coherence pass/the polish research pass): every failure says what happened, what to do next, keeps the person's work, and offers one-tap retry/locate/undo. **Rejects:** "apology copy" without a fix; dark-pattern "recovery" upsells.

**Counter-example:** NOT: "Oops! Something went wrong. Please try again later." → INSTEAD: "Sync failed — your 3 notes are saved here. [Retry sync] [Export a copy]".

### 2.10 "The person responsible for support noted that people trust the app with their money… when a payment is declined, you receive a notification with advice to check your balance and a support contact button right there… increased the number of new accounts by 60% and the amount of funds on cards by 79%" — 08:16–09:05

**Primary source:** Agency case study (crypto cards client). No public data, no methodology, no control for other changes in the same redesign. **Grade D.**

**Analysis:** The mechanism (specific, actionable recovery in the scariest moment) is plausible and consistent with service-recovery research (procedural/distributive justice; de Matos et al. 2007; Lim, Saha & Das 2025). The 60%/79% numbers are marketing. **Aswattha takes:** in the person's most anxious moments (a failed sync, a lost source, a destructive action), give *specific advice + a way to reach help + undo*. **Rejects:** quoting the numbers as evidence.

**Counter-example:** NOT: a generic toast "Payment failed". → INSTEAD: "Card declined — check your balance, or contact support" with the support button inline.

### 2.11 "A 2018 survey shows that just one bad experience is enough for about a third of people to say, 'Oh, so what'" — 09:05–09:20

**Primary source:** PwC, *"Experience is everything: Here's how to get it right"* (2018): survey of **15,000 consumers in 12 countries**; **32% of all customers would stop doing business with a brand they loved after one bad experience**; also 17% after just one bad experience in some segments (the report's figures vary by question). **Grade C** (industry survey, self-reported intention, not behavioural data).

**Analysis:** Directionally useful, especially for a local-first tool where one lost note is catastrophic. **Aswattha takes:** treat data loss and lost text as ship-blockers (already in the habit research pass's dark-pattern hard lines and the honesty rule: never lose the person's words). **Rejects:** treating a survey as proof of a specific churn rate.

**Counter-example:** NOT: "Autosave is best-effort." → INSTEAD: every capture is written locally before any UI confirmation; the text is kept on failure; Undo restores.

### 2.12 "Open your product and specifically break it. Turn off Wi-Fi in the middle of the process. Make a failed payment. Clear all data lists. Then design these states as carefully as you would success screens" — 09:17–09:36

**Primary source:** This is the video's best advice and it is well supported: **error prevention and recovery** (Nielsen heuristic #5/#9), **Kano must-be quality** (Kano et al. 1984), **service recovery** (de Matos et al. 2007), and the **design-theater** finding that functional requirements (undo, system status, error help) are exactly what generative tools miss (Imteyaz et al. 2026). **Grade B−.**

**Analysis:** "Break it on purpose" is a testable practice, not a slogan. **Aswattha takes:** a states test matrix (offline, slow, error, empty, zero results, long content, undo, failed capture) with Playwright checks and screenshot proofs (the coherence pass "States" moment; the polish research pass checks). **Rejects:** only testing the happy path.

**Counter-example:** NOT: a demo of the success path only. → INSTEAD: a "States" harness that renders every neglected state in Night and Day and asserts the copy and actions.

### 2.13 The design-research lineage behind V2: response-time limits, Fitts, Hick, Miller, peak-end, "neglected states"

These are the studies the broader research corpus (and the habit research pass/the coherence pass) leans on for the "feel solid / premium" argument. They are not all named in V2, but V2's claims about "feel", "speed" and "friction" rest on them.

#### 2.13.1 Doherty threshold (<400 ms)

**Primary source:** Doherty & Thadhani, *"The Economic Value of Rapid Response Time"*, IBM Technical Report GE20-0752-0 (1982); Doherty, *"Interactive user productivity"*, IBM Systems Journal 20(4): 407–423 (1981). The finding: when system response time was reduced below roughly **400 ms**, users completed tasks with a qualitatively different pattern — less waiting, more work per unit time; the report is a workplace study of terminal users, not a universal perceptual constant. **Grade B−** (old, task-specific, but consistent with later work).

#### 2.13.2 Nielsen's 0.1 / 1 / 10 second limits

**Primary source:** Nielsen, *Usability Engineering* (1993), ch. 5, and the NN/g article *"Response Times: The 3 Important Limits"*: **0.1 s** = instantaneous, no feedback needed; **1 s** = flow preserved, feedback may be needed; **10 s** = attention lost, user will do something else. The limits synthesise Miller (1968) and Card, Robertson & Mackinlay (1991, *"The Information Visualizer"*). **Grade B** (converging evidence; the thresholds are approximate).

**Aswattha takes:** local-first so UI response is <100 ms; optimistic updates; skeletons in the final layout for anything over ~1 s; determinate progress and "keep reading — nothing is blocked" for slow work; never a dead spinner (Myers 1985: percent-done progress indicators improve satisfaction and reduce abandonment). **Rejects:** "loading…" with no state, and blocking spinners over local data.

**Counter-example:** NOT: a full-screen spinner while indexing. → INSTEAD: "Reading your vault · 2,140 notes" with determinate progress and the rest of the app usable.

#### 2.13.3 Fitts's law (1954)

**Primary source:** Fitts, *"The information capacity of the human motor system in controlling the amplitude of movement"*, Journal of Experimental Psychology 47(6): 381–391 (1954): movement time MT = a + b·log2(2D/W) — target distance and width trade off logarithmically. Replicated across decades; extended to 2D and to HCI (MacKenzie 1992; ISO 9241-9); the Shannon formulation; screen edges/corners act as effectively infinite-width targets. **Grade A** for pointing. **Caveat:** touch adds finger occlusion and fat-finger error; Fitts does not model steering or scrolling (see steering law, Accot & Zhai 1997).

**Aswattha takes:** primary controls large and close to where the hand already is; edge-pinned affordances; hit areas ≥24 px (the coherence pass) and 44 px for primary mobile-like targets; no tiny icon-only controls. **Rejects:** the video's "three-tap rule" as a law (see 8.11), and over-applying Fitts to non-pointing decisions.

**Counter-example:** NOT: a 16 px icon with a 16 px hit area in the corner. → INSTEAD: a 24–44 px hit region with a tooltip and keyboard shortcut.

#### 2.13.4 Hick's law (1952) and Hyman (1953)

**Primary source:** Hick, *"On the rate of gain of information"*, Quarterly Journal of Experimental Psychology 4(1): 11–26 (1952); Hyman, *"Stimulus information as a determinant of reaction time"*, JEP 45(3): 188–196 (1953): choice reaction time increases roughly linearly with log2(number of alternatives). **Review:** Proctor & Schneider, *"Hick's law for choice reaction time: A review"*, QJEP 71(6): 1281–1299 (2018): robust for choice RT, with boundary conditions (practice, stimulus–response compatibility, unequal probabilities). **Grade A** for choice reaction time; **C** for the common UX extrapolation "fewer menu items = better UX".

**Analysis:** Hick's law predicts *reaction time in a lab choice task*, not satisfaction, decision quality, or menu design. A 20-item menu can be fine if it is grouped, searchable and familiar; a 3-item menu can be worse if the labels are unclear. **Aswattha takes:** reduce *decision* load (defaults, inference, search, grouping), not just item count; one primary action per screen. **Rejects:** "never more than N items" as a Hick's-law rule.

**Counter-example:** NOT: split a clear 12-item list into three arbitrary 4-item screens to "respect Hick's law". → INSTEAD: keep the list, group by meaning, default to the likely choice, make search instant.

#### 2.13.5 Miller's law (7 ± 2) — and the myth

**Primary source:** Miller, *"The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information"*, Psychological Review 63(2): 81–97 (1956): immediate memory span is about 7±2 **chunks**; Miller himself noted the number's coincidental nature (Cowan 2015, *"George Miller's magical number of immediate memory in retrospect"*, Psychological Review). **Cowan**, *"The magical number 4 in short-term memory: A reconsideration of mental storage capacity"*, Behavioral and Brain Sciences 24(1): 87–114 (2001): with chunking controlled, capacity is about **4±1**. **Grade X** as used in UX ("no more than 7 menu items / 7 bullets"): it misreads a memory-span paper as a design limit.

**Aswattha takes:** chunk information (Gestalt proximity, grouping, progressive disclosure) because working memory is small; never cite 7±2 as a cap. **Rejects:** "7 items max" rules.

**Counter-example:** NOT: "We can only show 7 tags because Miller." → INSTEAD: show the 3 most relevant tags + "more", because the person's attention is the constraint, not a magic number.

#### 2.13.6 Peak–end rule (Kahneman and colleagues)

**Primary source:** Fredrickson & Kahneman, *"Duration neglect in retrospective evaluations of affective episodes"*, JPSP 65(1): 45–55 (1993); Kahneman, Fredrickson, Schreiber & Redelmeier (1993); **meta-analysis:** Alaybek, Dalal, Fyffe, Aitken & Zhou, *"All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect"*, Organizational Behavior and Human Decision Processes 169: 104149 (2022): **174 effect sizes; the meta-analytic peak-end effect is large and robust across moderators; duration neglect is a common finding.** **Grade B** (for retrospective evaluation of affective episodes). **Caveat:** it describes how people *remember* experiences, not how they feel in the moment; applying it to "end on a high" can become manipulation if the peak is fake.

**Aswattha takes:** design the *end* of a session well (a real "Done for now", a visible change in the vault, a clean stop) and make the peak the moment of genuine insight or capture — not confetti for its own sake. **Rejects:** engineering a fake peak or hiding a bad experience behind a good ending.

**Counter-example:** NOT: a slot-machine celebration after a mundane tap. → INSTEAD: the quiet, earned moment when a note crystallises or a word is owned, then a real end screen.

#### 2.13.7 "Neglected states" evidence

**Primary source:** No single paper on "neglected states"; the evidence is convergent: error handling and recovery (Nielsen heuristics; Khalid et al. 2015), visibility of system status (Nielsen #1), service recovery (de Matos et al. 2007), Kano must-be quality (1984), progressive disclosure (Nielsen 2006; Springer & Whittaker 2019 — in their study users benefited from initially simplified feedback that hid system errors while they built heuristics), and Design Theater (Imteyaz et al. 2026: >25% of AI design rationales unimplemented; 34% for functional requirements). **Grade B−** for the principle; **D** for the phrase as a named finding.

**Aswattha takes:** the eight neglected states are a first-class screen set (the coherence pass "States" moment) and a ship-blocker checklist. **Rejects:** treating states as edge cases.

**Counter-example:** NOT: "Empty state: TBD." → INSTEAD: "Nothing on the shelf yet." + [Add a source].

---

## Part 3 — V3: Tim Gabe, *How Top 1% Apps Earn Your Second Visit* (`YA3QpYIKqNI`)

This is the Undertone case study (the therapy-notes app) told as a retention story. Its structure: the onboarding number was flattering but meaningless (high-intent users); the real leak was the first interaction with the core feature (the mic test dead end) and the long gap between sessions; the one moment people showed up on their own was the **recap**, a median of 10 minutes after a session; the agency built seven things into that moment. The *pattern* — find the moment users already show up on their own, and design it as the second-visit moment — is genuinely useful. The *numbers* are agency/client data, and the *mechanisms* mix strong evidence (peak-end, system status, effort/ownership) with weak or absent evidence (the aha moment, "make them pull the tape").

### 3.1 "This app's onboarding completion rate beat the industry average. Still, half the people who finished it never once used it for the thing they downloaded it for" — 00:00–00:08; "why do you think the onboarding is doing so well? … it's because we have just very high intent users" — 01:35–02:34

**Primary source:** Undertone client data via the agency; no public dataset, no control, no methodology. The general point — **onboarding completion is a weak proxy for value** and is heavily confounded by user intent/selection — is supported by the structure of onboarding research: Fröhlich, Kobiella, Schmidt & Alt (2021, DIS, *"Is it Better With Onboarding?"*): 16 interviews + 16 prototype evaluations; well-designed onboarding improved *perceived usability* for first-time users of feature-rich apps, not retention. There is no strong peer-reviewed evidence that longer onboarding improves retention; the industry literature on "time to value" is mostly practitioner data. **Grade D** for the numbers; **C** for the principle.

**Analysis:** The insight is real: a high onboarding completion rate can measure *need that week* (high intent) rather than product success; and the first real use is the better signal. **Aswattha takes:** measure "first real act of thinking" (first captured thought, first link, first note returned to), not onboarding completion; design the first run so the person *does the thing* immediately (first-run win, the habit research pass P0). **Rejects:** onboarding funnels as a success metric and long setup flows.

**Counter-example:** NOT: "87% completed onboarding — ship it." → INSTEAD: "Did they capture a thought and come back to it within 7 days?" — the metric that matters.

### 3.2 "They're going to the recording page, hitting record… average time around 20 seconds… being told that it's not long enough… maybe 10% of people who downloaded the app and got into it… got nothing but a wall… and never came back" — 03:06–03:52

**Primary source:** Undertone founder estimate ("maybe 10%… I couldn't put a number to it"), agency case. **Grade D.**

**Analysis:** The mechanism — a first attempt at the core action that fails with a punitive message — is a classic dead end; it is the same failure the Design Theater paper describes (functional/error states unimplemented). **Aswattha takes:** the smallest attempt must produce a real result (a saved note, a rendered block, a link suggestion), and a "not enough yet" state must show what *will* happen and keep the input. **Rejects:** minimum-length validation on the core action, punitive empty results, and processing screens that end in nothing.

**Counter-example:** NOT: "Too short to count as a session." → INSTEAD: "Saved — here's the start of your note; add to it whenever you're ready."

### 3.3 "I asked PostHog what the exact number of minutes is between when a session ends and when somebody is opening the session summary… the median is about 10 minutes… fastest was six and the slowest 44… this is a real payoff moment… the one time people show up on their own every week" — 05:44–06:37

**Primary source:** Undertone's PostHog analytics, quoted by the agency. **Grade D** (unverifiable), though the *pattern* — find the moment of highest intrinsic motivation in the product and design around it — is a sound product-research heuristic (jobs-to-be-done; "moment of truth"). Related evidence: **peak–end rule** (Alaybek et al. 2022 meta-analysis) and **availability/recency** effects make the end of an episode disproportionately important to how it is remembered.

**Analysis:** The "second-visit moment" is a good lens: every product has a moment the person already returns to on their own; the design job is to make that moment excellent and to build a bridge back to it. For Aswattha, the equivalent moments are: **capturing a thought**, **connecting two notes**, **crystallising a note**, **returning to a thread**, and **the daily review/resurfacing**. **Aswattha takes:** instrument (locally, on-device) the moments people return to on their own; design those moments first; make the return bridge quiet and honest ("your note on X has 2 new links"). **Rejects:** inventing a "second visit" by notification pressure when there is no real moment.

**Counter-example:** NOT: a daily "come back!" notification with nothing new. → INSTEAD: the person's own recap: "This week you connected 3 notes — here's the thread."

### 3.4 "So here are the seven things we built into it: one, hold the thread while they leave (processing in the Dynamic Island); two, bring them back deliberately with a notification when the recap is ready; three, give it a surface worth opening; four, make them do it themselves (they pull the tape…); five, pay it off on two sensory channels (confetti and a subtle haptic); six, frame what they just got; seven, put the ask and the real retention lever inside the peak" — 14:45–16:07

**Primary source:** Undertone case study; each element maps to a different evidence base:

- **Hold the thread / system status** (1, 2): visibility of system status (Nielsen #1); progress indicators (Myers 1985: percent-done progress indicators improve satisfaction and reduce abandonment); Apple's Live Activities/Dynamic Island conventions. **Grade B−** for the principle.
- **Notification when the recap is ready** (2): notification utility is real, but notification timing/volume is where dark patterns live (EU DFA names re-engagement push notifications); opt-in, user-timed, one-shot "your thing is ready" is pull. **Grade C.**
- **A surface worth opening** (3): aesthetic–usability (Kurosu & Kashimura 1995; Perrig et al. 2023) and craft. **Grade B−.**
- **Make them do it themselves** (4): **IKEA effect** (Norton et al. 2012 — effort on one's own creation increases valuation, *if completed*), **rituals** (Vohs, Wang, Gino & Norton 2013, *"Rituals enhance consumption"*, Psychological Science: a ritual before consuming enhanced enjoyment), and **endowment/ownership** (Thaler 1980). **Grade B−** for effort/ownership; **C** for the specific "pull the tape" ritual.
- **Two sensory channels** (5): multimodal feedback (haptics + visual) is well supported for feedback salience (e.g., Hoggan, Brewster & Johnston 2008, CHI: tactile feedback improved mobile text entry speed/accuracy); but "confetti" is a taste choice, and feedback can backfire (Kluger & DeNisi 1996 meta-analysis of feedback interventions: average d=0.41 but 38% of effects negative). **Grade B−** for multimodal feedback; **C** for confetti.
- **Frame what they got** (6): self-reference effect (Rogers, Kuiper & Kirker 1977: information processed in relation to the self is better remembered) and identity/ownership. **Grade B−.**
- **Put the ask inside the peak** (7): peak–end rule (Alaybek et al. 2022) + the "ask at the moment of value" persuasion heuristic. **Grade B−** for peak–end; **C** for the ask placement (not directly tested as a retention lever).

**Analysis:** As a bundle, the seven things are a well-crafted *second-visit moment*: status → notification → surface → effort → payoff → meaning → next step. What holds: the person's own moment should be designed as carefully as the first-run. What's overstated: "the ask inside the peak" is also how manipulative apps put purchases and streak extensions at the emotional high; for Aswattha the "ask" should be a *next thinking step* (book time to think, connect a thread, open a question), never a payment or a streak extension. **Manipulation vs pull:** the same seven elements can be pull (recap of the person's own work, a real next step) or manipulation (confetti over nothing, a purchase ask at the peak). **Aswattha takes:** the *second-visit moment* design: a real recap of the person's own thinking, a pull-the-thread interaction they perform (e.g., dragging a link to connect two notes, pulling a card to reveal the connection), two agreeing channels (motion + subtle sound/haptic, off by default, reduced-motion-safe), and one next thinking step. **Rejects:** confetti for its own sake, "the ask" as a growth prompt, and notification-driven returns with nothing new.

**Counter-example:** NOT: a confetti burst and "Rate us 5 stars!" after saving a note. → INSTEAD: the note settles into the graph with its first neighbour visible; "1 link — open the thread" is the next step.

### 3.5 "The peak end rule. You remember an experience by its biggest moment and by how it ends. Apple's finish line is a cardboard box. Undertone's is 10 minutes after walking out every week" — 14:25–14:40

**Primary source:** Fredrickson & Kahneman (1993); Kahneman et al. (1993); Alaybek et al. (2022) meta-analysis (174 effect sizes; large, robust peak–end effect; duration neglect common). **Grade B** for remembered affective episodes.

**Analysis:** Holds for *remembered* experience; the caution is that the memory is not the person's real-time good — a good ending cannot make a bad hour good, and using peak-end to "paper over" a bad experience is manipulation. **Aswattha takes:** make endings real (a session ends with a visible change in the vault and a clean "Done for now"), and make the peak an earned moment of understanding. **Rejects:** fake peaks and "end on a high" tricks.

**Counter-example:** NOT: a celebration animation on every save. → INSTEAD: celebration only for genuine milestones (first link, first crystallised note, a word owned) — and a quiet end screen.

### 3.6 "Norman wrote a book about it… emotional design… decent UX, decent UI, decent branding, those are all table stakes today… what none of that gives you is connection, a personality, a thought-through custom-made experience" — 16:26–17:51

**Primary source:** Don Norman, *Emotional Design: Why We Love (or Hate) Everyday Things* (2004); Norman, *"Emotion & design: attractive things work better"*, Interactions 9(4) (2002). The claim that positive affect improves creative problem solving has lab support (Isen, Daubman & Nowicki 1987, JPSP: positive affect facilitated creative problem solving); the aesthetic–usability effect (2.4) is real but modest and bidirectional. "Table stakes" is an opinion. **Grade C.**

**Analysis:** Emotional design is a real lens (visceral, behavioural, reflective levels), and for a thinking tool the reflective level matters most: the person's identity as someone who thinks and keeps their ideas. **Aswattha takes:** personality in copy and moments (the Canopy growing, the word-owned moment, the Gardener's "why"), but always in service of the work. **Rejects:** "connection" as an excuse for charm over function.

**Counter-example:** NOT: a mascot that guilt-trips you. → INSTEAD: a quiet, characterful voice in microcopy that respects the person ("Parked. It'll resurface when it's relevant.").

### 3.7 The "aha moment" and Facebook's "7 friends in 10 days"

**Video claim:** Not in V3's transcript verbatim, but it is the canonical claim behind the "second visit / activation" genre and appears throughout the design-research lineage.

**Primary source:** Attributed to Chamath Palihapitiya (Facebook's early growth lead) in talks: the "magic number" was 7 friends in 10 days. **No paper and no public dataset exist**; the claim is a founder anecdote. Tracing attempts (e.g., wepushers' review; Andrew Chen's growth writing) note that the 2013 TechCrunch summary does not mention the number, and that such numbers are *correlations* observed in internal data, not causal levers. Facebook's own later "aha" work and TikTok's 260-video "habit moment" (V1) are the same genre. **Grade D.**

**Analysis:** The useful idea is "find the behaviour that separates retained users from churned users in your own data" — as a hypothesis generator. The dangerous idea is treating the number as a law and forcing it (e.g., forcing invites to reach 7 friends). **Aswattha takes:** find Aswattha's own leading indicators by looking at what people who come back actually did (captured a thought in the first session; linked a note; returned to a thread within 7 days) — with local, on-device data, not surveillance. **Rejects:** "magic number" onboarding gates and forced social actions.

**Counter-example:** NOT: "Invite 7 friends to unlock the app." → INSTEAD: "Capture one thought; if you link it to one thing you already wrote, you'll find it again."

### 3.8 "Habit loops in tools": Readwise Daily Review, Day One's On This Day, Anki/FSRS

**Video claim:** V3 does not name these; they are the design-research lineage (the habit research pass's teardown) for "the return loop" and are worth tracing because they are the honest alternative to the streak.

**Primary source:**
- **Spacing effect:** Cepeda, Pashler, Vul, Wixted & Rohrer, *"Distributed practice in verbal recall tasks: A review and quantitative synthesis"*, Psychological Bulletin 132(3): 354–380 (2006): 254 studies, ~14,000 participants; spaced practice reliably outperforms massed practice (moderate effect; optimal gap scales with retention interval). **Grade A.**
- **Testing effect:** Roediger & Karpicke, *"Test-enhanced learning: Taking memory tests improves long-term retention"*, Psychological Science 17(3): 249–255 (2006): retrieval practice beats restudy on delayed tests. **Grade A/B.**
- **FSRS:** Free Spaced Repetition Scheduler, open-source; the `srs-benchmark` dataset: **10,000 Anki users, ~727 million reviews** (evaluation on ~350 million); FSRS is compared against SM-2 and other schedulers on log-loss/retention-per-review; results are public on GitHub (open-spaced-repetition/srs-benchmark). FSRS is an engineering model fitted to real review logs, not a peer-reviewed clinical trial; a small 2026 paper claims large retention gains vs SM-2 but is low quality. **Grade B−** (open benchmark, large data; not peer-reviewed).
- **Readwise Daily Review:** no peer-reviewed evaluation; the mechanism (spaced resurfacing of highlights) maps onto the spacing/testing effect. **Grade C** (product) / **B** (mechanism).
- **Day One "On This Day":** no peer-reviewed evaluation; the mechanism maps onto the **reminiscence bump** (Munawar, Kuhn & Haque, *"Understanding the reminiscence bump: A systematic review"*, PLoS ONE 2018: 68 quantitative studies; middle-aged/older adults recall more memories from ages ~10–30) and the **self-reference effect** (Rogers et al. 1977; Rathbone, Moulin & Conway 2008: self-centred memories and the reminiscence bump). **Grade B−** for the mechanism; **C** for the product.

**Analysis:** Resurfacing the person's *own* material is the strongest evidence-backed return loop available to a thinking tool: it is spacing, retrieval, self-reference and (for older material) the reminiscence bump, all at once. It is pull: the person gets their own thinking back. The failure mode is Anki's one-sided due counter — obligation without agency. **Aswattha takes:** "On this day / From your archive", "set-aside resurfacing", a review queue that can be paused/capped and says "caught up" (the habit research pass P1), and a real spaced review for words/ideas the person wants to own. **Rejects:** due-count guilt, "you have 247 reviews waiting", and resurfacing that ignores the person's context.

**Counter-example:** NOT: "247 cards due — you're falling behind!" → INSTEAD: "3 things worth revisiting today — or pause until Monday."

### 3.9 Retention research — what actually predicts coming back

**Primary source:** There is no single "retention law". The peer-reviewed evidence closest to the videos' claims: habit formation (Lally 2010; Gardner et al. 2022), context-dependent repetition, implementation intentions (Gollwitzer & Sheeran 2006 meta-analysis: 94 studies, d ≈ 0.65), the spacing/testing effects (3.8), and the attention/interruption findings (1.9.6). Industry benchmarks (Andrew Chen: ~80% of users lost in 90 days is normal; "the 40% retention rule" etc.) are descriptive, not causal. **Grade B−** for the mechanisms; **D** for "retention" as a single lever.

**Analysis:** For a personal thinking tool, "retention" should mean *the vault keeps getting used and the person's thinking compounds* — not DAU. the habit research pass's "what to measure instead of DAU" is the right frame. **Aswattha takes:** outcome metrics — first captured thought; notes returned to; links made; words owned; sessions ended with a visible change; time-to-resume after an interruption. **Rejects:** DAU, session length, streak length as success metrics.

**Counter-example:** NOT: "Session length is up 12%." → INSTEAD: "Notes returned to (resurfaced and acted on) is up; time-to-resume after a break is 4 s."

---

## Part 4 — V4: App Breakdown, *6 Years of Brutally Honest App Design Advice in 18 Minutes* (`x68ZPO8lJ4E`)

Six pieces of advice, each with a story: **choose useful over pretty** (the 2012 app-review study), **keep only one thing unique** (von Restorff 1933), **highlight one thing at a time** (a home screen with five things calling for attention), **trust numbers over opinions** (Obama's $60M A/B test; the "Eat at Joe's" sign), **watch real people use your app** (five users find 85% of problems; the tapper study), **make a lot of bad designs** (Apple's 10-3-1; the photography-class parable; 100 Days of UI). This is the most evidence-friendly video of the nine — two of its citations are real papers with accurate numbers, one is a real classic experiment, and the rest are useful heuristics whose evidence is weaker than the telling.

### 4.1 "In 2012, a group of researchers took the most famous apps on the App Store… read more than 6,000 of its worst reviews… more than half of these 6,000 complaints were… it's broken, it has crashed, or it doesn't do what I needed to… complaints about polish and things not looking pretty were about three in every 100" — 01:26–02:00

**Primary source:** Khalid, Shihab, Nagappan & Hassan, *"What Do Mobile App Users Complain About?"*, IEEE Software 32(3): 70–77 (May–June 2015; published online 10 March 2014; dataset from 2012–13). Method: qualitative analysis of **6,390 low-star (1–2 star) reviews of 20 free iOS apps** (including Facebook, Gmail, Netflix); 12 complaint types. Results (from the thesis table): **Functional Error 26.68%**, **Feature Request 15.13%**, **App Crashing 10.51%** → the top three exceed 50%; **Interface Design 3.44%** (rank 5). The most negatively perceived (1:2 star ratio): Privacy & Ethical (8.56), Hidden Cost (5.63), Feature Removal (4.23). **Grade B** (large qualitative corpus, but descriptive of free iOS apps in 2012–13; complaint mentions are not importance weights).

**Analysis — what holds:** functional failures and missing capabilities dominate *low-star complaints*; visual polish is a small slice. **What's overstated:** "Nobody gives your app one star because the buttons are ugly" is too strong — the study measured complaint *categories*, and design/aesthetics can still drive first impressions, trust and abandonment without appearing in a one-star review. Also, the video's "2012" is the dataset era, not publication year. **Manipulation vs pull:** n/a. **Aswattha takes:** "build the core before you polish" is right, *and* the 3.4% is not a licence for ugliness — in a thinking tool, a broken save or a lost note is the one-star event; polish is what makes the working core feel trustworthy. **Rejects:** "pretty is enough" and "polish doesn't matter".

**Counter-example:** NOT: a beautiful note editor that loses text on crash. → INSTEAD: local-first save before UI confirmation + undo + the craft on top.

### 4.2 "In 1933, a psychologist did a study where he gave people a group of things to remember… one item that really stood out. People remembered that one item way better… But this only worked because everything was similar" — 04:42–04:59

**Primary source:** Hedwig von Restorff, *"Über die Wirkung von Bereichsbildungen im Spurenfeld"*, Psychologische Forschung 18: 299–342 (1933): the **isolation effect** — an item that is distinct from its context is better remembered. **Review/critique:** Hunt, *"The subtlety of distinctiveness: What von Restorff really did"*, Psychonomic Bulletin & Review 2(1): 105–112 (1995): the effect is about distinctiveness *relative to the surrounding context*, not just "standing out"; Bireta, Surprenant & Neath (2008, QJEP): the effect appears in younger and older adults (smaller in older adults). **Grade B** (robust memory phenomenon; lab lists, not UI).

**Analysis — what holds:** a single distinctive element in a uniform context is remembered and noticed; if everything is distinctive, nothing is. **What's overstated:** the video applies a verbal-memory list experiment directly to UI design; the design evidence is converging but separate (visual salience, pre-attentive processing — Treisman & Gelade 1980; banner blindness). The second half of the advice — "use what people already know for everything else" — is really the **consistency/transfer** principle (see 6.2 and 8.15), not von Restorff. **Aswattha takes:** one distinctive thing per screen (the note's block form, the Canopy mark, the one primary action), everything else conventional; one unique thing per app (Design Law 7: block forms show what they are). **Rejects:** "make every screen special" (custom tab bar, moved back button, novel icons — the video's own counter-example).

**Counter-example:** NOT: a novel back button, custom tab bar and bespoke icons on every screen. → INSTEAD: native, familiar navigation everywhere; spend the craft on the one thing that is Aswattha — the block forms and the graph.

### 4.3 "If I'm trying to highlight more than two things on the same screen, then I probably don't know what I should be highlighting… for every screen or state of your app, start with one question. What does this user need or want to do right now?" — 06:47–09:22

**Primary source:** Convergent evidence, no single study: **selective attention** and **pre-attentive processing** (Treisman & Gelade 1980, *"A feature-integration theory of attention"*, Cognitive Psychology 12(1): 97–136: single features pop out pre-attentively; conjunctions require serial search); **banner blindness** (Benway 1998; Burke, Hornof, Nilsen & Gorman 2005, *"High-cost banner blindness"*, ACM ToCHI: users look at content and avoid things that look like ads); **visual hierarchy** as a craft principle (Nielsen; Bringhurst; Tufte); **Hick's law** (2.13.4) for choice reaction time. **Grade B−** (perception evidence strong; the "one thing" heuristic is convention).

**Analysis:** Holds: a screen with five competing loud elements gets attention on none; one clear primary action plus a quiet baseline is better. **What's overstated:** "more than two things = you don't know what you're highlighting" is a useful rule of thumb, not a law; some screens legitimately have two or three equally important items (a note + its graph + its blocks). **Aswattha takes:** one primary action per screen/state; one loud thing; quiet baseline; the rest at secondary/tertiary emphasis (the coherence pass's one-hero rule; the polish research pass's variant limits). **Rejects:** dashboards of equally loud cards; multiple filled buttons.

**Counter-example:** NOT: a Home with five filled buttons and a carousel. → INSTEAD: Home opens on the focused thinkbar; "where you left off" is quiet; one tended idea.

### 4.4 "Barack Obama's campaign was testing the signup of its website… a simple photo of a family won every single time… got about 40% more sign ups… fixing it made the Obama campaign $60 million" — 09:32–10:08; "students at Stanford were asked to walk around campus wearing a gigantic sign saying eat at Joe's… we tend to assume that the rest of the world thinks like we do" — 10:37–11:02

**Primary source (Obama):** Dan Siroker (the campaign's director of analytics; later Optimizely co-founder), *"Obama's $60 million dollar experiment"* (Optimizely Field Notes): four versions of the sign-up page; the family-photo version got **11.6% sign-up vs 8.26% for the original (≈ +40%)**; the "$60 million" is the campaign's estimate of the difference the optimisation made across the campaign, not a measured causal effect of one button. **Grade B−** for the A/B test; **C** for the $60M estimate.

**Primary source (false consensus):** Ross, Greene & House, *"The 'false consensus effect': An egocentric bias in social perception and attribution processes"*, Journal of Experimental Social Psychology 13(3): 279–301 (1977) — including the "Eat at Joe's" sandwich-board study (Study 3): students who agreed to wear the sign estimated that ~60%+ of others would agree; those who refused estimated ~30%. Also Ross, Bierbrauer & Hoffman (1976, American Psychologist) "Revisiting the Asch situation". **Review:** Marks & Miller, *"Ten years of research on the false-consensus effect"*, Psychological Bulletin 102(1): 72–90 (1987): robust but effect sizes moderate and mechanisms debated (selective exposure, availability, self-defence). **Grade B−.**

**Analysis — what holds:** teams overestimate how much others share their taste (false consensus); real user behaviour beats internal opinion; A/B tests are a powerful tool *when well run*. **What's overstated:** "trust numbers over opinions" as a slogan hides the hard parts: A/B tests need adequate power, guardrails, avoidance of novelty effects and metric gaming, and they only tell you *what*, not *why* (Kohavi, Tang & Xu, *Trustworthy Online Controlled Experiments*, 2020; Kohavi et al. 2009, *"Controlled experiments on the web"*). The video itself concedes "numbers only tell you what people did. They don't tell you where they felt confused." **Manipulation vs pull:** testing is neutral; using a number to justify a dark pattern (e.g., "the pre-ticked box converts better") is manipulation. **Aswattha takes:** test real behaviour with real people; prefer outcome metrics (did they capture? did they return to it? did they recover from the error?); use A/B only where there is volume and a clear metric — for a local-first single-user app, the "numbers" are the person's own outcomes. **Rejects:** "the numbers said so" as a justification for a pattern that fails the ethics test; "trust numbers" as "ignore craft".

**Counter-example:** NOT: "Our team loves the video hero, ship it." → INSTEAD: test the photo vs the video with real people; measure sign-up; and ask *why* the photo won (a family photo signals trust) before generalising.

### 4.5 "If you watch just five people use your app, you'll find out about 85% of its problems… one person tapped a famous song on a table… the tappers expected people to guess it half of the time when the reality was that people only guessed it three out of 120 times" — 12:20–13:38

**Primary source (five users):** Nielsen & Landauer, *"A mathematical model of the finding of usability problems"*, CHI 1993; Virzi, *"Refining the test phase of usability evaluation: How many subjects is enough?"*, Human Factors 34(4): 457–468 (1992): five users typically find ~80% of problems; Nielsen, *"Why You Only Need to Test with 5 Users"* (NN/g, 2000). **Critique:** Faulkner, *"Beyond the five-user assumption: Benefits of increased sample sizes in usability testing"*, Behavior Research Methods, Instruments, & Computers 35(3): 379–383 (2003): five users found ~85% of problems **on average**, but the variance was huge (some five-user groups found only ~55%; 10 users ~95%; 20 users ~98%). Hwang & Salvendy, *"Number of people required for usability evaluation: the 10±2 rule"*, Applied Ergonomics 41(5): 654–663 (2010): about **10±2** users to find 80% of problems. Borsci, Macredie, Barnett, Martin, Kuljis & Young (2013, ACM ToCHI): reviewing and extending the five-user assumption. **Grade B−** (5 is a budget heuristic; 5–10 per round, more for high-risk/large apps).

**Primary source (curse of knowledge / tapper):** Elizabeth Newton, *"Overconfidence in the communication of intent: Heard and unheard melodies"* (unpublished PhD dissertation, Stanford University, 1990): participants tapped a well-known song; tappers predicted listeners would guess ~50%; listeners guessed **3 of 120 (2.5%)**. Popularised by Heath & Heath (*Made to Stick*, 2006) and Pink (*A Whole New Mind*, 2006). Related peer-reviewed work: Camerer, Loewenstein & Weber, *"The curse of knowledge in economic settings: An experimental analysis"*, Journal of Political Economy 97(5): 1232–1254 (1989); Gilovich, Savitsky & Medvec (1998, JPSP): the illusion of transparency. **Grade C** (the tapper study is a single unpublished dissertation with small N; the broader egocentric-bias phenomenon is well supported).

**Analysis — what holds:** watching real people attempt the task finds problems that self-report and internal review miss; the curse of knowledge is real; "keep your mouth shut" avoids leading and social-desirability bias. **What's overstated:** "five people find 85%" is an average with high variance; 5 users can miss rare but catastrophic issues (data loss) and accessibility problems; think-aloud itself has reactivity (Ericsson & Simon 1993: verbal reports are valid for cognitive processes when concurrent, but thinking aloud can alter task performance; Russo, Johnson & Stephens 1989). **Aswattha takes:** a 5–10 person usability script (give the person the app, a task, no help, no questions; note hesitations and dead ends); a checklist of the states; fix blockers and re-test; include accessibility checks. **Rejects:** "5 users is enough" as a law; asking "do you like it?"; explaining the UI during the test.

**Counter-example:** NOT: "We showed 5 people and they said it was great." → INSTEAD: "We watched 5 people try to capture a thought and link it; 3 hesitated at X; we fixed X and re-tested."

### 4.6 "When Apple designs a new feature, their designers… do more than 10 complete mockups. They narrow those down to three, keep working on them, and eventually pick one direction" — 15:17–15:42; "the photography teacher split the class in two… group A was graded on quantity… all the best pictures came from group A… this is a story from a book, so it's not a real study" — 15:51–16:45

**Primary source (Apple 10-3-1):** Ken Kocienda, *Creative Selection: Inside Apple's Design Process During the Golden Age of Steve Jobs* (2018); summarised in "Apple Design Myths" (2011): 10 pixel-perfect mockups → 3 iterations → 1 direction, for each screen/feature. **Grade D** (insider anecdote; consistent with parallel-prototyping research, not a study).

**Primary source (photography story):** Bayles & Orland, *Art & Fear* (1993) — the ceramics-class parable (quantity group vs quality group); the video correctly admits it is a story from a book, not a study. **Grade D** (parable).

**Primary source (parallel prototyping / design fixation / practice):** Dow, Glassco, Kass, Schwarz & Klemmer, *"Parallel prototyping leads to better design results, more divergence, and increased self-efficacy"*, ACM ToCHI 17(4): 1–24 (2010): participants who made 3 prototypes in parallel (vs 5 serially) produced higher-rated designs (ads rated μ=24.4 vs 21.7), more divergence, and higher self-efficacy; serial prototyping increases fixation. Jansson & Smith, *"Design fixation"*, Design Studies 12(1): 3–11 (1991): early ideas constrain later ones. Ericsson, Krampe & Tesch-Römer (1993, Psychological Review): deliberate practice; **critique:** Macnamara, Hambrick & Oswald, *"Deliberate practice and performance in music, games, sports, education, and professions: A meta-analysis"*, Psychological Science 25(8): 1608–1618 (2014): deliberate practice explained **26%** of variance in games, **21%** music, **18%** sports, **4%** education, **<1%** professions. Simonton's "equal-odds rule" (creative productivity: quality is a function of quantity — Simonton 1997, *"Creative productivity: A predictive and explanatory model"*). **Grade B−** for parallel prototyping; **B** for deliberate practice being important-but-not-sufficient; **C** for the equal-odds rule.

**Analysis — what holds:** generating multiple options in parallel beats polishing one idea; volume plus feedback beats perfectionism; the "make a lot of bad designs" advice is a good antidote to design fixation. **What's overstated:** the Apple 10-3-1 and the photography story are folklore; deliberate practice is not the whole story (Macnamara 2014); "bad designs teach you" only if there is feedback/reflection (otherwise it is just repetition). **Aswattha takes:** for every significant UI moment, generate 3–5 directions in parallel and pick with the checklist; keep a weekly craft loop (fix one small quality thing); keep a "design reps" habit. **Rejects:** polishing the first idea; citing the photography parable as evidence.

**Counter-example:** NOT: "We polished one Home screen for three weeks." → INSTEAD: "We generated five Home directions, tested three with five people, and shipped the one that won on the checklist."

---

## Part 5 — V5: Tim Gabe, *I Studied 500+ Gamified Apps (Here's What Actually Works)* (`LXX_qOA5D8E`)

The video's structure: the **PBL fallacy** (points, badges, leaderboards are the three most documented failures; LinkedIn retired top-voice badges in 2024; Foursquare scrapped mayorships/badges in 2014; Google News killed badges) → **Strava** (segments, winnability, kudos) → the **S-curve problem** (too many gamification features reverse engagement; Habitica) → the **streak trap** (Decision Lab; Belgian adolescents; Nevada AG; EU Digital Fairness Act) → **variable reward magnitude** (Gameblazers) → **Apple Watch / completion drive** (49.5% in 160,000 people; Gestalt closure; 48% less likely poor sleep) → **competence vs badge theatre** (2024 Springer meta-analysis; Peloton 15%; Chess.com ELO; Garmin). The video is right that PBL is over-used and that streaks/regulators are a real risk. Its headline numbers, however, are the most distorted in the corpus: the Apple Watch 49.5% is about a **standing reminder**, Habitica was **not** "100% of participants", and the "winnability 2022 study" could not be located.

### 5.1 "The three elements every app adds first, like points, badges, and leaderboards, are also the three most documented failures in product history" — 00:02–00:19

**Primary source:** The claim bundles several literatures:
- **Overjustification / undermining:** Lepper, Greene & Nisbett, *"Undermining children's intrinsic interest with extrinsic reward"*, JPSP 28(1): 129–137 (1973): children who expected a reward for drawing drew less in free time. **Deci, Koestner & Ryan, *"A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation"*, Psychological Bulletin 125(6): 627–668 (1999): 128 experiments; expected tangible rewards (engagement-contingent, completion-contingent, performance-contingent) significantly undermined intrinsic motivation (reported d ≈ −0.40, −0.36, −0.28); verbal rewards/positive feedback enhanced it; unexpected rewards had no effect.**
- **Counter-tradition:** Cameron & Pierce, *"Reinforcement, reward, and intrinsic motivation: A meta-analysis"*, Review of Educational Research 64(3): 363–423 (1994): 96 studies, concluded rewards do not generally undermine intrinsic motivation; Eisenberger & Cameron, *"Detrimental effects of reward: Reality or myth?"*, American Psychologist 51(11): 1153–1166 (1996); Cameron, Banko & Pierce (2001, Review of Educational Research): "the myth continues". The debate is real and hinges on reward type, contingency, and task interest.
- **Self-determination theory:** Ryan & Deci, *"Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being"*, American Psychologist 55(1): 68–78 (2000): autonomy, competence, relatedness.
- **Gamification meta-analyses:** Sailer & Homner, *"The gamification of learning: a meta-analysis"*, Educational Psychology Review 32: 77–112 (2020): small-to-moderate positive effects on cognitive, motivational and behavioural outcomes (with high heterogeneity). **Li, Hew & Du, *"Gamification enhances student intrinsic motivation, perceptions of autonomy and relatedness, but minimal impact on competency: a meta-analysis and systematic review"*, Educational Technology Research and Development 72: 765–796 (2024): 35 independent interventions, 2,500 participants; overall Hedges' g = 0.257 [0.043, 0.471]; autonomy g = 0.638 [0.139, 1.136]; relatedness g = 1.776 [0.737, 2.814]; competence g = 0.277 [0.001, 0.553].**
- **Badges specifically:** Hamari, *"Do badges increase user activity? A field experiment on the effects of gamification"*, Computers in Human Behavior 71: 469–478 (2017): a field experiment on a trading service (N ≈ 2,812) — badges increased trading activity (the effect was modest and depended on badge type); the broader literature is mixed, not "the three most documented failures".

**Grade B** for the undermining effect with the caveat that the meta-analytic debate is unresolved and depends on reward type; **C** for "PBL is the three most documented failures" as a universal claim (it is a practitioner consensus, not a measured ranking).

**Analysis — what holds:** expected, tangible, contingent rewards can crowd out intrinsic motivation, especially for tasks that were already interesting; recognition badges are weak signals that decay and can be gamed (LinkedIn's own badge retirement is consistent). **What's overstated:** "most documented failures in product history" is rhetoric; well-designed competence feedback (real progress, mastery) is not the same as points/badges. **Manipulation vs pull:** points/badges/leaderboards are manipulation when they substitute for the real goal (the scoreboard instead of the game — Yu-kai Chou's line, quoted in the video); competence feedback ("you got better at the actual thing") is pull. **Aswattha takes:** no points, badges, leaderboards or XP for thinking; **competence signals** instead — words owned, notes grown, links made, graph filled, "you connected these two ideas" (the habit research pass's habit model; the coherence pass's removal of the 10-day streak and XP). **Rejects:** PBL as a default; recognition theatre.

**Counter-example:** NOT: "+10 XP for opening a note! Level 4 unlocked!" → INSTEAD: "You've connected 3 notes this week — the Canopy grew a branch."

### 5.2 "LinkedIn quietly retired its community top voice gold badges… Foursquare scrapped mayorships and badges in 2014… Google News killed its badge system for the same exact reason" — 01:23–02:03

**Primary source:**
- **LinkedIn:** LinkedIn Help, *"Community Top Voices (Gold Badge)"*: "we have decided to retire the gold Community Top Voice badge"; badges earned on 8 Oct 2024 remained through 7 Dec 2024. **Confirmed.** The *reason* ("badge-motivated users had been producing quantity over quality") is not in LinkedIn's public announcement — **D** for motive.
- **Foursquare:** In 2014 Foursquare split its app into Foursquare (discovery) and Swarm (check-in); mayorships and badges were frozen/moved to Swarm, and Swarm later removed mayorships (2015) and badges/points. **Confirmed** as product history; the video's stated reason ("data showed gamification drove check-ins but not the discovery behaviour") is not documented — Foursquare's public rationale was the split of two use cases. **B** for dates, **D** for motive.
- **Google News badges:** launched 2011; killed **15 October 2012**, announced in *"More spring cleaning"* (Google blog, 28 Sep 2012) as one of ~60 features being wound down for low use — **not** for the video's "same exact reason". **Confirmed** as a date; **X** for the stated motive.

**Analysis:** The pattern — badges get retired or split off — is real and supports the video's point that PBL ages badly. But the video invents tidy causal stories for three product decisions. **Aswattha take:** don't build identity on badges; build on the person's own work. **Rejects:** citing these as "data showed X" when the companies said something else.

**Counter-example:** NOT: "LinkedIn killed badges because of quality, so our badge system will be different." → INSTEAD: no badge system; the evidence of competence is the vault itself.

### 5.3 "Strava built 180 million users without a traditional badge in sight… segments… winnability is the strongest predictor of competitive motivation. A 2022 Science Direct study confirmed this… Kudos on Strava… increase future run frequency… clubs grew 59% in 2024… 14 billion kudos in 2025" — 00:19–04:00

**Primary source:**
- **180M users, 14B kudos (2025, +20% YoY):** Strava's 12th Annual Year in Sport report (press.strava.com, 2025) — company-reported. **B−** (company data).
- **Kudos ↔ running frequency:** Franken, Tolsma et al., *"Kudos make you run! How runners influence each other on the online social network Strava"*, Social Networks (2022/2023, doi:10.1016/j.socnet.2022.10.001): longitudinal complete-network data from **five Strava clubs over 11 monthly periods**, analysed with RSiena (stochastic actor-oriented models): kudos and running frequency influence each other (a social-influence effect on running frequency). **Grade B−** (single study, five clubs; correlational network data with a causal model, not an RCT).
- **"Winnability… 2022 Science Direct study":** **not located.** Searches for a 2022 ScienceDirect paper on "winnability" as the strongest predictor of competitive motivation found only a Medium article repeating the video's claim and unrelated trait-competitiveness papers ("More than a game: Trait competitiveness predicts motivation in minimally competitive contexts", 2021). **Grade D.**
- **Clubs grew 59% in 2024:** Strava-reported (2024 Year in Sport); not independently verified.
- **"Without a traditional badge in sight":** overstated — Strava has achievements, trophies, segment leaderboards, Local Legends and challenges. What it doesn't have is a generic PBL layer; its gamification is *activity-derived* (segments, PRs, leaderboards).

**Analysis — what holds:** Strava's real mechanic is **local, winnable, activity-derived competition** (segments on your own routes, age/gender cohorts) plus **social acknowledgement** (kudos) — that is pull: it reflects real-world effort and makes it visible. **What's overstated:** the specific "winnability" study and the badge-free framing. **Aswattha takes:** if there is any social layer, it should be activity-derived and local (publishing a note, sharing a thread, kudos on a real artefact), never a global leaderboard of app usage. **Rejects:** global leaderboards, streak rankings, "empty metrics".

**Counter-example:** NOT: a global "most active thinkers this week" leaderboard. → INSTEAD: "Rishi published a note on X — 3 people found it useful" (real artefact, local).

### 5.4 "A 2025 peer-reviewed study in Frontiers in Psychology found that gamification feature richness follows an S-shaped curve. Adding features helps engagement up to a point. After that point, more features actually reverse engagement" — 04:34–05:01

**Primary source:** *"Is more always better? An S-shaped impact of gamification feature richness on exercise adherence intention"*, Frontiers in Psychology (October 2025, doi:10.3389/fpsyg.2025.1671543). **Method:** cross-sectional survey of university students; 657 began, **632 analysed** (54% female); self-reported gamification feature richness and exercise adherence *intention*; S-shaped association (low GFR no significant effect, medium positive, high reversing). **Grade C** — cross-sectional, self-report, single sample, "intention" not behaviour; cannot establish causality ("more features reverse engagement" is an interpretation).

**Analysis:** The direction is plausible and consistent with cognitive-load and overjustification research, but the study cannot show that adding features *causes* engagement to fall. **Aswattha takes:** fewer, deeper mechanics; one habit loop (Notice → Capture → Connect → Crystallise → Return), not a stack of streaks + points + challenges. **Rejects:** "add gamification features until retention moves".

**Counter-example:** NOT: bolting streaks, badges, challenges and a leaderboard onto the vault. → INSTEAD: one loop, one visible measure of real progress (the Canopy).

### 5.5 "The empirical proof here is Habitica… the peer-reviewed study on Habitica found that 100% of participants experienced counterproductive effects" — 05:01–05:29

**Primary source:** Diefenbach & Müssig, *"Counterproductive effects of gamification: An analysis on the example of the gamified task manager Habitica"*, International Journal of Human-Computer Studies 127: 190–210 (2019). **Method:** Study 1 — qualitative interview study using interpretative phenomenological analysis (IPA) with **one single user**, yielding seven themes of counterproductive effects (e.g., procrastination instead of getting things done) plus seven themes on the reward/punishment system; Study 2 — quantitative field study with **45 users over two weeks**, testing the themes and correlations. **Grade C** (small qualitative base + 45-user field study). **The video's "100% of participants" is false** — no such statistic is in the abstract; the study identifies seven counterproductive *effects*, not a 100% prevalence.

**Analysis:** The warning is legitimate: a game layer can become the work (managing HP, streaks, quests) and bury the actual behaviour. **Aswattha takes:** the game layer must never become the work; the "work" is thinking, and the app's job is to get out of the way (Design Law 1). **Rejects:** quote the study as "100% of users"; reject any layered gamification that competes with the task.

**Counter-example:** NOT: "Your habit failed — you lost 20 HP!" → INSTEAD: "You didn't write today. The thread is still here when you're ready."

### 5.6 "Research from the Decision Lab found that streaks gradually shift from motivational to obligational… a 2023 Belgium study of almost 2,500 adolescents found streak frequency correlates with FOMO, problematic smartphone use, and reduced social media self-control… In 2024 the Nevada Attorney General filed litigation against Snapchat… the EU Digital Fairness Act heading toward a legislative proposal in late 2026 is specifically aiming at addictive streak mechanics" — 05:56–06:47

**Primary source:**
- **Decision Lab:** "Streak Creep: When Gamified Engagement Mechanics Backfire" (The Decision Lab, 2 March 2026, Zakir Jamal) — a consultancy insight article, **not primary research**. **Grade D.**
- **Belgian adolescents:** Van Essen & Van Ouytsel, *"Snapchat streaks—How are these forms of gamified interactions associated with problematic smartphone use and fear of missing out among early adolescents?"*, Telematics and Informatics Reports 11: 100087 (2023). Data from the Belgian Early Adolescent Risk Study, collected **Spring 2019** in 12 schools in Dutch-speaking Belgium; paper-and-pencil surveys; early adolescents; cross-sectional. The video's "almost 2,500" is consistent with the study's sample (reported around 2,500); associations: streak frequency correlated with problematic smartphone use and FOMO (and lower self-control). **Grade B−** (cross-sectional, correlational, 2019 data).
- **Nevada AG:** Office of the Nevada Attorney General, 30 Jan 2024: civil actions against five social media platforms, including Snap; the Snap complaint (§105) describes "Interaction Streaks" and Snapstreaks as engagement-maximising design. **Confirmed.**
- **EU Digital Fairness Act:** proposal COM(2026) 1100 final, Brussels, 11 Nov 2026 — includes "addictive design" provisions covering infinite scrolling, autoplay, loot boxes, streaks, variable rewards, engagement-optimised recommenders and re-engagement push notifications. **Confirmed** (the video's "heading toward a legislative proposal in late 2026" was right).
- **Broken streaks:** *"On or Off Track: How (Broken) Streaks Affect Consumer Decisions"*, Journal of Consumer Research (2022/2023, seven studies): intact streaks highlighted via behaviour tracking increase subsequent engagement; broken streaks can demotivate. **Grade B−.**

**Analysis:** The streak critique is well supported: streaks can shift from "I want to" to "I can't miss", especially when long and loss-framed; the regulatory direction is real. **Aswattha takes:** at most an *optional*, forgiving rhythm; no loss-framed streak; no "streak freeze" monetisation; no streak-loss notifications. **Rejects:** the streak cliff, streak-loss copy, and "the longer the streak the better" design.

**Counter-example:** NOT: "Your 112-day streak will be lost in 3 hours — buy a freeze!" → INSTEAD: "Written 5 of the last 7 days. Missed days are fine."

### 5.7 "Variable reward magnitude… anticipation, not loss aversion. The gap between knowing a reward is coming and not knowing how big it is… same data, but one dopamine event becomes five" — 07:31–08:45

**Primary source:** The operant literature on **variable magnitude** schedules (Ferster & Skinner 1957) supports the behavioural claim (unpredictable magnitude sustains responding). Reward anticipation recruits dopamine-related circuitry (e.g., Knutson, Adams, Fong & Hommer 2001, J. Neuroscience: anticipation of reward correlates with nucleus accumbens activity; Schultz 1997: reward prediction error). The "one dopamine event becomes five" is neuromarketing gloss — there is no study measuring "five dopamine events" from a card-reveal flow. **Grade C** for anticipation/uncertainty; **D** for the "dopamine event" arithmetic.

**Analysis:** This is the Slot Machine again, dressed as "anticipation not loss". It is the most explicitly manipulative pattern in V5 (the agency's own fantasy card game is the example). **Aswattha rejects** variable-magnitude rewards, loot-box-like reveals, and manufactured anticipation. **Aswattha takes:** only *genuine* surprise that comes from the person's own material (a connection they hadn't seen, a note from last year), and even then, explainable ("why this") and never a payout. **Counter-example:** NOT: "Tap to reveal your daily mystery reward!" → INSTEAD: "This note connects to one you wrote in March — open the thread."

### 5.8 "An Apple Watch drove a 49.5% behavior change in 160,000 people purely through completion drive… the activity ring system… Gestalt principle of closure… users who regularly close rings are 48% less likely to experience poor sleep quality" — 00:19–00:28, 09:11–10:19

**Primary source (the actual paper):** Nazaret & Sapiro, *"A Large-Scale Observational Study of the Causal Effects of a Behavioral Health Nudge"*, NeurIPS 2022 Workshop "Causality for Real-world Impact" (Apple ML Research, Nov 2022; OpenReview 4NocV3GQRG9). **Method:** over **76 billion minutes** of private, anonymised observational standing data from **more than 160,000 subjects** in the Apple Heart and Movement Study (2019–2022); a regression-discontinuity design for time-series data with time-varying treatment, estimating the causal effect of the **standing notification** (delivered if the wearer has been sitting for the first 50 minutes of an hour) on standing probability. **Findings:** the **nudge increases the probability of standing by up to 49.5%** across the studied population; similar for male/female, larger in older people (>60% for 75+); **for users who close their Activity rings regularly, the standing nudge almost triples their probability of standing** (correlational moderation). **Grade B** for the study (observational RD design, not an RCT; company data, workshop paper).

**What the video claims vs what the paper says:** the 49.5% is the effect of a **standing reminder**, not of "completion drive"; the 160,000 is the AHMS cohort, not a trial of rings; "purely through completion drive" is not in the paper; the rings' role is a *correlate* of responsiveness (people who already close rings respond more to the nudge). The **48% sleep** figure comes from a separate AHMS analysis (reported April 2025, e.g., 9to5Mac/ZDNet): people who regularly closed their rings were **48% less likely to experience poor sleep quality** (waking frequently) and 73% less likely to experience [another outcome] — **observational association**, not a causal effect of rings. **Gestalt closure:** the perceptual principle (closure) is well established in vision science (Wertheimer, Koffka, Köhler); "the brain is hardwired to perceive incomplete patterns as demanding completion" is an extrapolation from perception to motivation, and the Zeigarnik meta-analysis (1.9.1) shows the memory version does not replicate (the resumption tendency does). **Grade B** for the nudge study; **X** for "completion drive caused 49.5% behaviour change".

**Analysis — what holds:** simple, well-timed prompts can nudge a real behaviour (standing) in a huge observational cohort; and people who already track/close rings are more responsive. **What's overstated:** the video turns a nudge study into proof of a gamification principle, then adds an observational sleep correlation as if it were an outcome of the rings. **Manipulation vs pull:** a stand reminder serves the person's health (pull); a completion ring that manufactures guilt when the person's body needs rest is manipulation. **Aswattha takes:** completion cues only for *real, person-chosen* goals ("2 of 3 threads connected"; "this note is 1 link from the Canopy"); the smallest act counts; rest is allowed. **Rejects:** "close all rings every day" pressure; "48% less likely to have poor sleep" as a promise; calling the 49.5% "completion drive".

**Counter-example:** NOT: "You broke your rings — you're 48% more likely to sleep badly!" → INSTEAD: "You've written 4 days this week; the thread is here when you want it."

### 5.9 "The 2024 Springer Nature meta-analysis on gamification found… gamification reliably improves a user's perception of autonomy and relatedness, but has minimal impact on competence… Peloton… members who use the social and output features work out 15% more frequently… Chess.com ELO… Garmin" — 10:36–11:48

**Primary source (meta-analysis):** Li, Hew & Du (2024), *Educational Technology Research and Development* 72: 765–796 (Springer Nature; published 16 Jan 2024): 35 independent interventions, 2,500 participants; overall g = 0.257; **autonomy g = 0.638; relatedness g = 1.776; competence g = 0.277** (the authors' wording: "minimal impact on competency"). **Grade B** (education context; high heterogeneity; the relatedness CI is very wide [0.737, 2.814], so treat that estimate with caution).

**Primary source (Peloton 15%):** **Not located.** No peer-reviewed or company publication found for "members who use social and output features work out 15% more frequently". **Grade D.** (Peloton's own research reports and press exist; this exact figure is unverified.)

**Analysis:** The meta-analysis supports the video's *competence* point: gamification often boosts how connected/autonomous students feel but does little for perceived competence — and competence is the need most tied to intrinsic motivation (Ryan & Deci 2000). Peloton/Chess.com/Garmin are examples of **competence feedback** (output measured, PRs flagged, ELO, training readiness) — the principle is sound; the numbers are unverified. **Aswattha takes:** competence feedback on the actual work — words owned, links made, notes grown, "you asked a better question this week" — and no recognition theatre. **Rejects:** "15% more frequent" as evidence; social features that exist to drive frequency rather than help.

**Counter-example:** NOT: "Share your streak to unlock the leaderboard." → INSTEAD: "You own 12 words now — here's the one you learned first."

---

## Part 6 — V6: Tim Gabe, *The Only Formula Behind Truly Great Apps* (`YS7uOXjmJTA`)

The video scores an AI-built alarm app at four "levels" on three dimensions — **point of view** ("does the app actually stand for something?"), **consistency** ("one system instead of five stitched together"), **execution** ("interesting product craft or thoughtful execution") — and argues AI raises the floor for everyone while the ceiling is human direction/taste. It is the most editorial video of the nine: almost every claim is a judgement, with one research citation (Contra's Human Creativity Benchmark) and one named agency example (Porto Rocha / Nano Banana). The useful part is the scorecard as a *critique tool*; the weak part is presenting taste/direction as a measured formula.

### 6.1 "Four distinct levels… a scoreboard with three dimensions: point of view, consistency, execution… each scored 1 to 5" — 00:46–01:14

**Primary source:** A practitioner framework created by the video; no validation study. **Grade D** (as a framework). The three dimensions map onto real literatures (brand distinctiveness/identity; consistency/fluency/design systems; craft/quality/execution), each of which has partial evidence (6.3–6.5). **Analysis:** As a *critique lens* it is useful: does this screen stand for something, does it belong to one system, is there craft? As a *formula* it is not evidence. **Aswattha takes:** the three questions as a review lens alongside the coherence pass/the polish research pass's checklists (point of view = Aswattha's design laws; consistency = one type/colour/radius/spacing system; execution = states, motion, copy). **Rejects:** treating the 1–5 scores as measurements.

**Counter-example:** NOT: "We scored 11/15, ship it." → INSTEAD: "Every screen passes the one-system check and the neglected-states check; a human decided what Aswattha stands for."

### 6.2 "A study going around right now made by Contra… they put the best AI models head-to-head on design, and the ones with the best taste won easily, but on vague briefs. The second someone handed them a real specific creative direction, those same models lost to a model that just followed the direction really well" — 02:51–03:18

**Primary source:** Contra Labs, *"The Human Creativity Benchmark"* (arXiv 2606.30561; April 2026; ICML 2026 GenAI Creativity workshop paper; companion to Contra's *Creative Intelligence 2026* report surveying 150k+ creatives). **What the paper actually finds:** professional evaluators' judgements split into **convergence** (agreement on verifiable dimensions: technical correctness, visual hierarchy, prompt adherence) and **divergence** (legitimate disagreement on taste-driven dimensions: aesthetic direction, mood, conceptual risk); models tend toward mode collapse/averaged aesthetics; **no current model is reliably both convergent (correct) and steerable (follows taste/direction)**; models should be evaluated on both axes separately. **Grade C** (industry-lab benchmark/preprint; single evaluation framework; not yet independently replicated). **The video's specific "best taste wins on vague briefs, direction-follower wins on specific briefs" is a popularised gloss, not the paper's headline finding.**

**Analysis:** The underlying point is sound and supported by the paper: models converge on safe averages; a human direction ("this app should feel like a calm sunrise") is what makes output distinctive. **What's overstated:** "the real ceiling is the direction" as a law; the paper shows a measurement problem (convergence vs divergence), not a formula for winning. **Aswattha takes:** direction as a real artefact — Aswattha's design laws, the Canopy metaphor, the type/colour system, and the block forms are the "direction" every screen must honour. **Rejects:** citing Contra as proof that taste beats execution; "taste" as a substitute for testing.

**Counter-example:** NOT: "Prompt the model with 'make it premium' and hope." → INSTEAD: give the model Aswattha's design laws, tokens, block forms and states checklist, then verify with the checklist and with people.

### 6.3 "Point of view. Does the app actually stand for something or is it just kind of there?" — 00:55–01:00

**Primary source:** No direct study of "app point of view". The adjacent, contested literature:
- **Byron Sharp, *How Brands Grow* (2010):** growth comes mainly from **penetration** (more buyers), **availability** and **distinctive assets**; "differentiation" (unique meaningful attributes) is largely a myth — most brands are seen as similar, and loyalty/differentiation explain less than marketers think. Sharp's "distinctiveness" (easily recognised cues) is the evidence-aligned version of "point of view".
- **Kantar's "meaningfully different" (BrandZ):** argues brands that are meaningfully different grow faster — the counter-position; the two schools use different data and definitions.
- **Brand purpose:** industry claims (e.g., purpose-led brands grow faster) are largely correlational/consultancy-published; academic work finds purpose can help but also triggers scepticism/"woke-washing" when perceived as inauthentic (e.g., research on brand activism and authenticity; no single decisive study).
- **Product "opinionated software":** practitioner concept (e.g., Linear, Basecamp); no peer-reviewed literature. **Grade C/D.**

**Analysis:** "Point of view" is best understood as **distinctiveness + coherence**: a small number of recognisable, consistent choices that make Aswattha recognisably Aswattha (the Canopy, block forms, Basteleur + Figtree + Source Serif 4 + JetBrains Mono, true-black/paper themes). It is not a slogan or a mission statement, and it does not need to "stand for something" in a political sense. **Aswattha takes:** distinctiveness as design law — the graph/Canopy, block forms, typography, colour, one easing; the app's "point of view" is its design laws (natural use, zero documentation, graph backbone, small things, app-not-web-page, feel solid, block forms). **Rejects:** purpose-washing, "brand story" copy in the UI, and "differentiation" as a feature checklist.

**Counter-example:** NOT: an About page that says "We believe in the power of ideas." → INSTEAD: the app itself looks and behaves like no other thinking tool: block forms read as questions/contrasts/evidence, and the Canopy grows as the vault grows.

### 6.4 "Consistency. Does the app hold together like one system instead of five different apps stitched into one?" — 01:00–01:04

**Primary source:** Convergent evidence:
- **Processing fluency:** Reber, Schwarz & Winkielman (2004, PSPR): easier-to-process stimuli are liked more, judged more trustworthy and more familiar; Alter & Oppenheimer, *"Uniting the tribes of fluency"*, Social and Personality Psychology Compass 3(2): 219–235 (2009).
- **Transfer of learning:** Thorndike & Woodworth (1901, Psychological Review): transfer depends on identical elements — learning carries over when elements are the same; "consistency and standards" is Nielsen's heuristic #4 (Nielsen 1994), a heuristic rather than an experiment.
- **Mental models:** Johnson-Laird (1983); Norman, *The Design of Everyday Things* (1988): users build a mental model; consistency lets them reuse it.
- **Brand consistency:** academic evidence is mostly correlational (brand consistency ↔ trust/equity); industry reports (e.g., Lucidpress) are not peer-reviewed. **Grade B−** for fluency/transfer; **C** for brand-consistency claims.

**Analysis:** Holds: one type scale, one colour system, one radius/spacing scale, one motion easing, one interaction grammar make a product feel like one place and lower learning cost. **What's overstated:** "consistency creates trust" is a chain of plausible links (fluency → liking → trust), not a measured law; consistency must leave room for one distinctive thing (4.2). **Aswattha takes:** one design system (the coherence pass: one type scale, one squircle radius scale, one spacing scale, one easing; Design Law 4), consistent states and components, "the same product from screen 1 to screen 80". **Rejects:** bespoke one-off screens and five visual dialects.

**Counter-example:** NOT: screen 1 uses 8 px radii, screen 80 uses 14 px and a new grey. → INSTEAD: one radius scale, one neutral ramp, one easing — checked by a token audit.

### 6.5 "Execution. Is there any interesting product craft or thoughtful execution in this app at all?" — 01:04–01:14; "to turn the alarm off, you have to shake the phone for 15 seconds… there is no snooze button… the function finally matches the goal" — 12:07–13:00

**Primary source:** Craft/quality literature:
- **Kano model** (Kano et al. 1984): must-be, performance and attractive quality — "execution" is mostly must-be plus selective attractive.
- **Effort heuristic** (Kruger et al. 2004): effort → perceived quality; replication mixed (Ziano et al. 2023, Collabra: mixed results for Experiments 1–2).
- **Peak–end rule** (Alaybek et al. 2022): the ending and peak shape remembered quality.
- **Progress principle** (Amabile & Kramer, *The Progress Principle*, 2011): analysis of ~12,000 daily diary entries from 238 professionals — progress in meaningful work is the strongest driver of positive inner work life; setbacks are the strongest driver of negative.
- **The alarm-shake example:** a design decision (no snooze; 15-second shake) that aligns the mechanism with the goal (waking up). No study tests it; it is an illustration of "execution = making the function match the human moment". **Grade C/D** for the specific; **B−** for Kano/progress principle as background.

**Analysis:** Execution is where the evidence is thinnest as a *general* claim but strongest as a *local* practice: watch people, find the moment that matters, design it precisely, test it. The alarm example is good because it asks "what is the human moment?" (a half-asleep body) rather than "what do alarm apps look like?" — that is the same move as the coherence pass's neglected-states and the Undertone second-visit moment. **Aswattha takes:** execution as a weekly craft loop (one quality fix per week; states checked; 5-user tests; parallel directions); the human moment for Aswattha is *the thought arriving* (capture must be one keystroke, never lose text) and *returning to a thread* (state preserved, one quiet "where you left off"). **Rejects:** craft as decoration; "execution" without testing.

**Counter-example:** NOT: an alarm app with a pretty snooze button. → INSTEAD: an alarm that knows the person is half-asleep — the interaction is designed for the body, not the mockup.

### 6.6 "Level three: every scrap of context at once… the whole system starts coming apart… more context and direction can make it objectively worse… this is the exact opposite of how it works with a human" — 05:07–06:50

**Primary source:** No direct study located for "more context makes AI design worse" (the Contra HCB relates: models converge and are not reliably steerable; prompt adherence is a separate axis). The claim is plausible (conflicting instructions, context dilution) but is an observation from the video's own demo. **Grade D.**

**Analysis:** For Aswattha the practical lesson is not about AI prompting but about *design systems*: a screen with too many competing directions becomes a Frankenstein; one direction, enforced by tokens and a checklist, holds. **Aswattha takes:** one direction per screen, enforced by the design system and the slop test (the slop-test pass). **Rejects:** "add more references/features" as a path to quality.

**Counter-example:** NOT: "Add every cool pattern from every app we like." → INSTEAD: one system, one easing, one distinctive thing per screen.

### 6.7 "Porto Rocha delivered an insane brand on the back of Nano Banana in early 2026… AI is now the ship while a human is the captain" — 10:47–11:00, 09:55–10:05

**Primary source:** Agency/case anecdote and opinion; unverifiable. **Grade D.**

**Analysis:** The "AI is the ship, human is the captain" line is a fair description of a workflow (generate options fast, direct with taste, verify with tests) but it is not evidence. **Aswattha takes:** use AI for volume and speed (prototypes, variants, copy drafts) with human direction and checklist verification; never let generated UI ship without the states test. **Rejects:** the hype frame.

**Counter-example:** NOT: "The model made it, so it's done." → INSTEAD: the model generated 5 variants; a human picked one against the design laws; the states and a11y checks passed.

---

## Part 7 — V7: Enrico Tartarotti, *Behind The Scenes Of Linear's INSANE Design* (`icRjQePEa_A`)

This is an interview-led teardown of Linear (issue tracker for developers) with its designers and engineers: opinionated software ("not about giving people what they ask for"), hidden defaults (due dates in a submenu, one assignee per issue), the craft details (submenu triangles, menu animation origin, tooltip timing, label picker behaviour), the sync engine ("no loading screens"), the "know what not to animate" principle, the theme system (3 variables → ~90 colours), the weekly quality sessions ("every engineer does one quality fix" for ~2 years), and the AI-era code-review redesign (five directions, "sum of a thousand of these is what makes a product good"). It is the best video in the corpus for *how a high-craft team actually works* — and almost everything in it is practitioner evidence: the mechanisms are real and grounded in HCI research (Fitts, steering law, response times, progressive disclosure, local-first), while the specific Linear anecdotes are not studies.

### 7.1 "Building great tools is not about giving people what they ask for" — 01:29; "a lot of people ask for due dates on issues… it creates a bad experience for most people if you add due dates to everything… when you create an issue, you have to go into a sub menu to add a due date… the field exists, but it's not visible unless you actually set it" — 02:36–03:02; "we always talk a lot to customers… but at the same time having the strong point of view of what things should be like" — 06:38–06:55

**Primary source:** Linear designers' own account (interview). Research context:
- **Lead-user research:** von Hippel, *"Lead users: A source of novel product concepts"*, Management Science 32(7): 791–805 (1986): lead users (ahead of the market, with strong needs) are a rich source of *needs* and solution concepts; Lilien, Morrison, Searls, Sonnack & von Hippel, *"Performance assessment of the lead user idea-generation process for new product development"*, Management Science 48(8): 1042–1059 (2002): lead-user projects produced ideas with higher novelty and higher projected sales than conventional teams (the often-cited "~8×" projected sales figure). **Grade B−.**
- **Say–do gap:** LaPiere (1934, *"Attitudes vs. actions"*): stated attitudes poorly predicted behaviour; Sheeran, *"Intention–behavior relations: A conceptual and empirical review"*, European Review of Social Psychology 12: 1–36 (2002): meta-analysis, intention–behaviour correlation r ≈ 0.53 (so intentions explain only ~28% of behaviour variance). **Grade B.**
- **"Faster horses":** the Henry Ford quote ("If I had asked people what they wanted, they would have said faster horses") has **no documented source** in Ford's writings or interviews; it is a 20th-century attribution (Quote Investigator traces variants to the 1920s–30s, not Ford). **Grade D/X.**
- **Opinionated software / defaults:** the design move (field exists but hidden until used) is **progressive disclosure** (Nielsen 2006) + **defaults** (Johnson & Goldstein 2003: defaults stick; Madrian & Shea 2001: 401(k) auto-enrolment). **Grade B−.**

**Analysis — what holds:** users are excellent at describing *problems and needs*, poor at specifying *solutions*; a strong product point of view (with defaults that encode it) is how a tool shapes work for the better. Linear's due-date example is a good one: making a field slightly harder to add means people use it only when it matters — a deliberate friction (see "sludge" vs "friction by design", Thaler 2018). **What's overstated:** "not about giving people what they ask for" as a blanket rule is wrong: Linear *does* talk a lot to customers; the actual rule is "ask about problems, design solutions, hold a point of view, make defaults that serve the person's goal". **Manipulation vs pull:** hiding a due date to reduce noise is pull (it serves the team's stated goal of focusing on what matters); hiding an unsubscribe button is manipulation (same mechanism, opposite intent — the test is whether the default serves the person's own goal and is discoverable when needed). **Aswattha takes:** opinionated defaults that serve thinking (infer type/relations/tags; one primary action; no classification forms), with a one-tap override; talk to users about their thinking problems, not about feature requests. **Rejects:** "users don't know what they want, so ignore them"; and equally, "the user asked for a button, so add it".

**Counter-example:** NOT: "A user asked for a tag picker on every note, so we added a form." → INSTEAD: tags are inferred; the one-tap override is there when the person wants it; we asked users *where they lose thoughts*, not what buttons to add.

### 7.2 "When you have a submenu and you move the mouse to some of the things in the bottom of the submenu, it naturally tends to go this way, so you have the triangle to help you do that without closing the menu" — 08:55–09:12

**Primary source:** The **safe triangle** / safe polygon concept (practitioner-documented: Smashing Magazine, *"Better Context Menus With Safe Triangles"*, Aug 2023; Aza Raskin's "safe triangle" concept; also called "menu aim" / "hover intent"). The underlying law: **Fitts's law** (1954) — the effective target width of a submenu is increased by the triangular path because the pointer is moving toward a target; **steering law** (Accot & Zhai, *"Beyond Fitts' law: Models for trajectory-based HCI tasks"*, CHI 1997): movement time through a constrained path depends on path length and width; and **touch scrolling transfer functions** (CHI/UIST 2013): 1:1 mapping between finger and content maximises perceived direct control of a physical surface. **Grade B−** (the laws are strong; the specific triangle is practitioner-documented, not a peer-reviewed RCT).

**Analysis:** Holds: menu paths should be forgiving; submenus should open toward where the pointer naturally goes; "hover intent" (delay before opening, instant after) prevents accidental opens. **Aswattha takes:** for any submenu/context menu, implement the safe triangle, a hover-intent delay on first open, and instant subsequent opens; menus open toward the pointer and animate from the trigger (7.3). **Rejects:** submenus that close the moment the pointer leaves the parent row.

**Counter-example:** NOT: a submenu that vanishes when the pointer crosses a 2 px gap. → INSTEAD: a safe triangle keeps it open while the pointer moves diagonally toward the submenu.

### 7.3 "We have menus that open and the way they animate in… a lot of products do this mistake that they don't animate the menus so that they sort of [come] out of the trigger… here the menu opens down and to the right so the animation also goes down into the same… this goes down to the left so the animation goes down into the left" — 09:20–09:44

**Primary source:** Spatial continuity / animation research:
- **Animated transitions:** Heer & Robertson, *"Animated transitions in statistical data graphics"*, IEEE TVCG 13(6): 1240–1247 (2007): animated transitions improved graphical perception and recall of changes (modest effects); "GraphDiaries" (Bach, Pietriga & Fekete 2013): animated transitions aid temporal navigation in dynamic networks.
- **Animation duration and perceived wait:** *"Optimizing Animation Speed: Convex Effects on Perceived Waiting Time and Digital Customer Experience"*, Journal of Consumer Research 53(1): 136 (2026): moderate-speed animations minimise perceived waiting time compared with faster or slower ones (a convex, not linear, relationship); Material Design guidance: 200–300 ms for most transitions; Apple HIG `motion.md`: "aim for brevity and precision in feedback animations".
- **Spatial continuity / mental models:** Norman (1988); the "spatial contiguity" principle; Apple's WWDC 2018 *"Designing Fluid Interfaces"* (interruptible, physics-based transitions — practitioner).
**Grade B−** for transition/duration evidence; **C** for "animate from the trigger" as a specific tested rule.

**Analysis:** Holds: an animation that originates from its trigger preserves the person's spatial model; animation should explain (where did this come from, where did it go), be brief (150–300 ms), interruptible, and reduced-motion-safe. **What's overstated:** "animation is always better" — the video's own "know what not to animate" (7.6) is the corrective. **Aswattha takes:** one easing (`cubic-bezier(.22,1,.36,1)`), origin from the trigger, 150–300 ms, interruptible, no animation for keyboard-driven actions or high-frequency surfaces (per the "remove-animations" principle), reduced-motion fallbacks. **Rejects:** animations that play from the centre or from nowhere; decorative loops.

**Counter-example:** NOT: a context menu that fades in at the centre of the screen. → INSTEAD: it scales/fades from the button that opened it, in 180 ms, and can be interrupted.

### 7.4 "We have a lot of tooltips… if you hover one, it appears after like a second or something. Then if you hover to the next one, it appears instantly" — 11:41–12:15

**Primary source:** Practitioner/OS convention: macOS/iOS tooltips show after a delay (~1 s) and subsequent tooltips appear faster ("warm-up"); NN/g tooltip guidelines recommend short delays and not hiding critical info in tooltips. Research: **Bailly, Lecolinet & Nigay, *"Visual menu techniques"*, ACM Computing Surveys 49(4): 1–41 (2016)** reviews hover/menu techniques; hover-delay studies exist in the menu literature (delay before opening reduces accidental activation but adds latency). **Grade C** (convention + weak direct evidence).

**Analysis:** Holds: a first-tooltip delay prevents flicker; once the person is clearly exploring (moving between icon buttons), instant tooltips are better. **Aswattha takes:** tooltips on all icon-only buttons (the coherence pass/the polish research pass), ~500–1000 ms first delay, instant within a hover session, tooltip content = plain action name + shortcut; never put essential information only in a tooltip. **Rejects:** instant tooltips on every hover (flicker) and tooltips that never appear.

**Counter-example:** NOT: every hover pops a tooltip immediately, covering the UI. → INSTEAD: first tooltip after ~700 ms; the next one instant; keyboard focus shows it too.

### 7.5 "It doesn't have loading screens. Everything you do is just instantaneous… Linear keeps a copy of your entire workspace right inside your browser or your computer… the sync engine sends it to the server in the background" — 14:58–15:57

**Primary source:**
- **Local-first software:** Kleppmann, Wiggins, van Hardenberg & McGranaghan, *"Local-first software: You own your data, in spite of the cloud"*, Onward! 2019 (ACM): a position paper defining seven ideals (fast, multi-device, offline, collaboration, long-term preservation, privacy, user control) — not an empirical study. **Grade C.**
- **Response-time evidence:** Doherty & Thadhani (1982, ≈400 ms); Nielsen (1993: 0.1/1/10 s); Card, Robertson & Mackinlay (1991); Myers (1985): percent-done progress indicators improve satisfaction and reduce abandonment; Nielsen's "visibility of system status". **Grade B.**
- **Optimistic UI / perceived performance:** practitioner literature; the 1:1 touch transfer function research (direct manipulation) supports immediate feedback. **Grade B−.**

**Analysis:** Holds: local-first + optimistic updates is the strongest "feel solid" move available (Design Law 6); a thinking tool should never make the person wait on the network to write a thought. **Aswattha takes:** local-first vault; write locally before any UI confirmation; optimistic UI with a quiet sync state; determinate progress for indexing; no blocking spinners. **Rejects:** server round-trip on capture; "loading…" over local data; sync errors that lose text.

**Counter-example:** NOT: a spinner while the note saves to the cloud. → INSTEAD: the note appears instantly in the vault, saved locally; a quiet "Synced" appears when it lands.

### 7.6 "While animation is useful and makes the entire interface feel fluid, knowing what to not animate is probably even more important… if you put animation everywhere, the UI is becoming like a Christmas tree" — 17:24–18:07

**Primary source:** Convergent: attention research (Mark 1.9.6); **animation should show purpose** (drag-to-status needs confirmation); "remove-animations" principles (motion on keyboard actions, high-frequency surfaces, functional immediacy); accessibility (WCAG 2.3.3 Animation from Interactions; reduced motion); **feedback intervention meta-analysis** (Kluger & DeNisi 1996: feedback can hurt performance in 38% of effects); cognitive load (Sweller 1988). **Grade B−** for the principle; no single study on "Christmas tree UI".

**Analysis:** Holds: animation is a scarce signal; use it where it explains cause and effect (where a thing came from, where it went, that a drag will land), and nowhere else. **Aswattha takes:** animate only causal transitions (menu origin, card-to-note, drag landing, undo restoration) at 150–300 ms; no animation on keyboard actions or scrolling; no hidden loops; reduced-motion alternatives. **Rejects:** decorative animation, staggered reveals on every screen, animated gradients/loops.

**Counter-example:** NOT: every list item fades and slides in on scroll. → INSTEAD: content is simply there; motion only when something moves or changes state.

### 7.7 "We have a lot of themes… three variables. You select the accent color, background color, and contrast… we derive 80–90 colours from that… before their redesign every theme needed 98 variables defined one by one" — 18:07–18:53

**Primary source:** Design-system practice; no study. The principle (tokenised colour, derived ramps, contrast-checked) is supported by accessibility research (contrast ratios: WCAG 2.x; Apple HIG 4.5:1 / 3:1; the polish research pass's contrast audit). **Grade C/D** for the specific system; **B** for contrast/consistency.

**Analysis:** Holds: a small set of inputs deriving a consistent, contrast-checked palette is how a team keeps "one system" while offering themes (Onyx/Ink/Paper in Aswattha). **Aswattha takes:** tokenised colour with computed contrast (the coherence pass's contrast checks; the polish research pass's floor), one radius/spacing/type scale, themes as token sets. **Rejects:** ad-hoc per-screen colours; low-contrast "aesthetic" greys.

**Counter-example:** NOT: a new grey for each screen. → INSTEAD: one neutral ramp, contrast computed, Night and Day themes derived from the same tokens.

### 7.8 "We do these quality sessions every week where every engineer does one quality fix… now we've done it for two years… the sum of a thousand of these is what makes a product good" — 23:47–24:03, 32:06–32:25

**Primary source:**
- **Progress principle:** Amabile & Kramer, *The Progress Principle* (2011): analysis of ~12,000 diary entries from 238 professionals in 26 project teams; **progress in meaningful work** was the single strongest driver of positive "inner work life"; setbacks were the strongest driver of negative.
- **Small wins:** Weick, *"Small wins: Redefining the scale of social problems"*, American Psychologist 39(1): 40–49 (1984): small, concrete, winnable changes build momentum and reduce overwhelm.
- **"Broken windows":** Wilson & Kelling (1982, Atlantic): the policing theory is contested (Harcourt & Ludwig 2006, *"Broken windows: New evidence from New York City and a five-city social experiment"*); as a software metaphor (Hunt & Thomas, *The Pragmatic Programmer*, 1999: "don't live with broken windows") it is practitioner wisdom.
- **Quality culture / code review:** empirical software-engineering evidence on code review effectiveness exists (e.g., "the effectiveness of code review" — small/medium effects), but no study of "one quality fix per engineer per week". **Grade C** for the practice; **B−** for progress principle/small wins.

**Analysis:** Holds: a standing, small, winnable craft habit (one fix per week; one quality session) is how a product stays coherent as it grows — the progress principle explains why it also feels good. **Aswattha takes:** a weekly craft loop with a concrete checklist item (the polish research pass/the slop-test pass), a "small fixes are as important as big features" rule (the video's own phrase), and visible progress. **Rejects:** "quality is what you fix at the end if there's time".

**Counter-example:** NOT: "We'll do a polish pass after launch." → INSTEAD: every week, one named quality fix ships with a before/after measurement.

### 7.9 "We built out five different directions and try them out… the placement of this button has changed so many times and we even try in production with the team" — 27:53–28:35

**Primary source:** **Parallel prototyping** (Dow et al. 2010: parallel prototypes → higher-rated designs, more divergence, higher self-efficacy); **design fixation** (Jansson & Smith 1991); Apple's 10-3-1 (Kocienda 2018, anecdote); **dogfooding** (practitioner). **Grade B−** for parallel prototyping; **D** for the specific Linear story.

**Analysis:** Holds: generating several directions in parallel, trying them in the real product with the team, and choosing against the goal beats polishing one idea. **Aswattha takes:** for big moments (Home, note, reader, Canopy), generate 3–5 directions and test them with the checklist and with people; dogfood the app (Rishi uses it daily; the team builds in it). **Rejects:** "we already know the design".

**Counter-example:** NOT: one mockup, three weeks of polish. → INSTEAD: five directions, a day of comparison, one chosen, then polished.

### 7.10 "Whisper Flow… 700 milliseconds from the moment you release the dictation key to the words appearing… 200 for voice, 200 for the model, 200 for the round trip" — 19:36–20:47

**Primary source:** Response-time thresholds (Doherty 1982; Nielsen 1993; Card et al. 1991); **automation trust**: Lee & See, *"Trust in automation: Designing for appropriate reliance"*, Human Factors 46(1): 50–80 (2004); **algorithm aversion**: Dietvorst, Simmons & Massey, *"Algorithm aversion: People erroneously avoid algorithms after seeing them err"*, JEP: General 144(1): 114–126 (2015): people lose trust after seeing errors, even when the algorithm outperforms humans. **Grade B−.**

**Analysis:** Holds: a latency budget (what the person feels as instant) is a design decision, and trust is lost on the first visible error. **Aswattha takes:** a latency budget per action (capture <100 ms; note open <100 ms local; search <200 ms; sync quiet in background); never show a wrong/lost result silently; errors keep the person's text. **Rejects:** "the network will catch up" and "the first error is fine".

**Counter-example:** NOT: "The save failed silently." → INSTEAD: "Saved locally — sync will retry; your text is here."

---

## Part 8 — V8: Tim Gabe, *What Founders Can Learn From Apple's Design Domination* (`doiaMtD80p8`)

The video's four "sneaky principles": **physics** (rubber-band overscroll, gestures that feel inevitable, drag-and-drop from Xerox PARC 1973), **micro-feedback** (haptics, sounds, elastic bounces), **subconscious cues** (the home indicator; gradual transitions), and **math** (squircles, golden ratio, consistent spacing, haptics) — plus "what they leave out" (HIG, iOS 17 adoption 77% vs Android 14 13%, the three-tap rule, remove everything, ecosystem consistency, transitions, mental maps, muscle memory). It is the most folklore-heavy video of the nine: the design instincts are good (direct manipulation, brief feedback, consistency, one primary action), but the causal claims are mostly unverified, and several "facts" are wrong or misleading.

### 8.1 "The rubber band effect when you scroll past the end of content on your iPhone… it's actually doing something much deeper. It's making the digital world feel physical… your brain doesn't think software. It thinks real object with weight and momentum" — 00:44–01:10

**Primary source:** **Direct manipulation:** Shneiderman, *"Direct manipulation: A step beyond programming languages"*, IEEE Computer 16(8): 57–69 (1983): continuous representation of objects, physical actions instead of syntax, rapid/incremental/reversible operations with immediately visible impact. **Touch transfer functions:** *"Touch scrolling transfer functions"* (CHI 2013, doi:10.1145/2501988.2501995): iOS and Android maintain a 1:1 mapping between finger movement and content while in contact, which "is likely to maximise the user's perception of direct control of a physical surface"; both use a slop/hysteresis threshold. **Elastic edges:** *"Elastic Cursor and Elastic Edge"* (UIST 2015 adjunct, doi:10.1145/2815585.2815726): lightweight physical simulations of elastic behaviour on interface elements "can improve precision, usability, and cueing on the use of edge-scroll… and make experiences more playful and easier to use". **Practitioner:** Apple's WWDC 2018 *"Designing Fluid Interfaces"* (rubber-banding, momentum, interruptibility). **Grade B−** (converging HCI research; the specific "brain thinks real object" is a metaphor, not a measured finding).

**Analysis:** Holds: 1:1 tracking, momentum and a rubber-band boundary make scrolling feel like a physical surface and cue the edge; elastic feedback can improve precision and cueing. **What's overstated:** "the brain doesn't think software, it thinks real object" is poetic; the evidence is about direct control, predictability and cueing. **Aswattha takes:** 1:1 tracking on scroll/drag, rubber-band overscroll at edges (40 px at 0.3 resistance, spring back 460 ms, reduced-motion-safe — the coherence pass's implementation), interruptible gestures, no gesture that fights the platform. **Rejects:** fake physics that delays the person's action; non-interruptible animations.

**Counter-example:** NOT: a scroll that snaps or resists mid-content. → INSTEAD: 1:1 tracking, elastic only at the edge, spring back when released.

### 8.2 "They obsess over tiny, almost invisible feedback cues… subtle vibrations, elastic bounces, precise buttery smooth animations… the bounce at the top and bottom of a scroll view isn't just flare. It reassures you the interface is responsive and alive" — 02:04–02:28

**Primary source:** **Haptics:** Hoggan, Brewster & Johnston, *"Investigating the effectiveness of tactile feedback for mobile touchscreens"*, CHI 2008: tactile feedback improved text-entry speed and accuracy and reduced errors; Brewster & Brown (2004) on tactile feedback in mobile interaction; multimodal feedback research generally finds small positive effects on performance/experience. **Feedback can backfire:** Kluger & DeNisi, *"The effects of feedback interventions on performance: A historical review, a meta-analysis, and a preliminary feedback intervention theory"*, Psychological Bulletin 119(2): 254–284 (1996): 607 effect sizes, average d = 0.41, but **38% of effects were negative**. **Microinteractions:** Saffer, *Microinteractions* (2013) — practitioner. **Grade B−** for multimodal feedback; **C** for "bounce reassures the interface is alive" (plausible, not directly tested).

**Analysis:** Holds: brief, consistent, causal feedback (visual + optional haptic) helps people know an action registered; but more feedback is not better — feedback must match significance (Apple HIG `feedback.md`: confirm significant actions; "people typically expect their action or task to succeed, they only need to know when it doesn't"). **Aswattha takes:** feedback matched to significance: press feedback scale(.97), a subtle haptic/sound only for meaningful moments (off by default, optional), no toast for every action, no celebratory noise on routine saves. **Rejects:** "bounce/confetti everywhere"; sound on by default.

**Counter-example:** NOT: a toast + sound + confetti on every save. → INSTEAD: a quiet visual settle; celebration only for real milestones.

### 8.3 "While drag and drop was pioneered at Xerox PARC in 1973, Apple was instrumental in popularizing and redefining it for a mass audience with the Macintosh" — 02:39–02:55

**Primary source:** History: the Xerox Alto (1973) at Xerox PARC had a graphical user interface with windows, icons and a mouse; drag-and-drop was developed in that lineage (Larry Tesler and colleagues at PARC; the Alto is the usual "first GUI" reference); Apple's Lisa (1983) and Macintosh (1984) popularised the GUI and drag-and-drop for mass users. **Grade A** for the history in broad strokes; "pioneered in 1973" is a simplification.

**Analysis:** Holds: direct manipulation (grab, move, release) is older than the web and maps to a real human skill. **Aswattha takes:** drag-and-drop where it is natural (moving a block, connecting notes, dragging to the Canopy) with a keyboard-accessible alternative (Design Law 1: one-tap override). **Rejects:** drag-only interactions with no keyboard path.

**Counter-example:** NOT: a graph link you can only create by dragging. → INSTEAD: drag or type `[[` — both create the link.

### 8.4 "That tiny line at the bottom of your iPhone screen… over 10 years, Apple gradually trained billions of users to swipe home without any tutorials… from a physical home button to a basic gesture happened so slowly, most people didn't even notice they were being trained" — 03:09–03:47

**Primary source:** Timeline: the iPhone (2007) had a physical home button; the home indicator line and swipe-to-go-home gesture arrived with the iPhone X (2017), which removed the home button — a single hardware generation, not a 10-year gradual training. Apple's HIG `home-indicator`-related guidance is convention. Research on gesture discoverability: users learn gestures from cues and animated hints, but there is no study showing "billions trained over 10 years" by the home indicator. **Grade D/X.**

**Analysis:** The real lesson — visual cues teach behaviour without tutorials, and major changes should be staged — is reasonable, but the timeline is wrong (the indicator is ~2017 onward), and "gradual training" is a narrative imposed on a product transition. **Aswattha takes:** teach through use (HIG onboarding: "teach through interactivity"; context-specific tips), cues near the thing they explain, and no tutorial wall. **Rejects:** "we'll train them over years" as an excuse not to explain; hidden gestures with no visible cue.

**Counter-example:** NOT: a gesture-only feature with no affordance. → INSTEAD: a visible hint the first time, a tooltip, and a keyboard/click path.

### 8.5 "Apple doesn't just use rounded corners. They use something called squircles… mathematical curves that create a smoother, more continuous transition than standard rounded rectangles… the difference is really subtle, but your brain notices… their corners feel soft, while others feel cheap" — 05:37–06:08

**Primary source:** The **squircle** is a superellipse (Lamé curve: |x/a|^n + |y/b|^n = 1, n≈5 for Apple's icon shape); "continuous curvature" (G2 continuity) is a real geometric property; Figma's "corner smoothing" implements it. **Empirical:** Bar & Neta, *"Humans prefer curved visual objects"*, Psychological Science 17(8): 645–648 (2006): participants preferred curved over angular objects (replicated in humans and great apes: Munar et al. 2015, PLoS ONE; individual differences: Cotter et al. 2017, i-Perception). No study found comparing squircles to rounded rectangles on perceived quality/trust. **Grade C/D** for the squircle claim; **B−** for a general modest curvature preference.

**Analysis:** Holds: curvature continuity is real craft, and Aswattha uses a squircle scale (the coherence pass: `corner-shape: squircle`, 8/12/18/26). **What's overstated:** "your brain notices… feels soft vs cheap" is plausible but untested; the specific squircle-vs-rounded-rect advantage is not established. **Aswattha takes:** squircle radius scale as brand craft (Rishi explicitly asked for it), verified with zoomed crops (Design Law 4). **Rejects:** citing squircles as "science"; inconsistent corner radii.

**Counter-example:** NOT: arbitrary 6/10/14/22 px radii per component. → INSTEAD: one squircle scale (8/12/18/26 + pill) and a zoomed crop proof.

### 8.6 "Use mathematical relationships like the golden ratio, consistent spacing, and perfect roundings to make interfaces feel harmonious. Because when proportions look and feel right, users trust the product more" — 07:23–07:37

**Primary source:** **Golden ratio myth:** Markowsky, *"Misconceptions about the golden ratio"*, College Mathematics Journal 23(1): 2–19 (1992): much of what is claimed about the golden ratio in art, architecture and design is false or unsupported; empirical studies of preference for golden rectangles are mixed and often fail to find a special preference (Fechner's 1876 results were contested; later studies find preference depends on familiarity/simplicity, not φ). **Gestalt principles:** proximity, similarity, continuity, closure, common fate (Wertheimer 1923; Koffka; Köhler) — robust perceptual grouping; **processing fluency** (Reber et al. 2004) — consistent spacing eases processing. **"Users trust the product more":** an extrapolation (fluency → liking → trust), not a measured effect of golden-ratio spacing. **Grade X** for golden ratio; **B** for Gestalt/fluency.

**Analysis:** Holds: consistent spacing, alignment and grouping make interfaces feel calm and easy to parse (Gestalt + fluency + the polish research pass's optical alignment). **What's overstated:** the golden ratio as a law of beauty/trust; "perfect roundings" — what matters is a consistent scale and optical alignment, not φ. **Aswattha takes:** one spacing scale (4–48), optical alignment measured to the pixel (Design Law 4; the coherence pass's lockup measurements), Gestalt grouping. **Rejects:** golden-ratio numerology; magic numbers presented as science.

**Counter-example:** NOT: "Set all padding to 1.618 × font size because golden ratio." → INSTEAD: a 4/8-based spacing scale and optical alignment checked with crops.

### 8.7 "iOS 17 adoption reached 77% within 6 months versus Android 14 at 13% after 1 year… when your design is consistent and learnable, users actually stick around. When it's fragmented and confusing, they don't" — 09:07–09:27

**Primary source:** The numbers are real: Apple's developer statistics (June 2024) showed iOS 17 on ~77% of all iPhones (86% of iPhones from the last four years); 9to5Google (July 2024) reported Android 14 on at least **13%** of active devices. **The causal claim is not supported:** iOS update adoption is driven by Apple's control of hardware + software, update policy and long device support; Android's fragmentation is driven by OEM/carrier update cycles. Design consistency has nothing to do with the gap. **Grade B** for numbers; **D/X** for the causal story.

**Analysis:** This is a classic *correlation-as-design-proof* fallacy. **Aswattha takes:** nothing from the comparison; the useful principle (consistency reduces learning cost) stands on its own evidence (6.4). **Rejects:** citing platform adoption as proof of design quality.

**Counter-example:** NOT: "iOS is consistent, so users stick; Android is fragmented." → INSTEAD: "Our own consistency is testable: new users find the primary action in one look, and the same state looks the same everywhere."

### 8.8 "Apple's use of the three tap rule… key actions within a three-tap range… it's not a must obey kind of rule… the number of steps you have to take to get to the most important thing is usually in the realm of three" — 09:27–10:07

**Primary source:** The "three-click rule" (and three-tap rule) is **not in Apple's HIG**; NN/g, *"The 3-Click Rule for Navigation Is False"*: "an arbitrary rule of thumb that is not backed by data." What is backed: each extra step has a cost (Fitts's law; interaction cost; Hick's law for choices); "minimal friction" is a good heuristic. **Grade X** as a rule; **B−** for "reduce steps to the core action".

**Analysis:** Holds: the primary action should be reachable in as few steps as possible — ideally one (Design Law 1). **What's overstated:** three is arbitrary; for a thinking tool, a searchable command palette makes any action reachable in two keystrokes, which is better than counting taps. **Aswattha takes:** one-step capture, command palette, keyboard-first; measure steps to the core actions. **Rejects:** "three taps" as a law.

**Counter-example:** NOT: "We hid the feature to keep everything within three taps." → INSTEAD: "Capture is one keystroke from anywhere; everything else is in the command palette."

### 8.9 "Remove everything, then add back strategically… reveal complexity only when users need it. Actively reduce visible options. Every extra choice risks creating decision paralysis" — 10:16–10:51

**Primary source:** **Choice overload:** Iyengar & Lepper, *"When choice is demotivating: Can one desire too much of a good thing?"*, JPSP 79(6): 995–1006 (2000): the jam field study — 24 vs 6 flavours; 3% of 24-jam shoppers purchased vs 30% of 6-jam shoppers (and the lab studies). **Meta-analysis:** Scheibehenne, Greifeneder & Todd, *"Can there ever be too many options? A meta-analytic review of choice overload"*, Journal of Consumer Research 37(3): 409–425 (2010): 63 conditions, 50 experiments, N = 5,036; **mean effect size virtually zero, considerable variance between studies**. **Reconciliation:** Chernev, Böckenholt & Goodman, *"Choice overload: A conceptual review and meta-analysis"*, Journal of Consumer Psychology 25(2): 333–358 (2015): choice overload exists under specific conditions (complexity, preference uncertainty, decision task difficulty). **Progressive disclosure:** Nielsen, *"Progressive Disclosure"* (NN/g, 2006); Springer & Whittaker (2019, IUI): in their transparency studies, users benefited from initially simplified feedback that hid system errors while they built heuristics. **Grade B−** (choice overload is conditional; progressive disclosure is convention + some evidence).

**Analysis:** Holds: reveal complexity when needed; reduce *decisions* by inferring and defaulting (not by hiding features); choice overload is real in the right conditions (high complexity, unclear preferences) but not a universal "fewer options always better". **Aswattha takes:** natural use, zero logistics: infer type/state/relations/tags; progressive disclosure for advanced options; command palette for power; one primary action per screen. **Rejects:** "reduce visible options" by hiding things the person needs; decision paralysis as an excuse for a bare UI.

**Counter-example:** NOT: hide "link", "split", "cite" in a submenu to keep the toolbar minimal. → INSTEAD: show the two most likely actions inline; the rest one tap away via the block menu and the command palette.

### 8.10 "Every one of these devices feel and function like they're part of a bigger ecosystem… consistency reduces cognitive load. When users learn something once in Apple's ecosystem, it works everywhere… transitions… spatial continuity reduces confusion… your brain builds a mental map" — 11:15–12:50

**Primary source:** **Cognitive load theory:** Sweller, *"Cognitive load during problem solving: Effects on learning"*, Cognitive Science 12(2): 257–285 (1988). **Transfer of learning:** Thorndike & Woodworth (1901): transfer via identical elements. **Mental models:** Johnson-Laird (1983); Norman (1988). **Transitions and spatial memory:** Heer & Robertson (2007); Bach et al. (2013, GraphDiaries); Apple's WWDC 2018 fluid interfaces (practitioner). **Grade B−** for consistency/transfer/mental models; **C** for the specific transition-spatial-memory claim in UI.

**Analysis:** Holds: learning once and having it work everywhere lowers load; consistent placement builds a mental map; transitions can carry spatial continuity (when brief and causal). **What's overstated:** "reduces cognitive load" is used loosely (cognitive load theory is about working-memory load in learning, not a blanket UX metric); transitions can also distract (7.6). **Aswattha takes:** one interaction grammar across notes/blocks/graph; the Canopy as the spatial anchor (every screen routes back to it — Design Law 3); state preserved on return; transitions only where they explain movement. **Rejects:** five different ways to do the same thing; animation as a substitute for spatial clarity.

**Counter-example:** NOT: a different "open note" gesture on each screen. → INSTEAD: click/Enter opens the note the same way everywhere; the note's local graph sits at its side.

### 8.11 "Design for muscle memory. Consistent placement of key actions reduces cognitive effort. Users should be able to navigate your product without thinking about where things are" — 13:09–13:30

**Primary source:** **Motor learning / automaticity:** Fitts & Posner (1967) three stages of motor learning (cognitive, associative, autonomous); Newell & Rosenbloom (1981) power law of practice (T = a + b·N^−c); Palmeri (1999, JEP:LMC) on automaticity; **procedural memory** (Squire 1992: "muscle memory" is a misnomer — it is procedural memory, not muscle). **Grade B** for the learning curve; **B−** for "consistent placement" (a design consequence, not a direct study).

**Analysis:** Holds: repeated actions in a stable location become automatic; keyboard shortcuts and consistent placement reduce effort for daily users. **What's overstated:** "without thinking" is aspirational; novices need visible cues (zero-documentation comprehension), experts need shortcuts — support both. **Aswattha takes:** stable placement of key actions (Home thinkbar, note actions, graph toggle), keyboard shortcuts for everything frequent, visible hints for first-time use. **Rejects:** moving primary actions between versions; shortcut-only features.

**Counter-example:** NOT: the primary capture button moves to a new corner each release. → INSTEAD: capture stays in the same place and on the same shortcut; the command palette covers the rest.

---

## Part 9 — V9: Tim Gabe, *How Addictive Apps Are Made* (`AnL49w4yIOw`)

The video's "three layers": **experience foundation** (help people get their jobs done smoothly — the double-diamond process), **interface boosting** (the 50 ms trust test; contrast, hierarchy, CTA), **emotional design integration** (Duolingo's celebration/guilt; Freecash's tiered diamonds and loss-framed progress; a note-taking app's daily branded moment; onboarding emotional connection for a web3 app). It ends with the three layers as the formula. It is the most explicitly manipulation-oriented of the Tim Gabe videos (Freecash: "if they're not careful, their whole progress can go lost in a very visually demoralizing way, which makes them not want to do that"), and the evidence it cites is thinner than it sounds: the 50 ms claim is about visual appeal, the double diamond is a heuristic, and the loss-framing is a dark pattern.

### 9.1 "Many founders… follow the classic double diamond design approach… explore horizontally before going deep vertically. And that's the most proven way to reach startup success" — 00:38–01:02

**Primary source:** The **Double Diamond** was published by the UK Design Council (2004/2005) as a design-process model (Discover → Define → Develop → Deliver; diverge → converge twice). It is a *heuristic/process map*, not an empirically validated method; critiques note it is linear and iterative reality is messier (design thinking evidence is contested; "the double diamond" has little controlled evaluation). **Grade D.**

**Analysis:** Useful as a workshop map (understand the problem before designing; explore before converging). It is not evidence that following it causes startup success. **Aswattha takes:** the underlying discipline — understand the person's real moment before designing; explore multiple directions (Dow et al. 2010) before choosing; then converge and verify. **Rejects:** "the double diamond is the most proven way" as a citation.

**Counter-example:** NOT: "We ran the double diamond, so the design is validated." → INSTEAD: "We watched 5 people, generated 5 directions, tested 3, and verified the states."

### 9.2 "People make trust decisions about your app within 50 milliseconds of seeing it… having a clean, professional interface will signal reliability and competence… it will trick your user's subconscious into feeling like this is a safe place to invest time, effort, and money" — 05:20–05:54

**Primary source:** Lindgaard, Fernandes, Dudek & Brown, *"Attention web designers: You have 50 milliseconds to make a good first impression!"*, Behaviour & Information Technology 25(2): 115–126 (2006): participants exposed to web pages for **50 ms** gave visual-appeal ratings that correlated highly with ratings at longer exposures (and with a subsequent "stable" judgement). **What it measured:** *visual appeal* (aesthetic first impression), not trust, competence or willingness to invest. Related: Willis & Todorov, *"First impressions: Making up your mind after a 100-ms exposure to a face"*, Psychological Science 17(7): 592–598 (2006): 100 ms exposure to faces produced trait judgements (trustworthiness, competence) that correlated with longer exposures; the "trustworthiness" judgement from faces is fast and robust (Todorov, Said, Engell & Oosterhof 2008). **Grade B−** for 50 ms visual appeal; **X** for "trust decisions within 50 ms".

**Analysis:** Holds: first impressions are fast, largely aesthetic, and sticky (halo effect — Thorndike 1920; "what is beautiful is good" — Dion, Berscheid & Walster 1972); so the first screen matters. **What's overstated:** "trick your subconscious into feeling safe" is manipulation language; visual polish buys a *first look*, not trust — trust is built by the first error recovered, the first save that held. **Aswattha takes:** a first screen that is calm, legible, and immediately usable (the first-run win; zero-documentation comprehension); real reliability (local-first saves, honest states) as the trust builder. **Rejects:** "trick the subconscious"; polish as a substitute for reliability.

**Counter-example:** NOT: a slick splash screen over a fragile save. → INSTEAD: the first screen is the working app; the first capture is saved before anything else.

### 9.3 "Use strong, high contrast colors strategically on elements that directly or indirectly drive revenue… your primary call to actions should almost pop off the screen while secondary actions can safely fade away… reduce contrast on less important content" — 07:03–07:28

**Primary source:** **Visual salience / pre-attentive processing:** Treisman & Gelade (1980): colour, contrast and size pop out pre-attentively; **contrast for legibility:** WCAG 2.x contrast thresholds (4.5:1 normal text; 3:1 large/bold) and Apple HIG (`accessibility.md`); **visual hierarchy** (convention + perception). **"Drives revenue" / "conversion":** marketing claims, not evidence. **Grade B** for salience/contrast; **C** for conversion framing.

**Analysis:** Holds: contrast and size direct attention; a primary CTA should be the most salient thing and secondary actions quieter; text must meet contrast floors. **What's overstated:** "high contrast on revenue elements" is persuasion; in a thinking tool there is no "revenue element" — the primary action is the person's next thinking act. **Aswattha takes:** one high-emphasis action per screen, quiet secondary/tertiary emphasis, contrast floors (the polish research pass: 4.5:1 minimum, 7:1 for small text), colour never the only state cue. **Rejects:** loud CTAs for monetisation; low-contrast grey text ("reduce contrast") below the floor.

**Counter-example:** NOT: three filled buttons and a red "Upgrade" pill on Home. → INSTEAD: one filled primary ("Keep it"), quiet secondary actions, contrast checked.

### 9.4 "Emotional design integration… Duolingo celebrates your progress, makes you feel guilty for missing days and creates emotional investment… we introduced a tiered diamond system… if they're not careful, their whole progress can go lost in a very visually demoralizing way, which makes them not want to do that" — 08:30–12:00

**Primary source:** **Emotional design:** Norman (2004); positive affect and creative problem solving (Isen et al. 1987). **Guilt / loss-framed progress:** **loss aversion** (Kahneman & Tversky 1979 prospect theory; Tversky & Kahneman 1992: λ = 2.25) — but **Walasek, Mullett & Stewart (2024) meta-analysis: λ = 1.31 [1.10, 1.53]**, much smaller, with poor-quality data; **sunk cost** (Arkes & Blumer 1985, *"The psychology of sunk cost"*, OBHDP 35(1): 124–140); **endowment effect** (Thaler 1980; Kahneman, Knetsch & Thaler 1990). **Duolingo guilt:** Duolingo's own notifications and public backlash (Yahoo/tech, *"How Duolingo manipulates its 31 million users"*; Mashable on the "threatening owl"; Reddit threads; Van Essen & Van Ouytsel 2023 on streaks/FOMO). **Grade B** for loss aversion (smaller than claimed); **X** for using manufactured loss as a design principle; **C** for emotional design.

**Analysis:** This is the clearest statement of the manipulation playbook in the corpus: make progress visible, then make the person fear losing it ("visually demoralizing"), and use guilt to bring them back. The honest version: make progress visible, make it *theirs* (exportable, local-first), never manufacture loss, never guilt. **Aswattha takes:** emotional design in service of the work — the quiet satisfaction of a thought captured, a link made, a word owned, the Canopy growing; no guilt copy, no loss-framed progress, no demoralising reset. **Rejects:** the Freecash diamond-loss pattern, Duolingo-style guilt, "progress can be lost" framing.

**Counter-example:** NOT: "Don't lose your 3-day streak — your progress will reset!" → INSTEAD: "Your vault is yours; it grows as you think. Nothing resets."

### 9.5 "For a recent iOS app… we frontloaded emotional connection during the onboarding to gain that extra bit of trust with a very trust sensitive web 3 audience" — 12:20–12:45

**Primary source:** Practitioner case; trust research: **trust in automation** (Lee & See 2004: trust is calibrated by performance, process and purpose); **algorithm aversion** (Dietvorst et al. 2015: one visible error destroys trust); **onboarding research** (Fröhlich et al. 2021: onboarding improved perceived usability). **Grade D** for the case; **B−** for the principle.

**Analysis:** Holds: trust is built early and lost fast; onboarding can establish competence and calm. **What's overstated:** "frontload emotional connection" can become manipulation if it is charm without substance. **Aswattha takes:** first run = a real win (first captured thought, vault visible), plain language, no tour; trust through reliability (saves hold, errors recover). **Rejects:** emotional priming as a substitute for a working product.

**Counter-example:** NOT: a five-screen "welcome to your calm mind" tour. → INSTEAD: the person writes one thought in the first 10 seconds and sees it saved in their vault.

---

## Part 10 — The Apple HIG skills: which principles are evidence-backed and which are convention

Two skills are cloned on the build machine and are the crew's "craft floor" sources (the habit research pass, the polish research pass):

- **`the apple-design-skill clone`** — 464-line `SKILL.md`; `references/hig/` holds **124 Apple HIG pages in Apple's own wording**; plus `references/tokens.md` (every value with a *source class*: **Apple text**, **Computed**, **Skill suggestion**, **Not verifiable here** — checked 2026-12-22), `references/liquid-glass.md`, `cross-platform.md`, `code-audit.md`, `heritage.md`, `web-build.md`, and a WCAG contrast script (`scripts/contrast.mjs`).
- **`the HIGAgentSkills clone`** — a distilled HIG reference: 156 files under `distilled/` + `routing-index.md`; a routing protocol (tier 1 foundations: accessibility, branding, color, dark-mode, design-principles, icons, images, inclusion, layout, materials, motion, privacy, right-to-left, sf-symbols, typography, writing; then platform, keyword, related, on-demand tiers).

**What the skills are:** they are *Apple's conventions* (the platform's house style and its accessibility floors), curated well. The `tokens.md` source-class system is genuinely good evidence hygiene — it separates what Apple actually states from what the skill computed or suggested. But Apple's HIG is not a research review: it is a platform vendor's design guidance, informed by Apple's testing and by accessibility standards, with a strong aesthetic/strategic point of view (e.g., Liquid Glass). For Aswattha (a Tauri desktop app, not an Apple app) the job is to separate the **evidence-backed floor** from the **platform convention** and from the **Apple-specific aesthetic**, and translate the first, take or leave the second, and drop the third.

### 10.1 The audit table

| # | Principle as the skills carry it | Source in the skills | Evidence status | Grade | Aswattha translation |
|---|---|---|---|---|---|
| 1 | **Contrast floors**: text ≤17 pt 4.5:1; ≥18 pt or bold 3:1; small custom text aim 7:1 | `accessibility.md › Vision`; `dark-mode.md`; `tokens.md`; `scripts/contrast.mjs` | Derived from WCAG 2.x / contrast-sensitivity and legibility research; the WCAG 2 formula has known flaws (APCA is the proposed successor) but it is the best widely available standard; Apple's 7:1 for small text is a stricter, sensible target | **B** | Hard floor 4.5:1 for all text (the polish research pass/the coherence pass), 7:1 for small text; compute contrast in the token audit; never use colour alone for state |
| 2 | **Hit regions**: iOS 44×44 pt default, 28×28 pt minimum; macOS 28×28 pt default, 20×20 pt minimum | `accessibility.md › Mobility`; `buttons.md`; `tokens.md` | Touch-target research: finger pad size and error rates (e.g., Parhi, Karlson & Bederson 2006, *"Target size study for one-handed thumb use on small touchscreen devices"*, CHI 2006: ~9.2 mm targets for thumb use; MIT Touch Lab fingertip data); 44 pt ≈ 7 mm at 1× — Apple's floor is below the thumb-study optimum but above the minimum. Evidence-informed convention | **B−** | Desktop: ≥24×24 px hit areas (the coherence pass), 44 px for primary/touch-like targets; never icon-only without a label/tooltip |
| 3 | **Dynamic Type / minimum sizes**: 17 pt body default, 11 pt minimum on iOS; 13 pt default, 10 pt minimum on macOS; avoid Ultralight/Thin/Light for small text | `typography.md › Specifications`, `› Ensuring legibility` | Legibility research (size, weight, contrast, line length); Apple's scale is a convention tuned by Apple's testing; the "avoid light weights at small sizes" rule follows from stroke-width/legibility research | **B−** | One type scale (the coherence pass: 11.5/13/15/17/19/24/34/42/46); min 11.5 px; no thin weights at small sizes; Basteleur + Figtree + Source Serif 4 + JetBrains Mono (not SF) |
| 4 | **Motion**: brief, precise, causal; reduced-motion alternatives; avoid gratuitous animation | `motion.md`; `feedback.md`; `accessibility` (Reduce Motion); `liquid-glass` | Animation duration/perceived wait (JCR 2026: moderate-speed animations minimise perceived wait — convex); feedback intervention (Kluger & DeNisi 1996: 38% negative effects); WCAG 2.3.3; vestibular-disorder accessibility | **B−** | 150–300 ms, one easing, origin from trigger, interruptible, reduced-motion-safe; animate cause and effect only; no loops (the habit research pass/the coherence pass) |
| 5 | **Feedback matched to significance**: confirm significant actions; don't celebrate routine ones; status near the item | `feedback.md`; `progress-indicators.md`; `loading.md` | Visibility of system status (Nielsen #1); feedback intervention meta-analysis (feedback can hurt); Myers (1985) progress indicators; service recovery (de Matos 2007) | **B−** | Quiet baseline; celebration only for real milestones; errors always specific; undo for destructive actions |
| 6 | **Loading**: show something as soon as possible; placeholder/skeleton; determinate progress when known; let people do other things while waiting | `loading.md`; `progress-indicators.md` | Nielsen 0.1/1/10 s; Myers 1985 (percent-done indicators improve satisfaction/reduce abandonment); Card et al. 1991; Doherty 1982 | **B** | Skeleton in final layout; determinate progress ("Reading your vault · 2,140 notes"); keep the app usable; no dead spinner |
| 7 | **Onboarding**: fast, fun, optional; teach through interactivity; context-specific tips over a single flow; skip-able | `onboarding.md` | Fröhlich et al. 2021 (onboarding improved perceived usability, small); "teach through use" consistent with learning-by-doing; no strong retention evidence; Apple convention | **C** | No tour; first-run win in 10 s (write → saved in vault); contextual tips near the feature; optional help in Settings |
| 8 | **Consistency & standards**: use familiar patterns; same thing looks/works the same everywhere; don't reinvent system controls | `design-principles.md`; `buttons.md`, `tab-bars.md` etc.; Nielsen heuristic #4 | Transfer of learning (Thorndike & Woodworth 1901); mental models (Norman 1988); processing fluency (Reber et al. 2004); heuristic, not a single experiment | **B−** | One interaction grammar across notes/blocks/graph; keep OS-level conventions (window controls, menus); one distinctive thing per screen |
| 9 | **Undo / forgiveness / agency**: always provide undo; make destructive actions reversible; confirm only significant ones | `feedback.md`; `alerts.md`; `action-sheets.md`; `design-principles` | Autonomy (SDT, Ryan & Deci 2000); error recovery (Nielsen #9); "reversible operations" (Shneiderman 1983); undo reduces error cost | **B−** | Undo on archive/delete/edit; text kept on failure; one-tap restore; no "are you sure?" for reversible things |
| 10 | **Privacy in context**: request permission when needed, explain why, don't ask at launch | `privacy.md`; `managing-accounts.md` | Privacy paradox research; permission-timing industry data; regulation (GDPR, EU DFA); Apple convention | **C** | Local-only by default; no telemetry; opt-in reminder; no account required |
| 11 | **Materials / Liquid Glass / translucency / vibrancy**: glass on the functional layer; thicker material for text contrast; avoid quaternary labels on thin materials | `liquid-glass.md`; `materials.md`; `tokens.md` | Aesthetic/strategic convention (Apple's 2025 design language); legibility concern is real (translucency lowers contrast); no evidence that glass improves usability; Apple's own guidance is to keep contrast | **D/C** | Use translucency only where it doesn't hurt legibility; solid/opaque surfaces for text; contrast checks on every material surface; treat glass as taste, not evidence |
| 12 | **Hierarchy / clarity / deference**: one primary action; let content lead; avoid competing chrome | `design-principles.md`; `layout.md`; `buttons.md` | Pre-attentive processing (Treisman & Gelade 1980); visual hierarchy (craft); Hick's law (RT, not menus); choice overload conditional (Chernev 2015) | **B−/C** | One filled primary per screen; quiet secondary/tertiary; content first; the Canopy/note is the hero, chrome recedes |
| 13 | **Typography**: system fonts on Apple platforms; don't embed system fonts; line length and leading rules | `typography.md` | Legibility research; Apple convention (SF); Aswattha deliberately uses its own type (Basteleur/Figtree/Source Serif 4/JetBrains Mono) per brand | **B− (legibility) / D (Apple-specific)** | Keep legibility rules (size, contrast, line length, leading); keep Aswattha's type system; don't copy SF |
| 14 | **Colour**: semantic colours; system colours; increased contrast variants; don't rely on colour alone | `color.md`; `dark-mode.md`; `accessibility.md` | Colour-vision deficiency prevalence (~8% of men); contrast; semantic naming is convention | **B** | Hue accents on true black / warm paper; state always has a non-colour cue; contrast computed per theme |
| 15 | **Icons / SF Symbols**: consistent size, weight, detail; system symbols for common actions | `icons.md`; `sf-symbols.md` | Recognition/legibility research (icon comprehension varies; labels improve recognition — "icon + label" studies, e.g., Wiedenbeck 1999); SF Symbols is Apple convention | **B−/D** | Consistent icon set + tooltips + labels where ambiguous; don't copy SF Symbols |
| 16 | **Accessibility**: VoiceOver labels, Dynamic Type, Reduce Motion, hit sizes, focus rings, captions, colour contrast | `accessibility.md`; `inclusion.md` | WCAG 2.2; motor/visual/hearing research; Apple's accessibility work is a strong convention with real user evidence | **A/B** | Keyboard reachable; focus rings (0/261 missing in the coherence pass); reduced motion; contrast; labelled controls; screen-reader labels |
| 17 | **Writing**: plain, verb-led, specific; sentence case; no jargon; error messages say what happened and what to do | `writing.md`; the coherence pass/the habit research pass copy rules | Plain-language research (comprehension); error-message research; Nielsen heuristic #2 (match between system and real world) and #9; convention | **B−** | Verb-led buttons ("Keep it", "Add a source"); specific errors; no hype/exclamation; zero-documentation labels |
| 18 | **"Golden ratio", "three-tap rule", "7±2", "5 users find 85%"** | **Not in the HIG skills** (they appear in the videos/design folklore) | Golden ratio myth (Markowsky 1992); 3-click rule false (NN/g); 7±2 misapplied (Cowan 2001: 4±1); 5 users is an average with high variance (Faulkner 2003; Hwang & Salvendy 2010) | **X/D** | Do not carry these into Aswattha's checklists; use the accurate versions (spacing scale; one-step capture; chunking; 5–10 users per round) |

### 10.2 What the skills get right (keep whole)

- **They separate source classes** (`tokens.md`: Apple text / Computed / Skill suggestion / Not verifiable here). That is the right pattern for Aswattha's own design docs: every number carries its source class and date.
- **They put accessibility floors first** (contrast, hit sizes, Dynamic Type, Reduce Motion, VoiceOver). This is the most evidence-backed part of the HIG and the right "craft floor".
- **They treat states and feedback as first-class** (`loading.md`, `feedback.md`, `progress-indicators.md`, `alerts.md`, `onboarding.md`): the neglected states, exactly where the Design Theater paper says AI tools fail.
- **They are honest about what is not verifiable** (e.g., visionOS/tvOS/watchOS sizes "not in this repository").

### 10.3 What the skills cannot give Aswattha (leave)

- **Apple-specific chrome**: SF Symbols, SF fonts, tab bars, sheets, grabbers, iOS navigation, Dynamic Island, rating prompts, Apple Pay buttons. Aswattha is a Tauri desktop app (Design Law 5: it's an app, not a web page; the habit research pass's Tauri vocabulary table).
- **Liquid Glass as an aesthetic**: it is Apple's 2025 brand direction, not evidence. Aswattha's material language is its own (true-black/paper, squircle, one easing, Basteleur/Figtree/Source Serif 4/JetBrains Mono).
- **Platform convention presented as universal law**: e.g., "44 pt" is an iOS floor (macOS is 28 pt); "use system fonts" is an Apple convention that conflicts with Aswattha's brand type; "three-tap rule" is not even in the HIG.
- **Evidence claims**: the HIG pages rarely cite studies; where the skills state a mechanism ("consistency reduces cognitive load"), treat it as convention until the underlying research (6.4, 8.10) is checked.

### 10.4 The one-line verdict on the HIG skills

**Evidence-backed floor:** contrast, hit sizes, legibility, motion brevity/reduced-motion, loading/feedback, accessibility, undo/error recovery, plain writing, consistency (with the caveats above). **Convention/taste:** typography scale values, system fonts/SF Symbols, Liquid Glass, specific control layouts, platform navigation idioms. **Folklore to drop:** golden ratio, three-tap rule, 7±2 as a menu limit, "5 users find 85%" as a law. For Aswattha: **take the floor, keep the craft, drop the chrome, never cite the folklore.**

---

## Part 11 — Our own analysis: manipulation vs pull, and the replication ledger

### 11.1 The line between pull and manipulation

Every technique in these videos sits somewhere on a line. The line is not "engagement vs no engagement" and it is not "persuasion is always wrong". It is drawn by **whose goal the technique serves, whether the person can see it, and whether they can leave**:

| Test | Pull | Grey | Manipulation |
|---|---|---|---|
| **Goal** | Serves a goal the person already has (remember this thought; find the note; finish the thread) | Serves the person's goal but uses a bias they didn't choose (endowed progress, defaults) | Serves the product's metric against the person's interest (streak fear, slot machine, infinite scroll) |
| **Transparency** | The mechanism is explainable ("why this?" is one tap away) | The mechanism is hidden but harmless if discovered | The mechanism relies on being hidden (confirmshaming, fake urgency, roach motel) |
| **Exit** | One tap to stop, pause, or export | Stop exists but is buried | Stopping is hard, punished, or loss-framed |
| **Counterfactual** | Would the person endorse this if it were explained? | Would they shrug? | Would they feel used? |
| **Regulatory** | — | EU DFA "addictive design" list is the floor: infinite scroll, autoplay, loot boxes, streaks, variable rewards, engagement-optimised recommender, re-engagement push | Named dark patterns (Gray 2018; Mathur 2019; Di Geronimo 2020; OECD 2022) |

**Applying it to the corpus:**

| Technique | Video(s) | Verdict | Why |
|---|---|---|---|
| Internal trigger / capture at the moment of need | V1 | **Pull** | Serves the person's own intention ("don't lose this thought") |
| One-tap core action, lowered bar for "done" | V1, V5 | **Pull** | Reduces effort toward the person's goal (Duolingo's +3.3% D14 is a version of this) |
| Defaults that serve the person (organ-donor logic) | V1, V7 | **Pull** if discoverable and overridable; **manipulation** if default-on against interest | The default is the design; the test is whether the person would endorse it |
| Opinionated software (hidden due date) | V7 | **Pull** | Deliberate friction that reduces noise; the field exists when needed |
| Endowed progress / goal-gradient | V1, V5 | **Grey → pull** | Fine when the progress is real and the goal is the person's; fake stamps are manipulation |
| Completion drive / "close the ring" | V5, V8 | **Grey** | A completion cue on a person-chosen goal is pull; a ring that guilts rest is manipulation |
| Streak (forgiving, optional) | V1, V5 | **Grey** | Allowed only if optional, pausable, forgiving, never loss-framed (EU DFA now names streaks) |
| Peak–end / good endings | V2, V3 | **Pull** if the peak is earned | Designing the end of a real experience is craft; faking a peak is manipulation |
| Service recovery | V2 | **Pull** | Restores the person's goal; the evidence is for satisfaction, not growth |
| IKEA effect / "make them do it themselves" | V1, V3 | **Pull** if the work is real and completable | Effort on one's own creation is meaningful; forced labour is not |
| Variable-ratio / slot machine / near-miss | V1, V5 | **Manipulation** | The paradigm case; gambling-adjacent; EU DFA names variable rewards |
| Bottomless pit / infinite scroll / autoplay / no stopping cues | V1 | **Manipulation** | Removes the person's ability to choose to stop; EU DFA names infinite scroll/autoplay |
| Loss-framed piggy bank ("very aware they can lose it") | V1, V9 | **Manipulation** | Manufactures loss; loss aversion is smaller than claimed (λ=1.31) and the framing is coercive |
| Guilt copy / passive-aggressive notifications | V9, Duolingo backlash | **Manipulation** | Uses social/emotional pressure; named in dark-pattern research |
| Confirmshaming, fake urgency, roach motel, hidden costs | V2/V9 (not advocated, but common) | **Manipulation** | Named dark patterns (Mathur 2019; Di Geronimo 2020) |
| Personalisation from surveillance ("track every click") | V1 | **Manipulation** (in a local-first tool) | Aswattha can infer locally from the person's own vault without telemetry |
| Notification when a real thing is ready (opt-in) | V3 | **Pull** | Serves the person's own request; one-shot, user-timed |

**The Aswattha rule (one sentence):** *If a technique would make the person feel used if it were explained to them, it does not ship — no matter how well it converts.* This is the same as the habit research pass's seven-question ethics test and the "dark patterns we will not use" list; the evidence above supports keeping it as a ship-blocker.

### 11.2 The replication ledger — what failed, what is weaker than the videos say, what is folklore

**Failed to replicate / contradicted:**

| Claim | What the better evidence says | Grade |
|---|---|---|
| **Zeigarnik memory advantage** (unfinished tasks remembered better) | Ghibellini & Meier 2025 meta-analysis: **no memory advantage**; a general tendency to resume tasks (Ovsiankina) remains; depends on situational factors | **X** |
| **"Apple Watch 49.5% behaviour change purely through completion drive"** | Nazaret & Sapiro 2022: 49.5% is the effect of a **standing reminder nudge**; ring-closing is a correlate of responsiveness; the 48% sleep figure is a separate observational association | **X** (as told) |
| **"Habitica study: 100% of participants experienced counterproductive effects"** | Diefenbach & Müssig 2019: IPA of **one** user (7 themes) + field study of **45** users over two weeks; no "100%" statistic | **X** (as told) |
| **"Three-tap rule"** | Not in Apple HIG; NN/g: the 3-click rule is not backed by data | **X** |
| **"Golden ratio → harmony → trust"** | Markowsky 1992: golden-ratio claims in art/design are largely unsupported; preference studies mixed | **X** |
| **"Miller's 7±2 = max 7 menu items"** | Miller 1956 was immediate memory span; Cowan 2001: ~4±1 chunks; not a UI limit | **X** (as used) |
| **"50 ms trust decision"** | Lindgaard et al. 2006 measured **visual appeal** at 50 ms, not trust; Willis & Todorov 2006: 100 ms face trait judgements | **X** (as stated) |
| **"iOS 17 77% vs Android 14 13% because design is consistent and learnable"** | Numbers are real; the cause is Apple's hardware/software/update control vs Android OEM fragmentation | **X** (causal story) |
| **"Google News killed badges for the same reason as Foursquare"** | Google's 2012 announcement: low use ("spring cleaning"), not a quality/discovery finding | **X** (motive) |
| **"Facebook 7 friends in 10 days"** | Founder anecdote; no paper or public dataset; correlation not causation | **D** |
| **"York 2009 navigation-bar study"** | Not located; specific numbers unverified | **D** |
| **"Winnability 2022 ScienceDirect study"** | Not located | **D** |
| **"Peloton 15% more frequent"** | Not located | **D** |
| **"23% vs 86% organ donation"** | Johnson & Goldstein 2003 online experiment: 42% opt-in vs 82% opt-out vs 79% neutral; cross-country rates differ hugely but are confounded (Rithalia 2009) | **D** (numbers) / **B** (effect) |
| **"$60M Obama"** | Real A/B test: photo 11.6% vs 8.26% sign-up (≈+40%); $60M is a campaign estimate | **C** |
| **"Apple 10-3-1"** | Insider anecdote (Kocienda 2018); consistent with parallel-prototyping research, not a study | **D** |
| **"Art & Fear photography class"** | A parable from a book (the video admits it); no study | **D** |
| **"Porto Rocha / Nano Banana"** | Anecdote | **D** |

**Weaker than the videos say (still real, with boundary conditions):**

| Claim | What the source actually shows | Grade |
|---|---|---|
| **Service recovery paradox** | Meta-analysis (de Matos et al. 2007): positive on **satisfaction**, **not** on repurchase/WOM/image; holds only under specific conditions (McCollough et al. 2000) | **B−** |
| **Loss aversion** | Tversky & Kahneman 1992 λ=2.25; **Walasek et al. 2024 meta-analysis λ=1.31 [1.10, 1.53]**, much data poor quality | **B** (smaller) |
| **Aesthetic–usability effect** | r=0.589 in Kurosu & Kashimura 1995; later studies mixed and bidirectional (Hamborg 2014; De Angeli 2006; Perrig 2023) | **B−** |
| **Overjustification / PBL** | Deci et al. 1999 (128 experiments) vs Cameron & Pierce 1994; depends on reward type/contingency; Li et al. 2024: overall g=0.257, competence g=0.277 | **B** (debated) |
| **Habit formation 66 days** | Median 66, range 18–254; self-report, 96 volunteers, 39 good fits; missing a day didn't hurt | **B−** |
| **Endowed progress** | 34% vs 19% in one car-wash field experiment + lab studies | **B** |
| **Goal-gradient** | Café card data + badge field study; moderate | **B** |
| **IKEA effect** | Lab effect; requires successful completion; children show it; not effort-amount-driven | **B−** |
| **Attention 47 s / 23 min** | Logging studies of knowledge workers; averages, not universal; "8-second attention span" is a separate myth | **B−** |
| **Five users find 85%** | Average; huge variance (Faulkner 2003: some 5-user groups ~55%); 10±2 for 80% (Hwang & Salvendy 2010) | **B−** |
| **Streaks → FOMO / problematic use** | Cross-sectional Belgian adolescent study (2019 data, ~2,500); correlational | **B−** |
| **S-curve gamification** | Cross-sectional survey, N=632 students, self-reported intention | **C** |
| **Tapper / curse of knowledge** | Unpublished 1990 dissertation (120 songs, 3 guessed); broader egocentric-bias research supports the phenomenon | **C** |
| **Choice overload** | Iyengar & Lepper 2000 (3% vs 30% jam purchase) but meta-analysis mean effect ≈ 0 (Scheibehenne 2010); exists under specific conditions (Chernev 2015) | **B−** |
| **Peak–end** | Large, robust for remembered affective episodes (Alaybek 2022, 174 effect sizes); not a licence for fake peaks | **B** |
| **Design theater** | 5 tools, 120 interfaces, >25% rationales unimplemented; single 2026 benchmark | **B−** |
| **Contra HCB** | Industry benchmark/preprint; convergence vs divergence; no model reliably both correct and steerable | **C** |

**Solid (keep as rules):** variable-ratio schedules (as a mechanism — and refuse it); Fitts's law (motor); steering law; contrast/WCAG; touch-target research; spacing effect (Cepeda 2006: 254 studies); testing effect (Roediger & Karpicke 2006); defaults (Johnson & Goldstein 2003; Madrian & Shea 2001); processing fluency (Reber 2004); transfer of learning (Thorndike 1901); Gestalt grouping; cognitive load theory (Sweller 1988); progress principle (Amabile & Kramer 2011); parallel prototyping (Dow et al. 2010); deliberate practice (Ericsson 1993; Macnamara 2014 for the limits); dark-pattern prevalence (Mathur 2019; Di Geronimo 2020); regulatory direction (EU DFA 2026); local-first (Kleppmann 2019 as a position); response-time limits (Nielsen 1993; Doherty 1982).

### 11.3 What the evidence says about "addictive" in one paragraph

The strongest causal evidence in the corpus is about **cue → action → immediate reward → repetition in context** (operant schedules, habit research, defaults, direct manipulation). That machinery is real and it works on humans. Whether it is *addiction* in a clinical sense is a separate question: "problematic smartphone use" and behavioural addictions are contested constructs (the Belgian streak study is cross-sectional; "internet addiction" criteria are debated). What is not contested: the design patterns the videos teach (variable rewards, infinite scroll, no stopping cues, loss-framed streaks) are now named as "addictive design" in the EU's Digital Fairness Act proposal and in dark-pattern research. For Aswattha — a thinking tool — the same machinery can be pointed at the person's own goals: **cue (the thought arrives) → action (one keystroke) → reward (it is kept, it connects, it returns) → repetition (the vault compounds)**. That is a habit loop in the service of thinking, and it needs no slot machine.

---

## Part 12 — Synthesis: the 10 findings that should shape Aswattha's design

These are the findings that survive the tracing: each is supported by the best available evidence, each is translated into a concrete rule or feature for Aswattha, and each names what it replaces. They are ordered by how much they should change what we build.

### Finding 1 — The habit loop is context + repetition + a smallest act that counts; the streak cliff is the wrong shape

**Evidence:** Lally et al. 2010 (96 volunteers; median 66 days to 95% automaticity, range 18–254; missing one day did not materially hurt); Gardner, Rebar & Lally 2022 (methodological criteria for real-world habit formation); Duolingo's own A/B test (separating the streak from the daily goal: +3.3% relative Day-14 retention, +1% DAU, +10.5% on-streak learners in 20 days); Deci et al. 1999 and the streak-trap evidence (Van Essen & Van Ouytsel 2023; JCR 2023 broken-streak studies; EU DFA 2026 naming streaks as addictive design).

**Aswattha rule:** a **forgiving rhythm** ("Written 5 of the last 7 days"), never a binary streak; the smallest act counts (one captured thought, one link, one word reviewed); no streak-loss copy, no "streak freeze" purchase, no "you'll lose it" framing. Make the cue contextual (global shortcut, tray, where the thought occurs) and make the act one keystroke.

**Replaces:** Home's binary "day writing streak" that resets after one missed day (the habit research pass P0). Optional, pausable, forgiving rhythm only.

**Test:** a person who misses 2 days sees no red, no reset, no guilt; they see what they did in the last 7 days and one way back in.

### Finding 2 — Variable rewards belong to gambling; a thinking tool's only legitimate surprise is discovery in the person's own material

**Evidence:** Ferster & Skinner 1957 (variable-ratio schedules: high, steady responding; greatest resistance to extinction); Clark et al. 2009 (near-misses increase desire to play); Dixon et al. 2010 (losses disguised as wins); Deci et al. 1999 (expected tangible rewards undermine intrinsic motivation); EU DFA 2026 (variable rewards, loot boxes named as addictive design); Gray 2018 / Mathur 2019 / Di Geronimo 2020 (dark-pattern prevalence).

**Aswattha rule:** **no randomized rewards, no mystery boxes, no loot-box reveals, no streak lotteries, no "surprise" points.** The only variability is genuine and explainable discovery in the person's own vault: a resurfaced note, a graph neighbour, a connection the Gardener noticed, a word resurfacing — each with a "why this" line. The reward is comprehension and visible growth, not a payout schedule.

**Replaces:** the Slot Machine (V1 step 4) and "variable reward magnitude" (V5 pattern 5).

**Test:** any "surprise" in the app can be explained in one sentence from the person's own data; nothing is withheld to create anticipation.

### Finding 3 — Completion drive is real but modest and must serve the person's chosen goal; never manufacture loss

**Evidence:** Ghibellini & Meier 2025 (Zeigarnik memory advantage **does not replicate**; resumption tendency remains — Ovsiankina); Wendsche et al. 2026 (unfinished tasks intrude on off-job thoughts; k=17, N=2,473 / k=14, N=12,129); Nunes & Drèze 2006 (endowed progress: 34% vs 19% completion); Kivetz, Urminsky & Zheng 2006 (goal-gradient: purchases accelerate near goal; 12-stamp-with-2-bonus beats 10-stamp); Nazaret & Sapiro 2022 (the Apple Watch 49.5% is a **standing nudge**, not completion drive; ring-closers respond more; sleep 48% is observational); Walasek et al. 2024 (loss aversion λ=1.31, smaller than 2.25); Arkes & Blumer 1985 (sunk cost).

**Aswattha rule:** show **real progress on the person's own chosen threads** — "2 of 3 threads connected", "this note is 1 link from the Canopy", "3 open threads — close one or park it" — and make it easy to close or park. Never create artificial incompleteness, never frame the vault as something that decays if they leave, never show a "you're losing it" state. Completion cues point at the person's goal (the thought kept, the thread finished), not at the app's metric.

**Replaces:** "the brain demands completion" (overstated) and "very aware they can lose it" (V1 14:49–14:54; V9 Freecash diamonds).

**Test:** every progress indicator maps to a real thing the person did or chose; closing/parking is one tap; nothing expires.

### Finding 4 — The default is the design; reduce the first decision to one

**Evidence:** Johnson & Goldstein 2003 (online experiment: 42% opt-in vs 82% opt-out vs 79% neutral; Rithalia et al. 2009 on the confounds in country data); Madrian & Shea 2001 (401(k) auto-enrolment); Khalid et al. 2015 (functional errors/feature gaps dominate low-star complaints; interface design 3.4%); the TikTok "habit moment" (260 videos in week one; Kentucky complaint, 2024 — repetition through defaults/autoplay); Duolingo's +3.3% D14 (lowering the bar for what counts); progressive disclosure (Nielsen 2006; Springer & Whittaker 2019).

**Aswattha rule:** Home opens on the **focused thinkbar**; "Keep it" is the default primary action; types, states, relations and tags are inferred with a one-tap override (Design Law 1); every choice has a sensible default; advanced options are progressive disclosure, not a form. The first run must produce a real captured thought in the first ten seconds.

**Replaces:** empty Home with a menu of options and classification forms; the "complete your profile" onboarding.

**Test:** a new person captures a thought without being taught; a returning person's first action is one tap/keystroke away.

### Finding 5 — Attention is the scarce resource: one thing at a time, quiet baseline, protect the thought

**Evidence:** Mark (47 s average screen attention; 23 min 15 s to resume after interruption, CHI 2005; interrupted work = more speed and stress, CHI 2008); Treisman & Gelade 1980 (pre-attentive processing); von Restorff 1933 / Hunt 1995 (isolation effect); banner blindness (Benway 1998; Burke et al. 2005); Hick 1952 / Proctor & Schneider 2018 (choice RT, not a menu law); Cowan 2001 (4±1 chunks); Miller 1956 misapplied; Kluger & DeNisi 1996 (feedback can backfire, 38% negative).

**Aswattha rule:** **one primary action per screen/state, one loud thing, quiet baseline**; no competing filled buttons; no dashboards of equal cards; no notifications during writing; no re-render storms or hidden animation loops (Design Law 6); state preserved on return with one quiet "where you left off". Chunk information by meaning; never cap by a magic number.

**Replaces:** "more than two things = you don't know what you're highlighting" as a *law* (keep it as a rule of thumb), and "7±2" as a menu cap.

**Test:** a screenshot of any screen has one obvious primary action; a person interrupted mid-thought returns in one click to the same place.

### Finding 6 — Speed and feedback are felt as quality: local-first, <100 ms, brief causal motion, honest progress

**Evidence:** Doherty & Thadhani 1982 (≈400 ms); Nielsen 1993 (0.1/1/10 s; Miller 1968; Card et al. 1991); Myers 1985 (percent-done progress indicators); JCR 2026 (convex animation-speed effect: moderate speed minimises perceived wait); Material 200–300 ms; Apple HIG `motion.md` ("brief and precise"), `loading.md`; touch scrolling transfer functions (1:1 mapping maximises direct control); Kleppmann et al. 2019 (local-first); Dietvorst et al. 2015 (algorithm aversion: one visible error loses trust); Linear's sync engine (V7) and Whisper Flow's 700 ms budget (V7).

**Aswattha rule:** **local-first, optimistic, no blocking spinners**: write locally before any UI confirmation; UI response <100 ms; skeletons in the final layout for anything >1 s; determinate progress for indexing; one easing (`cubic-bezier(.22,1,.36,1)`), 150–300 ms, origin from trigger, interruptible, reduced-motion-safe; tooltips after ~700 ms then instant; errors keep the person's text and say what to do next.

**Replaces:** "loading…" with no state; animations from nowhere; server round-trips on capture.

**Test:** capture is saved locally before the UI confirms; an error never loses text; a 2-second indexing job shows determinate progress and the app remains usable.

### Finding 7 — The neglected states are the premium surface: error, empty, zero-results, offline, slow, long content, undo — designed as carefully as success

**Evidence:** Imteyaz et al. 2026 (Design Theater: >25% of AI design rationales unimplemented; 34% for functional requirements; 4/5 tools implement ≤6% of functional principles); Khalid et al. 2015 (functional error 26.7%, feature request 15.1%, crash 10.5% of low-star complaints; interface design 3.4%); de Matos et al. 2007 (service recovery: satisfaction yes, repurchase/WOM no); PwC 2018 (32% stop after one bad experience — industry survey); McCollough et al. 2000 (recovery paradox conditions); Di Geronimo et al. 2020 (95% of apps contain dark patterns); Nielsen heuristics #1/#9.

**Aswattha rule:** the eight states (loading, empty, zero results, slow, offline, error, long content, undo) are a first-class screen set with a shared template: **what happened, what to do next, your work is kept, one action**. Every error keeps the person's text; every destructive action has undo; every empty state is one invitation; every dead end is one invitation (not a loop).

**Replaces:** "Something went wrong."; "No data."; bespoke one-off state screens; apology copy without a fix.

**Test:** the States harness renders all eight in Night and Day; Playwright asserts text preserved on error and undo restores.

### Finding 8 — The honest "piggy bank" is ownership and competence, not loss-framed lock-in

**Evidence:** Norton, Mochon & Ariely 2012 (IKEA effect; requires successful completion); Mochon et al. 2012 (competence); Marsh et al. 2017 (children; not effort-amount-driven); Nunes & Drèze 2006 (endowed progress); Kivetz et al. 2006 (goal-gradient); Vohs et al. 2013 (rituals enhance consumption); Rogers et al. 1977 (self-reference effect); Rathbone et al. 2008 and Munawar et al. 2018 (reminiscence bump); Cepeda et al. 2006 (spacing effect, 254 studies); Roediger & Karpicke 2006 (testing effect); FSRS open benchmark (10k Anki users, ~727M reviews); Li, Hew & Du 2024 (competence g=0.277 — the need to design for); Walasek et al. 2024 (loss aversion smaller than claimed).

**Aswattha rule:** **the vault is the piggy bank and it is theirs**: local-first, exportable in one click, nothing expires; growth shown as **competence** (words owned, links made, notes grown, graph filled, "you connected these two ideas"); resurfacing is a gift from their own material ("On this day", "set-aside resurfacing", review queue that can be paused and says "caught up"); "make them do the small meaningful act" (write, connect, name a word) — but never punish failure.

**Replaces:** "very aware they can lose it"; XP/points/badges/leaderboards; "247 reviews due" guilt.

**Test:** export works in one click; no copy anywhere frames the vault as something that decays; a review queue can be paused and shows "caught up".

### Finding 9 — The manipulation line is a ship-blocker: if it would make the person feel used if explained, it does not ship

**Evidence:** Gray et al. 2018; Mathur et al. 2019 (1,818 instances on ~11K sites, 15 types, 7 categories); Di Geronimo et al. 2020 (95% of 240 apps; 589-user perception study); Gunawan et al. 2021; OECD 2022; EU Digital Fairness Act proposal COM(2026) 1100 (11 Nov 2026) naming infinite scroll, autoplay, loot boxes, streaks, variable rewards, engagement-optimised recommenders, re-engagement push notifications; Duolingo backlash (Yahoo/tech; Mashable; Reddit); Van Essen & Van Ouytsel 2023 (streaks ↔ FOMO/problematic use, cross-sectional); Nevada AG v. Snap (Jan 2024).

**Aswattha rule:** the hard refusals: **no infinite scroll, no autoplay/auto-refill, no variable-ratio or random rewards, no loss-framed streaks or progress, no guilt/confirmshaming copy, no fake urgency or scarcity, no default-on notifications or telemetry, no roach motel (export is one click), no forced classification, no "playing by appointment"**. Everything grey (optional rhythm, due counts, reminders, celebrations, stats) carries the guardrails from the habit research pass §6.1 and the seven-question ethics test.

**Replaces:** the V1 Slot Machine/Bottomless Pit/Piggy Bank playbook and V9's "visually demoralizing" loss framing.

**Test:** the ethics test is run on every new feature; the dark-pattern checklist is a ship-blocker.

### Finding 10 — Craft is a system plus a loop: one distinctive thing, one system, real users, parallel directions, small weekly fixes

**Evidence:** von Restorff 1933 / Hunt 1995 (one distinctive thing in a uniform context); processing fluency (Reber et al. 2004); transfer of learning (Thorndike & Woodworth 1901); Nielsen heuristic #4; Kano et al. 1984 (must-be vs attractive); peak–end (Alaybek et al. 2022); Amabile & Kramer 2011 (progress principle: ~12,000 diary entries, 238 professionals); Weick 1984 (small wins); Dow et al. 2010 (parallel prototyping: μ=24.4 vs 21.7 rated ads; more divergence; higher self-efficacy); Jansson & Smith 1991 (design fixation); Kocienda 2018 (Apple 10-3-1 anecdote); Nielsen & Landauer 1993 / Virzi 1992 / Faulkner 2003 / Hwang & Salvendy 2010 (5–10 users per round; 5 is an average, variance is high); Newton 1990 (tapper; curse of knowledge); Ericsson 1993 and Macnamara et al. 2014 (deliberate practice: 26%/21%/18%/4%/<1% variance); Linear's weekly quality sessions (V7, practitioner); Apple HIG craft floor (Part 10: contrast, hit sizes, legibility, motion, feedback, accessibility, plain writing).

**Aswattha rule:** **one distinctive thing per screen** (block forms, Canopy, type, one easing), everything else conventional; one design system (type/colour/radius/spacing/motion tokens); a weekly craft loop (one named quality fix shipped with a before/after measurement); 3–5 directions in parallel for big moments; 5–10 real people per usability round with a silent, non-leading script; the checklist (the polish research pass/the slop-test pass) as the gate.

**Replaces:** polishing the first idea; "5 users is enough" as a law; "golden ratio / three-tap / 7±2 / 50 ms trust" folklore.

**Test:** a weekly quality-fix log with measurements; a 5-person test script run on the next pass; every screen passes the slop test and the states harness.

---

## The 5 popular claims we will NOT build on

Each of these is a claim from the videos that is either false, unverified, or manipulative. We name the claim, say why not, and say what we do instead.

### Not building on #1 — "The Slot Machine": make rewards unpredictable and vary when and how large they are (V1 10:05; V5 07:31 "variable reward magnitude")

**Why not:** variable-ratio reinforcement is real (Ferster & Skinner 1957) and near-misses increase desire to gamble (Clark et al. 2009) — which is exactly why using it in a thinking tool is manipulation. It is gambling-adjacent, it corrupts the meaning of the work (the reward stops being understanding), expected tangible rewards undermine intrinsic motivation (Deci et al. 1999), and the EU Digital Fairness Act proposal (Nov 2026) explicitly lists variable rewards and loot boxes as addictive design. The "one dopamine event becomes five" line is neuromarketing gloss, not a finding.

**Instead:** the only variability is **discovery in the person's own material** — resurfaced notes, graph neighbours, Gardener connections, words resurfacing — always explainable ("why this") and never withheld. The reward is comprehension and visible growth.

### Not building on #2 — "The Bottomless Pit": never tell them it's over; remove stopping cues; always give them what's next (V1 11:41–12:39; 14:47)

**Why not:** removing stopping cues is manipulation by omission — the person cannot easily choose to stop (Raskin's own mechanism argument; Mark's attention/interruption findings show the cost). Infinite scroll and autoplay are named as addictive design in the EU DFA proposal. Aza Raskin's "100,000 human lives/lifetimes" is an estimate, not a measurement, and the video misquotes it.

**Instead:** **good endings** — "Done for now", visible ends, explicit "Load older", no autoplay/auto-refill, a real "All caught up" state, and dead ends that become one invitation. A thinking session should end when the thinking ends.

### Not building on #3 — "The Piggy Bank as lock-in": give them something they can build on and that they are very aware they can lose if they never come back (V1 14:47–14:54; V9 11:49 "their whole progress can go lost in a very visually demoralizing way")

**Why not:** it manufactures loss. Loss aversion is real but smaller than the canonical claim (Walasek et al. 2024 meta-analysis: λ=1.31 [1.10, 1.53]), and using it deliberately is a dark pattern (sunk-cost lock-in; the EU DFA's "addictive design" and unfair commercial practices). It also treats the person's own thinking as a hostage.

**Instead:** **ownership** — the vault is local-first, exportable in one click, nothing expires; growth is shown as competence (words owned, links made, the Canopy growing); the only "switching cost" is the genuine value of their own accumulated work, which they can take with them.

### Not building on #4 — The distorted gamification numbers: "Apple Watch 49.5% completion drive", "Habitica 100% of participants", "PBL is the three most documented failures", "Peloton 15%", "winnability 2022 study" (V5)

**Why not:** the Apple Watch 49.5% is a **standing reminder nudge** in an observational study of 160k AHMS participants (Nazaret & Sapiro 2022), not completion drive; the sleep 48% is a separate observational association; Habitica was an IPA of **one** user plus 45 users, not "100% of participants" (Diefenbach & Müssig 2019); the "winnability 2022 ScienceDirect study" and "Peloton 15%" could not be located; "PBL = three most documented failures" is rhetoric (the overjustification literature is real but debated — Deci et al. 1999 vs Cameron & Pierce 1994; Li et al. 2024 finds overall g=0.257 with competence g=0.277). Building on the numbers would mean building on stories.

**Instead:** build on the *findings that hold*: no points/badges/leaderboards (the PBL instinct is right); **competence feedback** on the real work (Li et al. 2024; Ryan & Deci 2000); simple, well-timed prompts for real behaviours (the standing-nudge lesson: prompts help when they point at a real goal); local, winnable, activity-derived social signals if any (Strava's actual mechanic — kudos ↔ running frequency, Franken et al. 2022).

### Not building on #5 — The design folklore cluster: "three-tap rule", "golden ratio → trust", "Miller's 7±2 menu limit", "50 ms trust decision", "five users find 85%", "Apple does 10 mockups so do 10", "just trust the numbers / the $60M button" (V4, V8, V9)

**Why not:** the three-click rule is not backed by data (NN/g) and is not in Apple's HIG; golden-ratio claims in art/design are largely unsupported (Markowsky 1992); Miller's 7±2 is memory span, not a menu limit (Cowan 2001: 4±1); Lindgaard's 50 ms is **visual appeal**, not trust; five users is an average with huge variance (Faulkner 2003; Hwang & Salvendy 2010: 10±2 for 80%); Apple's 10-3-1 is an insider anecdote (Kocienda 2018) and the photography-class story is a parable from *Art & Fear* (the video admits it); the Obama A/B test was a real test (11.6% vs 8.26%) but the $60M is an estimate, and "trust numbers" hides power, local maxima and metric myopia (Kohavi et al. 2020).

**Instead:** the accurate versions — **Fitts's law and steering law** (real, for pointing); **contrast and hit sizes** (real, from vision/motor research); **processing fluency, consistency and one distinctive thing** (real, modest); **direct manipulation and 1:1 tracking** (real); **brief, causal motion 150–300 ms** (real-ish); **watch 5–10 people per round** (real, with variance); **test with real behaviour and keep outcome metrics** (real, with limits); **generate 3–5 directions in parallel** (Dow et al. 2010). Never cite the folklore as science.

---

## Appendix A — Consolidated counter-examples ("what NOT to do → what to do instead")

| # | What NOT to do (the video/pattern) | What to do instead (Aswattha) | Evidence |
|---|---|---|---|
| 1 | "We miss you" / guilt notifications | Nothing, or an opt-in line about the person's own unfinished thread: "Your note on X is still open." | Lally 2010; Van Essen & Van Ouytsel 2023; EU DFA 2026 |
| 2 | Binary streak that resets to 0 after one missed day | "Written 5 of the last 7 days"; any small capture counts; missed days fine | Lally 2010; Duolingo A/B (3.3% D14) |
| 3 | Random/mystery rewards, loot-box reveals | Explainable discovery in the person's own vault ("why this") | Ferster & Skinner 1957; Clark 2009; Deci 1999; EU DFA 2026 |
| 4 | Infinite scroll / autoplay / "never tell them it's over" | "Done for now", visible ends, explicit Load more | Raskin mechanism; Mark 2005/2008; EU DFA 2026 |
| 5 | "You'll lose your progress if you don't come back" | "Your vault is yours; export any time; nothing expires." | Walasek 2024 (λ=1.31); Arkes & Blumer 1985 |
| 6 | Empty Home with a menu of options + classification form | Home opens on the focused thinkbar; infer type/state/relations/tags; one-tap override | Johnson & Goldstein 2003; Nielsen 2006; Design Law 1 |
| 7 | "Recording too short — try again" dead end | Record 20 s → show a real mini-recap; invite to continue | Imteyaz 2026 (Design Theater); de Matos 2007 |
| 8 | "Something went wrong." | "This source's file moved. It was in ~/Downloads; it isn't there now." + [Locate file…] [Open folder] | Nielsen #9; de Matos 2007; PwC 2018 |
| 9 | Full-screen spinner over local data | Local-first write + skeleton in final layout + determinate progress | Doherty 1982; Nielsen 1993; Myers 1985; Kleppmann 2019 |
| 10 | Five filled buttons + carousel on Home | One filled primary ("Keep it"), quiet secondary, one tended idea | Treisman & Gelade 1980; von Restorff 1933; the coherence pass |
| 11 | Custom tab bar, moved back button, novel icons everywhere | Native/familiar navigation; one distinctive thing (block forms, Canopy) | von Restorff 1933; Thorndike 1901; Nielsen #4 |
| 12 | "247 cards due — you're falling behind!" | "3 things worth revisiting today — or pause until Monday"; "caught up" | Cepeda 2006; Roediger & Karpicke 2006; the habit research pass |
| 13 | Confetti + "Rate us 5 stars!" after a save | The note settles into the graph with its first neighbour; "1 link — open the thread" | Alaybek 2022; Kluger & DeNisi 1996 |
| 14 | Global "most active thinkers" leaderboard | Local, activity-derived acknowledgement if any ("3 people found this note useful") | Franken et al. 2022; Deci 1999 |
| 15 | "+10 XP for opening a note! Level 4 unlocked!" | "You've connected 3 notes this week — the Canopy grew a branch." | Li, Hew & Du 2024 (competence g=0.277); Ryan & Deci 2000 |
| 16 | "You broke your rings — you're 48% more likely to sleep badly!" | "You've written 4 days this week; the thread is here when you want it." | Nazaret & Sapiro 2022 (nudge, not rings); observational sleep data |
| 17 | 10-step onboarding that builds a folder tree | Write first; vault organises around what they wrote; rename/re-link later | Fröhlich 2021; Norton 2012 (completion); Design Law 1 |
| 18 | Menu that closes across a 2 px gap | Safe triangle + hover-intent delay; submenu opens toward the pointer | Fitts 1954; Accot & Zhai 1997; Smashing 2023 |
| 19 | Context menu that fades in at screen centre | Scales/fades from the trigger, 150–300 ms, interruptible | JCR 2026; Material 200–300 ms; HIG `motion.md` |
| 20 | Instant tooltip on every hover (flicker) | First tooltip ~700 ms; subsequent instant; keyboard focus shows it | Practitioner convention; Bailly et al. 2016 |
| 21 | Every list item fades/slides in on scroll | Content is simply there; motion only for causal transitions | Mark 2005/2008; HIG `motion.md`; "remove animations" |
| 22 | A new grey/radius per screen | One token system (type/colour/radius/spacing/easing), contrast computed | Reber 2004; Thorndike 1901; the coherence pass tokens |
| 23 | "Set padding to 1.618× because golden ratio" | 4/8-based spacing scale + optical alignment checked with crops | Markowsky 1992 (myth); Gestalt; Design Law 4 |
| 24 | "Hide the feature to stay within 3 taps" | Capture one keystroke from anywhere; command palette for the rest | NN/g 3-click rule false; Fitts 1954 |
| 25 | "Confirm-shaming: No thanks, I don't want to grow" | "Not now" — neutral, equal weight, no guilt | Gray 2018; Mathur 2019 |
| 26 | A slick splash screen over a fragile save | First screen is the working app; first capture saved before anything else | Dietvorst 2015; Lindgaard 2006 (appeal ≠ trust) |
| 27 | "We scored 11/15, ship it" | Every screen passes the one-system check and the states harness; a human decides what Aswattha stands for | Contra HCB 2026; Imteyaz 2026 |
| 28 | "Users asked for a tag picker, so we added a form" | Ask users where they lose thoughts; infer tags; one-tap override | von Hippel 1986; Sheeran 2002 (say–do gap) |
| 29 | "We polished one Home screen for three weeks" | Five directions in parallel, test three with five people, ship the winner | Dow et al. 2010; Jansson & Smith 1991 |
| 30 | "We showed 5 people and they said it was great" | Watch 5–10 people try the real task silently; fix blockers; re-test | Nielsen & Landauer 1993; Faulkner 2003; Hwang & Salvendy 2010 |
| 31 | "The model says it added undo and error handling" | Playwright asserts error preserves text and Undo restores it | Imteyaz 2026 (Design Theater) |
| 32 | "Just trust the numbers — the $60M button" | Test real behaviour; keep outcome metrics (first captured thought, returned-to notes, error recovery); know A/B limits | Kohavi et al. 2020; Siroker (11.6% vs 8.26%) |
| 33 | "Users only have 47 seconds, so make everything swipeable cards" | One thread, one screen, state preserved — protect longer thought | Mark 2005/2008/2023 |
| 34 | "You'll be trained over 10 years" (no cue, no tutorial) | Visible cue near the feature + contextual tip + keyboard/click path | HIG `onboarding.md`; Fröhlich 2021 |
| 35 | "Never show a way out" in a flow | Every flow has a visible exit; Esc closes; undo restores | Nielsen #3 (user control and freedom); Gray 2018 |

---

## Appendix B — Source list

**Primary papers and reports cited (with links/DOIs):**

- Accot, J., & Zhai, S. (1997). Beyond Fitts' law: Models for trajectory-based HCI tasks. CHI '97. https://doi.org/10.1145/258549.258760
- Alaybek, B., Dalal, R. S., Fyffe, S., Aitken, J. A., & Zhou, Y. (2022). All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect. *Organizational Behavior and Human Decision Processes*, 169, 104149. https://doi.org/10.1016/j.obhdp.2022.104149
- Alter, A. L., & Oppenheimer, D. M. (2009). Uniting the tribes of fluency to form a metacognitive nation. *Social and Personality Psychology Compass*, 3(2), 219–235. https://doi.org/10.1111/j.1751-9004.2009.00170.x
- Amabile, T. M., & Kramer, S. J. (2011). *The Progress Principle*. Harvard Business Review Press.
- Anselmi, G. D., et al. (2025). A scoping review of the Fogg Behavior Model in health. PubMed 41088011. https://pubmed.ncbi.nlm.nih.gov/41088011/
- Arkes, H. R., & Blumer, C. (1985). The psychology of sunk cost. *Organizational Behavior and Human Decision Processes*, 35(1), 124–140. https://doi.org/10.1016/0749-5978(85)90049-4
- Bach, B., Pietriga, E., & Fekete, J.-D. (2013). GraphDiaries: Animated transitions and temporal navigation for dynamic networks. *IEEE TVCG*, 20(5), 740–754. https://doi.org/10.1109/TVCG.2013.208
- Bailly, G., Lecolinet, E., & Nigay, L. (2016). Visual menu techniques. *ACM Computing Surveys*, 49(4), 1–41. https://doi.org/10.1145/3002171
- Bar, M., & Neta, M. (2006). Humans prefer curved visual objects. *Psychological Science*, 17(8), 645–648. https://doi.org/10.1111/j.1467-9280.2006.01759.x
- Bayles, D., & Orland, T. (1993). *Art & Fear*. Capra Press. (The ceramics parable; not a study.)
- Benway, J. P. (1998). Banner blindness: The irony of attention grabbing on the World Wide Web. *Proceedings of the Human Factors and Ergonomics Society*, 42(1), 463–467.
- Bireta, T. J., Surprenant, A. M., & Neath, I. (2008). Age-related differences in the von Restorff isolation effect. *Quarterly Journal of Experimental Psychology* (2008). https://doi.org/10.1080/17470210701626608
- Burke, M., Hornof, A., Nilsen, E., & Gorman, N. (2005). High-cost banner blindness: Ads increase perceived workload, hinder visual search, and are forgotten. *ACM ToCHI*, 12(4), 423–445.
- Cameron, J., & Pierce, W. D. (1994). Reinforcement, reward, and intrinsic motivation: A meta-analysis. *Review of Educational Research*, 64(3), 363–423.
- Cameron, J., Banko, K. M., & Pierce, W. D. (2001). Pervasive negative effects of rewards on intrinsic motivation: The myth continues. *The Behavior Analyst*, 24(1), 1–44.
- Camerer, C., Loewenstein, G., & Weber, M. (1989). The curse of knowledge in economic settings: An experimental analysis. *Journal of Political Economy*, 97(5), 1232–1254.
- Card, S. K., Robertson, G. G., & Mackinlay, J. D. (1991). The information visualizer: An information workspace. CHI '91. https://doi.org/10.1145/108844.108874
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354–380. https://doi.org/10.1037/0033-2909.132.3.354
- Chernev, A., Böckenholt, U., & Goodman, J. (2015). Choice overload: A conceptual review and meta-analysis. *Journal of Consumer Psychology*, 25(2), 333–358. https://doi.org/10.1016/j.jcps.2014.08.002
- Clark, L., Lawrence, A. J., Astley-Jones, F., & Gray, N. (2009). Gambling near-misses enhance motivation to gamble and recruit win-related brain circuitry. *Neuron*, 61(3), 481–490. https://doi.org/10.1016/j.neuron.2008.12.031
- Cotter, K. N., Silvia, P. J., Bertamini, M., Palumbo, L., & Vartanian, O. (2017). Curve appeal: Exploring individual differences in preference for curved versus angular objects. *i-Perception*, 8(2). https://doi.org/10.1177/2041669517693023
- Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. *Behavioral and Brain Sciences*, 24(1), 87–114. https://doi.org/10.1017/S0140525X01003922
- Cowan, N. (2015). George Miller's magical number of immediate memory in retrospect: Observations on the faltering progression of science. *Psychological Review*, 122(3), 536–541. https://doi.org/10.1037/a0039035
- Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin*, 125(6), 627–668. https://doi.org/10.1037/0033-2909.125.6.627
- de Matos, C. A., Henrique, J. L., & Rossi, C. A. V. (2007). Service recovery paradox: A meta-analysis. *Journal of Service Research*, 10(1), 60–77. https://doi.org/10.1177/1094670507303012
- Diefenbach, S., & Müssig, A. (2019). Counterproductive effects of gamification: An analysis on the example of the gamified task manager Habitica. *International Journal of Human-Computer Studies*, 127, 190–210. https://doi.org/10.1016/j.ijhcs.2018.09.004
- Dietvorst, B. J., Simmons, J. P., & Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. *Journal of Experimental Psychology: General*, 144(1), 114–126. https://doi.org/10.1037/xge0000033
- Di Geronimo, L., Braz, L., Fregnan, E., Palomba, F., & Bacchelli, A. (2020). UI dark patterns and where to find them: A study on mobile applications and user perception. CHI 2020. https://doi.org/10.1145/3313831.3376600
- Dion, K., Berscheid, E., & Walster, E. (1972). What is beautiful is good. *Journal of Personality and Social Psychology*, 24(3), 285–290.
- Doherty, W. J. (1981). Interactive user productivity. *IBM Systems Journal*, 20(4), 407–423. https://doi.org/10.1147/sj.204.0407
- Doherty, W. J., & Thadhani, A. J. (1982). The economic value of rapid response time. IBM Technical Report GE20-0752-0.
- Dow, S. P., Glassco, A., Kass, J., Schwarz, M., & Klemmer, S. R. (2010). Parallel prototyping leads to better design results, more divergence, and increased self-efficacy. *ACM ToCHI*, 17(4), 1–24. https://doi.org/10.1145/1879831.1879836
- Duolingo (Anton Yu), *Improving the streak: Forming habits one lesson at a time*, 19 Nov 2020. https://blog.duolingo.com/improving-the-streak/
- Eisenberger, R., & Cameron, J. (1996). Detrimental effects of reward: Reality or myth? *American Psychologist*, 51(11), 1153–1166.
- Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. *Psychological Review*, 100(3), 363–406.
- European Commission (2026). Proposal for a Regulation … on the Digital Fairness Act, COM(2026) 1100 final, 11 Nov 2026. https://commission.europa.eu/document/download/0575d59f-554f-4a9e-b54b-e6b717175809_en
- Faulkner, L. (2003). Beyond the five-user assumption: Benefits of increased sample sizes in usability testing. *Behavior Research Methods, Instruments, & Computers*, 35(3), 379–383. https://doi.org/10.3758/BF03195514
- Ferster, C. B., & Skinner, B. F. (1957). *Schedules of Reinforcement*. Appleton-Century-Crofts.
- Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. *Journal of Experimental Psychology*, 47(6), 381–391. https://doi.org/10.1037/h0055392
- Fitts, P. M., & Posner, M. I. (1967). *Human Performance*. Brooks/Cole.
- Franken, R., Tolsma, J., et al. (2022). Kudos make you run! How runners influence each other on the online social network Strava. *Social Networks*. https://doi.org/10.1016/j.socnet.2022.10.001
- Fredrickson, B. L., & Kahneman, D. (1993). Duration neglect in retrospective evaluations of affective episodes. *Journal of Personality and Social Psychology*, 65(1), 45–55.
- Fröhlich, M., Kobiella, C., Schmidt, A., & Alt, F. (2021). Is it better with onboarding? Improving first-time cryptocurrency app experiences. DIS 2021. https://doi.org/10.1145/3461778.3462047
- Gardner, B., Rebar, A. L., & Lally, P. (2022). How does habit form? Guidelines for tracking real-world habit formation. *Cogent Psychology*, 9(1), 2041277. https://doi.org/10.1080/23311908.2022.2041277
- Ghibellini, R., & Meier, B. H. (2025). Interruption, recall and resumption: A meta-analysis of the Zeigarnik and Ovsiankina effects. *Humanities and Social Sciences Communications*. https://doi.org/10.1057/s41599-025-05000-w
- Gilovich, T., Savitsky, K., & Medvec, V. H. (1998). The illusion of transparency: Biased assessments of others' ability to read one's emotional states. *JPSP*, 75(2), 332–346.
- Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. *American Psychologist*, 54(7), 493–503.
- Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology*, 38, 69–119.
- Gomez-Uribe, C. A., & Hunt, N. (2015). The Netflix recommender system: Algorithms, business value, and innovation. *ACM Transactions on Management Information Systems*, 6(4), 1–19. https://doi.org/10.1145/2843948
- Gray, C. M., Kou, Y., Battles, B., Hoggatt, J., & Toombs, A. L. (2018). The dark (patterns) side of UX design. CHI 2018. https://doi.org/10.1145/3173574.3174108
- Gunawan, J., Pradeep, A., Choffnes, D., Hartzog, W., & Wilson, C. (2021). A comparative study of dark patterns across web and mobile modalities. *PACM HCI*, 5(CSCW2). https://doi.org/10.1145/3479521
- Hamari, J. (2017). Do badges increase user activity? A field experiment on the effects of gamification. *Computers in Human Behavior*, 71, 469–478.
- Hamborg, K.-C., Hülsmann, J., & Kaspar, K. (2014). The interplay between usability and aesthetics: More evidence for the "what is usable is beautiful" notion. *Advances in Human-Computer Interaction*, 2014, 946239. https://doi.org/10.1155/2014/946239
- Heer, J., & Robertson, G. G. (2007). Animated transitions in statistical data graphics. *IEEE TVCG*, 13(6), 1240–1247.
- Hick, W. E. (1952). On the rate of gain of information. *Quarterly Journal of Experimental Psychology*, 4(1), 11–26.
- Hoggan, E., Brewster, S. A., & Johnston, J. (2008). Investigating the effectiveness of tactile feedback for mobile touchscreens. CHI 2008. https://doi.org/10.1145/1357054.1357300
- Hull, C. L. (1932). The goal-gradient hypothesis and maze learning. *Psychological Review*, 39(1), 25–43.
- Hunt, R. R. (1995). The subtlety of distinctiveness: What von Restorff really did. *Psychonomic Bulletin & Review*, 2(1), 105–112. https://doi.org/10.3758/BF03214414
- Hwang, W., & Salvendy, G. (2010). Number of people required for usability evaluation: The 10±2 rule. *Applied Ergonomics*, 41(5), 654–663. https://doi.org/10.1016/j.apergo.2009.12.004
- Hyman, R. (1953). Stimulus information as a determinant of reaction time. *Journal of Experimental Psychology*, 45(3), 188–196.
- Imteyaz, K., Imteyaz, K., Rajpal, N., Shaikh, K., Muller, M., & Savage, S. (2026). Design Theater: A benchmark for generative UI. arXiv:2607.22928. https://arxiv.org/html/2607.22928v1
- Isen, A. M., Daubman, K. A., & Nowicki, G. P. (1987). Positive affect facilitates creative problem solving. *JPSP*, 52(6), 1122–1131.
- Iyengar, S. S., & Lepper, M. R. (2000). When choice is demotivating: Can one desire too much of a good thing? *JPSP*, 79(6), 995–1006. https://doi.org/10.1037/0022-3514.79.6.995
- Jansson, D. G., & Smith, S. M. (1991). Design fixation. *Design Studies*, 12(1), 3–11.
- Johnson, E. J., & Goldstein, D. (2003). Do defaults save lives? *Science*, 302(5649), 1338–1339. https://doi.org/10.1126/science.1091721
- Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica*, 47(2), 263–291.
- Kahneman, D., Fredrickson, B. L., Schreiber, C. A., & Redelmeier, D. A. (1993). When more pain is preferred to less: Adding a better end. *Psychological Science*, 4(6), 401–405.
- Kano, N., Seraku, N., Takahashi, F., & Tsuji, S. (1984). Attractive quality and must-be quality. *Journal of the Japanese Society for Quality Control*, 14(2), 39–48.
- Kentucky Attorney General (2024). Civil complaint, 24-CI-00824 (8 Oct 2024), citing TikTok internal documents (Habit Moment: 260 videos). https://www.iccl.ie/wp-content/uploads/2024/12/TikTok-Kentucky.pdf
- Khalid, H., Shihab, E., Nagappan, M., & Hassan, A. E. (2015). What do mobile app users complain about? *IEEE Software*, 32(3), 70–77. https://doi.org/10.1109/MS.2014.50 (and H. Khalid's 2014 thesis, https://hammad.ca/assets/pdf/hammad_khalid_thesis_2014.pdf)
- Kivetz, R., Urminsky, O., & Zheng, Y. (2006). The goal-gradient hypothesis resurrected: Purchase acceleration, illusionary goal progress, and customer retention. *Journal of Marketing Research*, 43(1), 39–58. https://doi.org/10.1509/jmkr.43.1.39
- Kleppmann, M., Wiggins, A., van Hardenberg, P., & McGranaghan, M. (2019). Local-first software: You own your data, in spite of the cloud. Onward! 2019. https://doi.org/10.1145/3359591.3359737
- Kluger, A. N., & DeNisi, A. (1996). The effects of feedback interventions on performance: A historical review, a meta-analysis, and a preliminary feedback intervention theory. *Psychological Bulletin*, 119(2), 254–284.
- Knutson, B., Adams, C. M., Fong, G. W., & Hommer, D. (2001). Anticipation of increasing monetary reward selectively recruits nucleus accumbens. *Journal of Neuroscience*, 21(16), RC159.
- Kocienda, K. (2018). *Creative Selection: Inside Apple's Design Process During the Golden Age of Steve Jobs*. St. Martin's Press. (10-3-1 anecdote.)
- Kohavi, R., Longbotham, R., Sommerfield, D., & Henne, R. M. (2009). Controlled experiments on the web: Survey and practical guide. *Data Mining and Knowledge Discovery*, 18(1), 140–181.
- Kohavi, R., Tang, D., & Xu, Y. (2020). *Trustworthy Online Controlled Experiments*. Cambridge University Press.
- Kruger, J., Wirtz, D., Van Boven, L., & Altermatt, T. W. (2004). The effort heuristic. *Journal of Experimental Social Psychology*, 40(1), 91–98.
- Kurosu, M., & Kashimura, K. (1995). Apparent usability vs. inherent usability: Experimental analysis on the determinants of the apparent usability. CHI '95 short paper. https://chi1995.acm.org/proceedings/shortppr/mk_bdy.htm
- Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. *European Journal of Social Psychology*, 40(6), 998–1009. https://doi.org/10.1002/ejsp.674
- LaPiere, R. T. (1934). Attitudes vs. actions. *Social Forces*, 13(2), 230–237.
- Lee, J. D., & See, K. A. (2004). Trust in automation: Designing for appropriate reliance. *Human Factors*, 46(1), 50–80.
- Lepper, M. R., Greene, D., & Nisbett, R. E. (1973). Undermining children's intrinsic interest with extrinsic reward: A test of the "overjustification" hypothesis. *JPSP*, 28(1), 129–137.
- Li, L., Hew, K. F., & Du, J. (2024). Gamification enhances student intrinsic motivation, perceptions of autonomy and relatedness, but minimal impact on competency: A meta-analysis and systematic review. *Educational Technology Research and Development*, 72, 765–796. https://doi.org/10.1007/s11423-023-10337-7
- Lilien, G. L., Morrison, P. D., Searls, K., Sonnack, M., & von Hippel, E. (2002). Performance assessment of the lead user idea-generation process for new product development. *Management Science*, 48(8), 1042–1059.
- Lim, W. M., Saha, V., & Das, M. (2025). From service failure to brand loyalty: Evidence of service recovery paradox. *Journal of Brand Management*. https://doi.org/10.1057/s41262-025-00380-5
- Lindgaard, G., Fernandes, G., Dudek, C., & Brown, J. (2006). Attention web designers: You have 50 milliseconds to make a good first impression! *Behaviour & Information Technology*, 25(2), 115–126. https://doi.org/10.1080/01449290500330448
- Macnamara, B. N., Hambrick, D. Z., & Oswald, F. L. (2014). Deliberate practice and performance in music, games, sports, education, and professions: A meta-analysis. *Psychological Science*, 25(8), 1608–1618. https://doi.org/10.1177/0956797614535810
- Madrian, B. C., & Shea, D. F. (2001). The power of suggestion: Inertia in 401(k) participation and savings behavior. *Quarterly Journal of Economics*, 116(4), 1149–1187.
- Mark, G., Gonzalez, V. M., & Harris, J. (2005). No task left behind? Examining the nature of fragmented work. CHI 2005. https://doi.org/10.1145/1054972.1055017
- Mark, G., Gudith, D., & Klocke, U. (2008). The cost of interrupted work: More speed and stress. CHI 2008. https://doi.org/10.1145/1357054.1357072
- Mark, G. (2023). *Attention Span: A Groundbreaking Way to Restore Balance, Happiness and Productivity*. Hanover Square Press. (APA *Speaking of Psychology* podcast, 2023: https://www.apa.org/news/podcasts/speaking-of-psychology/attention-spans)
- Marks, G., & Miller, N. (1987). Ten years of research on the false-consensus effect: An empirical and theoretical review. *Psychological Bulletin*, 102(1), 72–90.
- Markowsky, G. (1992). Misconceptions about the golden ratio. *College Mathematics Journal*, 23(1), 2–19. https://doi.org/10.1080/07468342.1992.11973428
- Marsh, L. E., Kanngiesser, P., & Hood, B. M. (2017). When and how does labour lead to love? The ontogeny and mechanisms of the IKEA effect. *Cognition*, 170, 245–253. https://doi.org/10.1016/j.cognition.2017.10.012
- Mathur, A., Acar, G., Friedman, M. J., Lucherini, E., Mayer, J., Chetty, M., & Narayanan, A. (2019). Dark patterns at scale: Findings from a crawl of 11K shopping websites. *PACM HCI*, 3(CSCW), 81. https://doi.org/10.1145/3359183
- McCollough, M. A., & Bharadwaj, S. G. (1992). The recovery paradox: An examination of consumer satisfaction in relation to disconfirmation, service quality, and attribution-based theories. *Marketing Theory and Applications*, 65(4), 102–107.
- McCollough, M. A., Berry, L. L., & Yadav, M. S. (2000). An empirical investigation of customer satisfaction after service failure and recovery. *Journal of Service Research*, 3(2), 121–137. https://doi.org/10.1177/109467050032002
- Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. *Psychological Review*, 63(2), 81–97.
- Mochon, D., Norton, M. I., & Ariely, D. (2012). Bolstering and restoring feelings of competence via the IKEA effect. *International Journal of Research in Marketing*, 29(4), 363–369. https://doi.org/10.1016/j.ijresmar.2012.05.001
- Munawar, K., Kuhn, S. K., & Haque, S. (2018). Understanding the reminiscence bump: A systematic review. *PLoS ONE*, 13(12), e0208595. https://doi.org/10.1371/journal.pone.0208595
- Munar, E., Gómez-Puerto, G., Call, J., & Nadal, M. (2015). Common visual preference for curved contours in humans and great apes. *PLoS ONE*, 10(11), e0141106. https://doi.org/10.1371/journal.pone.0141106
- Mutter, T., & Kundisch, D. O. (2014). Behavioral mechanisms prompted by badges: The goal-gradient hypothesis. AIS Electronic Library.
- Myers, B. A. (1985). The importance of percent-done progress indicators for computer-human interfaces. CHI '85. https://doi.org/10.1145/1165385.317459
- Nazaret, A., & Sapiro, G. (2022). A large-scale observational study of the causal effects of a behavioral health nudge. NeurIPS 2022 Workshop "Causality for Real-world Impact". https://machinelearning.apple.com/research/large-scale-observational
- Nevada Attorney General (2024). Litigation against social media platforms, 30 Jan 2024; Snap complaint. https://ag.nv.gov/news/archived-press-releases/2024-press-releases/01302024---nevada-attorney-general-announces-litigation-to-address-harms-caused-by-social-media-platforms-to-nevadas-youth/
- Newell, A., & Rosenbloom, P. S. (1981). Mechanisms of skill acquisition and the law of practice. In *Cognitive Skills and Their Acquisition*.
- Newton, E. L. (1990). Overconfidence in the communication of intent: Heard and unheard melodies. Unpublished PhD dissertation, Stanford University. (The tapper study; 120 songs, 3 guessed.)
- Nielsen, J. (1993). *Usability Engineering*. Academic Press. (Response-time limits; NN/g "Response Times: The 3 Important Limits".)
- Nielsen, J. (1994). *Usability Inspection Methods*. (Ten usability heuristics.)
- Nielsen, J. (2006). Progressive disclosure. NN/g. https://www.nngroup.com/articles/progressive-disclosure/
- Nielsen, J., & Landauer, T. K. (1993). A mathematical model of the finding of usability problems. CHI '93.
- Norton, M. I., Mochon, D., & Ariely, D. (2012). The IKEA effect: When labor leads to love. *Journal of Consumer Psychology*, 22(3), 453–460. https://doi.org/10.1016/j.jcps.2011.08.002
- Nunes, J. C., & Drèze, X. (2006). The endowed progress effect: How artificial advancement increases effort. *Journal of Consumer Research*, 32(4), 504–512. https://doi.org/10.1086/500480
- OECD (2022). Dark commercial patterns. *OECD Digital Economy Papers*, 336. https://doi.org/10.1787/44f5e846-en
- Ok, C., Back, K.-J., & Shanklin, C. W. (2007). Mixed findings on the service recovery paradox. *The Service Industries Journal*, 27(6), 671–686. https://doi.org/10.1080/02642060701453130
- Parhi, P., Karlson, A. K., & Bederson, B. B. (2006). Target size study for one-handed thumb use on small touchscreen devices. MobileHCI 2006.
- Perrig, S. A. C., Ueffing, D., Opwis, K., & Brühlmann, F. (2023). Smartphone app aesthetics influence users' experience and performance. *Frontiers in Psychology*, 14, 1113842. https://doi.org/10.3389/fpsyg.2023.1113842
- Proctor, R. W., & Schneider, D. W. (2018). Hick's law for choice reaction time: A review. *Quarterly Journal of Experimental Psychology*, 71(6), 1281–1299. https://doi.org/10.1080/17470218.2017.1322622
- PwC (2018). *Experience is everything: Here's how to get it right*. https://www.pwc.com/ng/en/assets/pdf/experience-is-everything.pdf
- Rathbone, C. J., Moulin, C. J. A., & Conway, M. A. (2008). Self-centered memories: The reminiscence bump and the self. *Memory & Cognition*, 36(8), 1403–1414. https://doi.org/10.3758/MC.36.8.1403
- Reber, R., Schwarz, N., & Winkielman, P. (2004). Processing fluency and aesthetic pleasure: Is beauty in the perceiver's processing experience? *Personality and Social Psychology Review*, 8(4), 364–382. https://doi.org/10.1207/s15327957pspr0804_3
- Rithalia, A. D., McDaid, C., Suekarran, S., Myers, L., & Sowden, A. (2009). Impact of presumed consent for organ donation on donation rates: A systematic review. *BMJ*, 338, a3162. https://doi.org/10.1136/bmj.a3162
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science*, 17(3), 249–255.
- Rogers, T. B., Kuiper, N. A., & Kirker, W. S. (1977). Self-reference and the encoding of personal information. *JPSP*, 35(9), 677–688.
- Romeo-Arroyo, E., Jensen, H., Hunneman, A., & Velasco, C. (2022). Assessing the influence of packaging design symmetry, curvature, and mark on the perception of brand premiumness. *International Journal of Gastronomy and Food Science*, 29, 100656. https://doi.org/10.1016/j.ijgfs.2022.100656
- Rosas, D. A., Padilla-Zea, N., & Burgos, D. (2023). Validated questionnaires in flow theory: A systematic review. *Electronics*, 12(13), 2769. https://doi.org/10.3390/electronics12132769
- Ross, L., Bierbrauer, G., & Hoffman, S. (1976). The role of attribution processes in conformity and dissent: Revisiting the Asch situation. *American Psychologist*, 31(2), 148–157.
- Ross, L., Greene, D., & House, P. (1977). The "false consensus effect": An egocentric bias in social perception and attribution processes. *Journal of Experimental Social Psychology*, 13(3), 279–301.
- Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. *American Psychologist*, 55(1), 68–78.
- Sailer, M., & Homner, L. (2020). The gamification of learning: A meta-analysis. *Educational Psychology Review*, 32, 77–112. https://doi.org/10.1007/s10648-019-09498-w
- Scheibehenne, B., Greifeneder, R., & Todd, P. M. (2010). Can there ever be too many options? A meta-analytic review of choice overload. *Journal of Consumer Research*, 37(3), 409–425. https://doi.org/10.1086/651235
- Sheeran, P. (2002). Intention–behavior relations: A conceptual and empirical review. *European Review of Social Psychology*, 12(1), 1–36.
- Shneiderman, B. (1983). Direct manipulation: A step beyond programming languages. *IEEE Computer*, 16(8), 57–69.
- Simonton, D. K. (1997). Creative productivity: A predictive and explanatory model of career trajectories and landmarks. *Psychological Review*, 104(1), 66–89.
- Siroker, D. *Obama's $60 million dollar experiment*. Optimizely Field Notes. https://www.optimizely.com/field-notes/articles/how-obama-raised-60-million-by-running-a-simple-experiment
- Springer, A., & Whittaker, S. (2019). Progressive disclosure: Empirically motivated approaches to designing effective transparency. IUI 2019. https://doi.org/10.1145/3301275.3302322
- Squire, L. R. (1992). Declarative and nondeclarative memory: Multiple brain systems supporting learning and memory. *Journal of Cognitive Neuroscience*, 4(3), 232–243.
- Steffel, M., Williams, E. F., & Tannenbaum, D. (2019). Does changing defaults save lives? Effects of presumed consent organ donation policies. *Behavioral Science & Policy*, 5(1), 68–88. https://doi.org/10.1177/237946151900500106
- Strava (2025). *12th Annual Year in Sport Trend Report*. https://press.strava.com/articles/strava-releases-12th-annual-year-in-sport-trend-report-2025
- Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science*, 12(2), 257–285.
- Thaler, R. H. (1980). Toward a positive theory of consumer choice. *Journal of Economic Behavior & Organization*, 1(1), 39–60.
- Thaler, R. H. (2018). Nudge, not sludge. *Science*, 361(6401), 431.
- Thorndike, E. L., & Woodworth, R. S. (1901). The influence of improvement in one mental function upon the efficiency of other functions. *Psychological Review*, 8(3), 247–261.
- Todorov, A., Said, C. P., Engell, A. D., & Oosterhof, N. N. (2008). Understanding evaluation of faces on social dimensions. *Trends in Cognitive Sciences*, 12(12), 455–460.
- Tractinsky, N., Katz, A. S., & Ikar, D. (2000). What is beautiful is usable. *Interacting with Computers*, 13(2), 127–145.
- Treisman, A. M., & Gelade, G. (1980). A feature-integration theory of attention. *Cognitive Psychology*, 12(1), 97–136.
- Tversky, A., & Kahneman, D. (1992). Advances in prospect theory: Cumulative representation of uncertainty. *Journal of Risk and Uncertainty*, 5(4), 297–323.
- Van Essen, C., & Van Ouytsel, J. (2023). Snapchat streaks—How are these forms of gamified interactions associated with problematic smartphone use and fear of missing out among early adolescents? *Telematics and Informatics Reports*, 11, 100087. https://doi.org/10.1016/j.teler.2023.100087
- Virzi, R. A. (1992). Refining the test phase of usability evaluation: How many subjects is enough? *Human Factors*, 34(4), 457–468.
- Vohs, K. D., Wang, Y., Gino, F., & Norton, M. I. (2013). Rituals enhance consumption. *Psychological Science*, 24(9), 1714–1721.
- von Hippel, E. (1986). Lead users: A source of novel product concepts. *Management Science*, 32(7), 791–805.
- von Restorff, H. (1933). Über die Wirkung von Bereichsbildungen im Spurenfeld. *Psychologische Forschung*, 18, 299–342.
- Walasek, L., Mullett, T. L., & Stewart, N. (2024). A meta-analysis of loss aversion in risky contexts. *Journal of Economic Psychology*, 103, 102740. https://doi.org/10.1016/j.joep.2024.102740
- Weick, K. E. (1984). Small wins: Redefining the scale of social problems. *American Psychologist*, 39(1), 40–49.
- Wendsche, J., Weigelt, O., & Syrek, C. J. (2026). Unfinished work tasks and work-related thoughts during off-job time: Meta-analysis of the Zeigarnik effect in a work-recovery context. *Anxiety, Stress & Coping*. https://doi.org/10.1080/10615806.2026.2616302
- Willis, J., & Todorov, A. (2006). First impressions: Making up your mind after a 100-ms exposure to a face. *Psychological Science*, 17(7), 592–598.
- Ziano, I., Yeung, S. K., Lee, C. S., Shi, J., & Feldman, G. (2023). "The effort heuristic" revisited: Mixed results for replications of Kruger et al. (2004)'s Experiments 1 and 2. *Collabra: Psychology*, 9(1).

**Company / practitioner / regulatory sources:**

- Apple, *Human Interface Guidelines* pages (via `the apple-design-skill clone's references/hig/`, snapshot 2026-12-22): `accessibility.md`, `buttons.md`, `dark-mode.md`, `feedback.md`, `loading.md`, `motion.md`, `onboarding.md`, `typography.md`, `materials.md`, `liquid-glass.md`, `design-principles.md`, `color.md`, `privacy.md`, `writing.md`, `tokens.md`.
- Apple ML Research (2022), *A Large-Scale Observational Study of the Causal Effects of a Behavioral Health Nudge*. https://machinelearning.apple.com/research/large-scale-observational
- Contra Labs (2026), *The Human Creativity Benchmark*, arXiv:2606.30561; *Creative Intelligence 2026*. https://contralabs.com/research/human-creativity-benchmark
- Duolingo Blog (2020), *Improving the streak*. https://blog.duolingo.com/improving-the-streak/
- Google (2012), *More spring cleaning* (Google News badges retired 15 Oct 2012). https://blog.google/company-news/inside-google/company-announcements/more-spring-cleaning/
- LinkedIn Help, *Community Top Voices (Gold Badge)* (retired Oct 2024).
- Nevada AG (2024), Snap complaint. https://ag.nv.gov/uploadedFiles/agnvgov/Content/Issues/2024.01.30%20Snap%20Complaint.pdf
- Open Spaced Repetition, *srs-benchmark* (10k Anki users, ~727M reviews). https://github.com/open-spaced-repetition/srs-benchmark
- The Decision Lab (2026), *Streak Creep: When Gamified Engagement Mechanics Backfire* (blog). https://thedecisionlab.com/insights/consumer-insights/streak-creep-the-perils-of-too-much-gamification
- The Behavioral Scientist (Hreha, J.), *Hooked: How to Build Habit-Forming Products Is Wrong*. https://www.thebehavioralscientist.com/articles/hooked-how-to-build-habit-forming-products-is-wrong
- *Touch scrolling transfer functions* (CHI 2013). https://doi.org/10.1145/2501988.2501995
- *Elastic Cursor and Elastic Edge* (UIST 2015 adjunct). https://doi.org/10.1145/2815585.2815726
- *Optimizing Animation Speed: Convex Effects on Perceived Waiting Time and Digital Customer Experience* (Journal of Consumer Research, 2026). https://academic.oup.com/jcr/article/53/1/136/8165440
- Smashing Magazine (2023), *Better Context Menus With Safe Triangles*. https://www.smashingmagazine.com/2023/08/better-context-menus-safe-triangles/
- NN/g, *The 3-Click Rule for Navigation Is False*. https://www.nngroup.com/articles/3-click-rule/
- NN/g, *Response Times: The 3 Important Limits* / *Why You Only Need to Test with 5 Users*.
- EU Commission, Digital Fairness Act proposal, COM(2026) 1100 final (11 Nov 2026). https://commission.europa.eu/news-and-media/news/making-your-online-experience-fairer-2026-11-11_en

**Video transcripts** (fetched to `the transcript archive `):

- V1 `NHIq3HnokOI` — App Breakdown, *How to design an app SO addictive people can't stop using it*.
- V2 `8EAYZe6y3I8` — Tim Gabe, *The Psychology of Premium Apps*.
- V3 `YA3QpYIKqNI` — Tim Gabe, *How Top 1% Apps Earn Your Second Visit*.
- V4 `x68ZPO8lJ4E` — App Breakdown, *6 Years of Brutally Honest App Design Advice in 18 Minutes*.
- V5 `LXX_qOA5D8E` — Tim Gabe, *I Studied 500+ Gamified Apps (Here's What Actually Works)*.
- V6 `YS7uOXjmJTA` — Tim Gabe, *The Only Formula Behind Truly Great Apps*.
- V7 `icRjQePEa_A` — Enrico Tartarotti, *Behind The Scenes Of Linear's INSANE Design*.
- V8 `doiaMtD80p8` — Tim Gabe, *What Founders Can Learn From Apple's Design Domination*.
- V9 `AnL49w4yIOw` — Tim Gabe, *How Addictive Apps Are Made*.

---

*End of document. Research record for the Aswattha design knowledge base; the research pass modified no app code.*
