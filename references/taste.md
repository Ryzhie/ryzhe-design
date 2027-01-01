# Taste

The direction, the laws and the principles. Read this before touching any surface; everything else in the repository is the detail behind one of these lines.

## The direction in one page

**One system, two products, one person.** RYZHE is paper and ink, a closed token set, seven page hues and seven plate inks, dither and halftone, metal controls where a hand meets a device. Aswattha is a thinking tool for a student: a true-black night (Onyx default, Ink option), a warm-paper day, one hue accent and a small set of semantic hues, Basteleur wordmark/poster over Figtree chrome and Source Serif 4 reading text, a squircle radius scale, glass only on the functional layer, and the Canopy graph as the one place where light is allowed to bloom.

**The look should be recognisable with the wordmark covered.** Show a screenshot of any core screen with the name hidden: the type, the palette, the block forms, the Canopy, the corner shape and the quiet chrome should still say whose product it is. If it could be any AI-built notes app, it fails the swap test.

**The feel is calm, lucid, quietly alive** — a garden at dusk, not a casino. One loud thing per screen; the rest quiet. Motion answers the hand; it never performs. Feedback is information first. Delight is the sum of the care in the small things, not an animation added on top.

**What is refused.** The AI-default look (Inter, indigo-to-violet washes, glowing dots, 8–10px tracked uppercase labels, pill everything, gradient text, emoji icons, greeting headlines, stat-card rows, jargon and explanatory paragraphs doing the design's job). The manipulation layer (points, badges, leaderboards, streak-loss threats, variable-ratio rewards, infinite scroll, autoplay, guilt copy, fake urgency, roach motels, loss-framed lock-in). Both lists are ship-blockers.

## Aswattha's seven design laws

Rishi's words; each law has a way to test it.

### 1. Natural use, zero logistics

> "Optimise this app such that it's intuitive and such that the person using this doesn't have to be stuck with the management for the logistics of how this entire thing works, and instead just use it naturally and let the work that they want to get using."

The app does the management — types, states, relations, tags, organisation, formatting. The person thinks and works. Never make the user classify, pick from a form, or read docs to use a feature: infer, suggest, give a one-tap override.

**The inference contract.** (a) Infer from content, not from questions: state from edit history and links; tags from the note's own words; kind from the file or URL; title from the first sentence; relations from `[[wikilinks]]` and typed bonds; shelf/region from topic. (b) Show the inference as a fact, quietly (`auto` micro-suffix, dashed tag). (c) One tap to override; choosing pins it. (d) Never ask twice. (e) Advanced controls are demoted, not deleted.

**Test.** A new person adds a source, writes a note, links two notes, changes a state — without being taught or asked to fill a field. Every inferred value is visible and one tap from being changed.

### 2. Zero-documentation comprehension

> "We don't and shouldn't have to read the documentation before knowing what the entire thing is about — any layman can understand and see what it is about just by looking at it."

No explanatory paragraphs doing the design's work, no cryptic letter chips, no jargon labels. Complex is fine; unexplained is not. Everything is connected and visibly so.

**The six five-second tests** (run on every screenshot): Where am I? What is the one thing to do here? What are the things on screen? What state is each thing in? What happens if I click? Do I need a manual?

**Test.** Delete every sentence that explains a concept; the screen still makes sense. Rename in plain words, show it visually, or move it to a tooltip.

### 3. The graph is the backbone

> "We do not rely on folders for organisation... the graph is the backbone of this entire project."

Everything is findable through the graph; every screen routes back to it; the Canopy is the Aswattha tree (sources at the roots, trunk of core ideas, branches by subject, sub-branches cross-linking, outputs as leaves) and grows with the vault. A note has the local graph at its side (neighbours and the branches off them).

**Test.** From any note, "what links here and what is two hops away?" is answerable in two clicks. Folders are an import/export detail, never the primary way to find something.

### 4. Small things make a huge difference

> "It's these small small things which make a huge difference."

Optical alignment, 1px, hierarchy, the brand lockup, colour, the feel of the text. Check them with measurements and zoomed crops — never by eye alone.

**Test.** A zoomed 4× crop of the lockup, an icon-label pair and a card edge; the mark's ink centre sits on the text's optical centre (0 or −0.5px at 1440/1180), not the box centre.

### 5. It's an app, not a web page

No webview zoom of the chrome, no selecting UI chrome, no browser artefacts (no native dialogs, no blue selection on chrome, no default scrollbars on chrome). Only the app-level content zoom scales content surfaces.

**Test.** Ctrl+plus/scroll zooms content surfaces only; the title bar, sidebar and status bar keep their size; dragging across chrome selects nothing.

### 6. Feel solid

> "Feel solid. Fast and quiet."

No re-render storms, no hidden animation loops, no font FOIT, no glitchy state. Measure before and after.

**Test.** Idle = zero rAF frames and zero running CSS animations; first paint is the shell in its final layout; no `font-display: block`; a 100 ms action responds in under 100 ms; no layout shift on entrance.

### 7. Block forms and flow

> "Block kinds have their own visual forms... blocks show what they connect to... sources show in their real format."

A Question reads as a question, a Contrast opposes something visibly, Evidence quotes evidence; blocks show what they connect to with visible threads (connectors and margin chips); sources show in their real format (PDF pages, EPUB, image plate, audio waveform) with dynamic annotations, never a raw `.md` dump.

**Test.** A layman can tell a Claim from a Question from a Contrast from Evidence by shape alone; every block's connections are visible without hovering; a PDF opens as a page, not as extracted text.

## The laws distilled from the research

These are the portable ones — true for any product, and each one backed by the evidence recorded in `references/sources.md` and `docs/research/studies-deep-dive.md`.

| Law | What it means | Where it comes from |
| --- | --- | --- |
| **Useful over pretty** | Build the core before polishing any screen; every illustration, transition and animation must answer "what does it do for the user?" If nothing, keep it only for the love of craft — and know that is what you are doing. | 6,390 low-star reviews of 20 apps: functional error 26.7%, feature requests 15.1%, crashes 10.5%; interface design 3.4% (Khalid et al. 2015). |
| **One thing unique** | One signature element per surface, used consistently; everything else uses what people already know. If every screen is special, nothing is. | Von Restorff (1933) isolation effect; Hunt (1995): distinctiveness works against a uniform context. |
| **Highlight one thing at a time** | One primary action and one loud element per screen. If you want to highlight more than two things, you do not yet know what matters. | Treisman & Gelade (1980) feature search; attention and interruption cost (Mark 2005/2008). |
| **Trust numbers over opinions** | Measure contrast, sizes, timings, hit areas, focus stops, fit; test with real people; put receipts in the report. Opinions generate ideas; numbers decide. | The Obama campaign A/B test (photo 11.6% vs video 8.26% sign-up) is real; the "$60M" is an estimate; A/B has limits (Kohavi et al. 2020). |
| **Watch real people use it** | Five to ten people per round, silent, non-leading; any hesitation over two seconds is a finding, not a user error. | Nielsen & Landauer (1993); Virzi (1992); Faulkner (2003) — 5 finds ~85% on average with huge variance; 10±2 for 80% (Hwang & Salvendy 2010). |
| **Make a lot of bad designs** | Three to five cheap directions in parallel before committing; iterate in a prototype, not in the app. | Dow et al. (2010) parallel prototyping; Jansson & Smith (1991) design fixation. |
| **One system, not five stitched** | One type scale, one spacing scale, one shape scale, one focus rule, one button family. A Frankenstein of good parts is worse than a consistent whole. | Processing fluency (Reber et al. 2004); transfer of learning (Thorndike 1901); Nielsen heuristic #4. |
| **Point of view · consistency · execution** | Score every screen 1–5 on each: does it stand for something? does it hold together as one system? is there real product craft? 15/15 is the bar; a 4/15 Frankenstein is worse than an 8/15 clean app. | "The Only Formula Behind Truly Great Apps" (Tim Gabe, 2026); Kano (1984); the craft literature. |
| **Delight is not decoration** | Feedback is information first; motion explains change; the quiet baseline is what lets one moment land. | Apple HIG `design-principles.md › Delight`; "Juice it or lose it" (Jonasson & Purho 2012). |
| **The neglected states are the premium surface** | Loading, empty, zero results, slow, offline, error, long content, undo — designed as carefully as the success screens, with the same components. | Design theater (Imteyaz et al. 2026: >25% of AI design rationales never reach the interface); Khalid et al. (2015); de Matos et al. (2007). |
| **The default is the design** | Reduce the first decision to one; every choice has a user-serving default, visible and overridable; advanced options are progressive disclosure. | Johnson & Goldstein (2003); Madrian & Shea (2001); the paved-path principle. |
| **If it would make the person feel used, it does not ship** | The dark-pattern line: no points, badges, leaderboards, streak-loss threats, variable rewards, infinite scroll, autoplay, guilt copy, fake urgency, roach motels, loss-framed lock-in. | Deci et al. (1999); Ferster & Skinner (1957); Mathur et al. (2019); Di Geronimo et al. (2020); EU Digital Fairness Act proposal COM(2026) 1100. |

## The twelve platform-agnostic laws

Distilled from Apple's HIG (via the two HIG skills) and the industry evidence; the first filter for any screen. A screen that breaks a law has a bigger problem than any single checklist item.

| # | Law | The question |
| --- | --- | --- |
| 1 | **One job per screen** | What is this screen for, and does every element serve it? |
| 2 | **Everything is reversible and escapable** | Can people undo it, back out of it, and recover from a mistake? |
| 3 | **Familiar controls carry the work; identity lives in the content** | Do controls behave like every other desktop app, with Aswattha's character in type, colour, graph and voice? |
| 4 | **Hierarchy is built from size, weight, space and colour** | Are there three clear levels on screen, and is the most important thing first? |
| 5 | **Legible before beautiful** | Is every word readable at its size, weight and contrast — and at the largest text scale? |
| 6 | **Colour is semantic; contrast is a number** | Does one colour mean one thing, in both themes, and does every text pair clear 4.5:1? |
| 7 | **Material marks the functional layer, never the content** | Is glass on the chrome that floats over content, and is the content itself solid? |
| 8 | **Every input works; nothing is hover-only or colour-only** | Can a keyboard-only person do everything? Is every state also said in words or shape? |
| 9 | **Motion is purposeful, brief, cancellable, rare on frequent actions** | Does this animation explain something, and is it gone under reduced motion? |
| 10 | **Feedback lives in the interface, not in dialogs** | Is status next to the thing it describes, and are alerts kept for the critical and actionable? |
| 11 | **Words are interface** | Does every label say what happens, and does every error say how to fix it? |
| 12 | **Craft is measurable and is a daily choice** | Alignment, optical centring, 1px, rhythm, restraint — is it finished, and was it fixed in this cycle? |

## Apple's eight principles as review questions

Apple reintroduced eight principles in June 2026. Use them as the first filter, then translate to the app's own vocabulary — never copy Apple chrome.

| Principle | The question | What it means in Aswattha (Tauri desktop) |
| --- | --- | --- |
| **Purpose** | What is this screen for, and does the design serve it? | Every screen serves thinking: capture, connect, read, tend. If an element serves the system's bookkeeping, cut or infer it. |
| **Agency** | Can people explore, skip, and recover from mistakes? | Undo/restore, non-modal editing, never trap in a wizard, easy exit from every flow, back/forward. |
| **Responsibility** | Are permissions, data use and intent transparent? | Local-first: say it plainly; no telemetry; no network without asking; no dark patterns. |
| **Familiarity** | Do patterns match the platform and stay consistent? | Desktop conventions: menu bar / command menu, shortcuts, right-click, window controls, selectable content, hover + pointer feedback. |
| **Flexibility** | Does it work across sizes, inputs, text sizes and abilities? | Resizable windows down to 1100×700; keyboard-only; content zoom 80–150%; reduced motion/contrast/transparency; light + dark. |
| **Simplicity** | Has every element earned its place? | One primary action per view; plain labels; no paragraph doing design's job; progressive disclosure over density. |
| **Craft** | Spacing, alignment, wording, animation: is it finished? | The 1px pass, optical alignment, one radius/type/spacing scale, no focus mutation, no raw syntax, real covers. |
| **Delight** | Is there a feeling here, and is it the right one? | The Canopy is the delight; Basteleur and the note voice are the character. Don't add a second glow language to chrome. |

## The review lenses

Run in order; tag every finding Critical / High / Medium / Low and state numbers, not adjectives ("12 px `--faint` `#8b91a8` on `#10111b` = 5.9:1", not "a bit dim").

1. **Accessibility** — contrast 4.5:1 both themes, type floor, focus visible on every stop and never changing shape, keyboard path for everything, hit targets, reduced motion/transparency/contrast, nothing colour-only.
2. **Desktop conventions** — one command menu / palette, standard shortcuts, context menus, nothing hover-only, window chrome, no browser artefacts, cursor conventions, tooltips.
3. **Visual design and craft** — two-layer material, one loud thing, hierarchy in five seconds, one type/spacing/shape scale, optical alignment, icon grammar, the swap test.
4. **Interaction** — undo coverage, confirm only for irreversible loss, optimistic feedback under 100 ms, designed loading/empty/error/offline/long-text states, service recovery, no dead ends.
5. **Content and writing** — verb labels, sentence case, plain words, no jargon, no explanatory paragraphs, errors say what to do, real content (no placeholder or demo-syntax text).

Then the **craft lens**: Does it have a point of view? Is it a template? Does the typography carry personality? Does structure encode information? Is boldness spent in one place? What can be removed without loss?

## The premium bar (why "good" is not "premium")

From "The Psychology of Premium Apps" (Tim Gabe) and the deep dive that traces it:

- **The commodity ceiling.** AI has raised the floor: anyone can get a decent-looking screen in a day. Looks get you picked; evidence of a good product gets you called premium. What a tool learns, every competitor gets the same day — so the moat is thinking through every state for your users.
- **Design theater.** A 2026 benchmark of five generative-UI tools found over a quarter of the stated design rationales never reached the interface (34% for functional requirements) — the skipped parts were showing what the system is doing, undo, and error recovery. Walk the core flow and make sure the person always knows what just happened, can take it back, and knows what to do next.
- **Cohesive experiences.** People see screen 80 next to screen 1. One pattern per state, one word per thing, one control behaviour, one visual grammar, navigation that never moves. Spend an hour using the product like a real user and log every spot where it stops feeling like the same product. (The 2009 York nav-shift study often cited here was not located in the deep dive — use change-blindness and overconfidence evidence instead.)
- **Service recovery.** A well-handled failure can leave people as satisfied as before — on satisfaction, not repurchase (de Matos et al. 2007 meta-analysis). Break it on purpose: turn off the network mid-write, move a PDF, empty every list, fail a publish. Design those states as carefully as the success screens. The error-copy formula: **what happened · what it means for your work · one tap to fix it**.

## The scorecard

Use this on every screen and every prototype; record the numbers in the report.

| Dimension | 1 | 3 | 5 |
| --- | --- | --- | --- |
| **Point of view** | No decisions; looks like a dozen other apps | Leaning somewhere, not differentiating | You can name the one thing this screen would be remembered by; the swap test fails |
| **Consistency** | Five apps stitched; components, spacing, type drift | Mostly one system with a few seams | One system: one type/spacing/shape scale, one shell, one button family, one state per pattern |
| **Execution** | No product craft; generic defaults | Clean but basic patterns | Real craft: the neglected states, the measured 1px, the inference, the recovery, the one beat |

A clean 5/15 is AI slop; an 8/15 has vocabulary but no taste; a 4/15 Frankenstein is worse than both; 15/15 is the bar. Score honestly and fix the lowest dimension first.

## The weekly craft loop

- **One named quality fix per week**, shipped with a before/after measurement (contrast, 1px, timing, copy) — the Linear practice; over a year that is fifty visible improvements.
- **Run the slop test and the audit scripts on the built app**, not the prototype; attach the JSON.
- **Five to ten real people per round**, silent script, 5 tasks, note time, misclicks and any pause over two seconds.
- **Three to five cheap directions in parallel** before building a new screen.
- **Keep the receipts**: numbers, screenshots, zoomed crops, before/after.

## Where the laws came from

| Source | What it gave |
| --- | --- |
| Rishi's design laws (zero-docs, zero-logistics, graph, small things, app-not-web, solid, block forms) | The seven laws and the whole direction |
| "6 Years of Brutally Honest App Design Advice" (App Breakdown) | Useful over pretty; one thing unique; highlight one thing at a time; trust numbers; watch real people; make a lot of bad designs |
| "The Psychology of Premium Apps" (Tim Gabe) | Commodity ceiling; design theater; cohesion; service recovery |
| "How Top 1% Apps Earn Your Second Visit" (Tim Gabe) | Find the moment users already show up on their own and build the second-visit ritual around it |
| "I Studied 500+ Gamified Apps" (Tim Gabe) | PBL fallacy; streak trap; S-curve; completion cues; competence over badges |
| "The Only Formula Behind Truly Great Apps" (Tim Gabe) | Four levels; point of view / consistency / execution; the Frankenstein stage |
| "How Addictive Apps Are Made" (Tim Gabe) | Experience foundation; interface boosting (first impressions); emotional design integration — without the abuse layer |
| "How to design an app SO addictive people can't stop using it" (App Breakdown) | The six-step framework — the first three steps taken, the last three inverted or refused |
| "What Founders Can Learn From Apple's Design Domination" (Tim Gabe) | Rubber-band physics, gesture physics, subconscious cues, micro feedback, squircle math; drop the folklore (golden ratio, three-tap) |
| "Behind The Scenes Of Linear's INSANE Design" (Enrico Tartarotti) | Opinion over requests; tooltip timing; hover intent; menus animate from the trigger; pre-focused menus; weekly quality sessions; time budgets |
| The two Apple HIG skills | The 8 principles, the 12 laws, accessibility floor, desktop conventions, glass two-layer rule — conventions, not evidence; drop Apple chrome |
| Eden, Obsidian, AFFiNE, Anytype, BookOrbit, Calibre, ZettelFlow | What to take and what to reject in the product itself (see `docs/analyses/`) |
| The studies deep dive | Evidence grades and corrections: what is solid, what is weaker, what is folklore, what is refused |
