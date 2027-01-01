# Research record — how the design changed, and what corrected it

The chronological record of every research pass behind this knowledge base: what it looked at, what it changed in the design, and the corrections that followed. Dates are 2026. For the full claim trace see `docs/research/studies-deep-dive.md`; for the registry see `sources.md`; for each source in depth see `docs/analyses/`.

---

## 1. RYZHE brand passes (the `ryzhe.me` layer)

| Pass | What it did | What changed in the design |
| --- | --- | --- |
| **Brand study** | Positioning, the two-layer identity (RYZHE / Rishi Patel), the tagline chosen from eight candidates | "A personal intellectual and creative home, with the professional portfolio integrated into it"; evidence-first (status marks, levels by use, empty slots honest); the antithesis ban in copy |
| **Corpus study** (Rauno, Emil, Paco, Brian Lovin, the best personal sites) | Measured patterns, not a mood board | the hero is a sentence not a slogan; a type scale you can count on one hand; measure in em; two or three values plus one accent; motion as a ladder with named rungs |
| **Motion study** (mannan.io) | What makes a site feel like one continuous object | native scroll, one rAF dirty-flag writer, the fixed dithered field, reveals fail open, one entrance per view, idle = zero frames |
| **Material study** (eight hardware photographs) | The recess-vs-elevation read | the metal layer (`.hw-panel`, `.hw-well`, `.hw-key`, `.hw-grille`, `.hw-led`, `.hw-dial`, `.hw-slot`); metal only for controls; no colour added, only light and shade |
| **Copy pass** | Rishi's complaint: "cocky… 'this is not this, it's that'… robotic" | the voice rule (state what a thing is, positively, once); the stranger test; concrete over abstract; straight quotes |
| **Token and contrast pass** | A closed token set (twelve slots per theme) + seven page hues and seven plate inks, each measured | `check:contrast` walks every hue in both themes; the paper accent is darker than the dark accent (`#4A3D8F` vs `#8A7CD8`); page colour arrives only through the API |
| **Chrome ban** | Every structural mark audited | eyebrow labels, middle-dot meta strings, figure numbers, index numbers on non-sequences, arrow glyphs, mono uppercase labels, traffic-light status — deleted; "delete the mark. If nothing is lost, it was decoration" |
| **Design decisions (ADRs 0001–0007)** | Recorded the reasoning | see `decisions.md` |

---

## 2. Aswattha passes (the product layer)

| Pass | What it looked at | What changed in the design |
| --- | --- | --- |
| **Framework pass** | The app's purpose, the graph, blocks, the Canopy metaphor, the Charm wheel | the graph is the backbone; block kinds; the Canopy as the tree (sources at the roots, trunk of core ideas, branches by subject, outputs as leaves); 12-hue data palette; the design laws from Rishi |
| **UI pass / design rev 3** | The desktop shell, Basteleur, liquid glass, the stream editor, Settings | the shell (42 px title bar, 28 px status bar, 240 px sidebar, 300 px rail); Basteleur display + glass chrome + the Canopy; one accent (indigo) with role hues semantic only |
| **Coherence pass (Eden study + 17-screen audit)** | Eden's craft; the built app at 1440×900 and 1180×760 | the two governing rules: **zero-documentation comprehension** and **zero logistics**; the shared system (one type scale, one radius scale, one spacing scale, one easing); the neglected states; the "solid product" checklist; the first-run win; Home opens on the focused thinkbar |
| **Habit & delight pass (Apple HIG floor + habit literature)** | The two HIG skills; Hook, Octalysis, flow, juice, resurfacing, streaks vs mastery, dark patterns | 12 platform-agnostic laws; the Tauri vocabulary translation; the habit model Notice → Capture → Connect → Crystallise → Return; the delight catalogue; the dark-pattern hard lines and the seven-question ethics test; the six-step framework (ethical version); the habit/delight checklist |
| **Polish pass (HIG + the best desktop apps)** | 60+ app exemplars; Apple's eight principles; premium-app psychology | the twelve polish laws; the ranked checklist (foundations, controls, interaction, writing, desktop conventions); the screen-by-screen five-second tests; the measured baseline and targets; service recovery; the neglected states as the premium surface |
| **Slop test pass** | 15 rendered screen passes at 1440×900; computed styles; contrast; focus; targets; type; spacing | the taxonomy (`slop.md`); the 19 machine tells + 12 human tells + 7 floors; the scorecard; the measured baseline (230 contrast failures, 70–85% Inter, 35–52 glowing elements per screen, 9–14 type sizes per screen) and the fix order; the worst design principles ranked |
| **Block-forms pass** | The stream editor's blocks, links, sources, relations | the eleven block forms (Claim, Question, Definition, Evidence, Contrast, Fleeting, Aside, Step, Branch, Plain, Heading); flow connectors and margin chips; the kind picker and composer with inference; the source reader in real formats (PDF/EPUB/image/audio) with locators and dynamic annotations; the relations strip and one-motion relate flow; the local graph |
| **Colour pass (Onyx / Ink / paper)** | Rishi: "the grey font colour at places really looks nasty… keep it black rather than purply… a few hue accents… light mode off-whitish or slightly paper like… it should feel rich" | **Onyx** true black (`#050505`/`#0b0b0b`/`#121212`) default; **Ink** soft charcoal (`#0f0f0e`/`#151514`/`#1c1c1a`) option; **warm paper** day (`#f5f1e8`/`#f8f5ee`/`#fffdf8`); warm-neutral inks; six hue accents (indigo, sky, violet, amber, emerald, rose); role hues semantic only; the aurora wash deleted; 97+ coloured glow shadows stripped from chrome; `prefers-contrast: more` and `prefers-reduced-transparency`; 0 contrast failures across 12 night+day passes |
| **Type pass (Figtree + Source Serif 4)** | The "addictive." title card and the type specimen | Inter removed (it was 70–85% of text); **Figtree** (heavy grotesque, 300–900) for interface chrome and display headings (900 display, 700 headings); **Source Serif 4** (200–900, opsz 8–60) for reading and writing (note body 16/1.6, reader 20 px, document headings 700 zero tracking, history, publish preview, lexicon glosses, board cards); Basteleur for wordmark, poster moments and blockquotes; JetBrains Mono for instruments; one 8-token scale (display 40 / title 28 / heading 20 / body 16 / small 14 / meta 12 / label 11.5 / mono 12); tracking derived from the size token; min 11.5 px |
| **Relations pass** | The living relations strip, the relate popover, inline shorthand, graph colours | relations as chips with verb + target; one-motion add flow (search field + seven verb chips + Enter); inline shorthand (`contradicts [[X]]`); relation-coloured graph edges |
| **Library pass (BookOrbit + Calibre)** | The library model | on-disk `Library/` + `metadata.db` index; EPUB/PDF import; covers; status/progress/highlights; files readable without the app |
| **Note-app teardowns (Obsidian, AFFiNE, Anytype)** | The three benchmarks | plain-Markdown vault + wikilinks + frontmatter; backlinks by id; search operators; daily notes as a view; the edgeless model (one block tree, two renderers); the typed object model (objects + properties + views + queries); the agent surface (CLI + local HTTP + MCP) |
| **Studies deep dive (the nine videos + HIG skills)** | Every claim in the nine videos traced to primary sources; the two HIG skills audited principle by principle | the executive verdict; the 10 findings that shape the design; the 5 claims we will not build on; the replication ledger; 35 counter-examples; the 10 corrections below |

---

## 3. The ten corrections (from the studies deep dive)

These are the claims the earlier research passes took at face value from the videos, and what the primary sources actually say. Every one of them changed something in this repository.

| # | The claim as the videos told it | What the evidence actually says | What changed here |
| --- | --- | --- | --- |
| 1 | "An Apple Watch drove a **49.5% behaviour change** in 160,000 people purely through **completion drive**" | Nazaret & Sapiro 2022 (76 B minutes, >160k AHMS subjects): the 49.5% is the effect of a **standing reminder nudge**; ring-closers respond more (correlational); the 48% sleep figure is a separate observational association | completion cues only for real, person-chosen goals; never call it "completion drive"; no "close your rings" pressure (`checklists/habit-delight.md`) |
| 2 | "The Habitica study found **100% of participants** experienced counterproductive effects" | Diefenbach & Müssig 2019: an IPA of **one** user (seven themes) + a field study of **45** users over two weeks; no "100%" statistic | the warning stands (a game layer can become the work); the statistic is struck from every checklist; "no layered gamification that competes with the task" |
| 3 | "**Zeigarnik**: unfinished tasks are remembered better" — used to justify unfinished-thread prompts | Ghibellini & Meier 2025 meta-analysis: **no memory advantage** for unfinished tasks; a general tendency to resume (Ovsiankina) remains; Wendsche et al. 2026: unfinished tasks intrude on off-job thoughts | Zeigarnik uses reworded around **resumption and intrusion**: unfinished threads as resumption cues ("where you left off", "3 threads open — close one or park it"), never as memory or anxiety claims |
| 4 | "**Loss aversion** λ = 2.25 — make them very aware they can lose it" | Tversky & Kahneman 1992 λ = 2.25; **Walasek, Mullett & Stewart 2024 meta-analysis: λ = 1.31 [1.10, 1.53]**, much data poor quality | loss aversion is smaller than claimed and is never used to manufacture loss; ownership + one-click export is the honest piggy bank; the numbers in the habit checklist use λ = 1.31 |
| 5 | "The **service recovery paradox**: a well-repaired failure wins loyalty" | de Matos, Henrique & Rossi 2007 meta-analysis: positive on **satisfaction**, **not** on repurchase, word-of-mouth or image; holds only under specific conditions (McCollough et al. 2000) | recovery is designed for the person's satisfaction (text kept, specific next step, undo), never as a growth hack; copy says "satisfaction only" |
| 6 | "**5 users find 85%** of problems" | Nielsen & Landauer 1993 / Virzi 1992; **Faulkner 2003**: ~85% on average but huge variance (some 5-user groups ~55%); **Hwang & Salvendy 2010: 10±2** for 80% | the usability protocol says **5–10 people per round**, silently, on the real task; 5 is an average, not a law |
| 7 | "Duolingo lowered the streak bar and **retention went up 3.3%**" | Duolingo's own A/B test: **+3.3% relative Day-14 retention** (+1% DAU, +10.5% on-streak learners in 20 days) — a company-run relative lift, not retention overall | the principle (any small act counts) is kept; the number is quoted as a relative D14 lift; no streak cliff |
| 8 | The **unverified cluster**: York 2009 navigation study; Peloton "15%"; "23% vs 86%" organ donation; Lindgaard "50 ms trust decision"; "faster horses" | York 2009 not located (use change blindness instead); Peloton 15% not located; Johnson & Goldstein 2003 online: **42% vs 82% vs 79%** (country rates confounded, Rithalia 2009); Lindgaard 2006 measured **visual appeal**, not trust (Willis & Todorov 2006: 100 ms face judgements); "faster horses" has no documented source | none of these are cited anywhere in this repository; the accurate versions replace them (change blindness, defaults experiment, visual appeal, lead-user research) |
| 9 | The videos' "addictive design" playbook | **EU Digital Fairness Act proposal COM(2026) 1100 final (11 Nov 2026)** names infinite scroll, autoplay, loot boxes, streaks, variable rewards, engagement-optimised recommenders and re-engagement push notifications as "addictive design" | the strongest external support for the dark-pattern hard lines; the hard refusals are a ship-blocker; the floor is the regulation, not just our taste |
| 10 | "Apple's HIG is the science of design" | The two HIG skills are **Apple's conventions**, curated well (the `tokens.md` source-class system is good evidence hygiene); they rarely cite studies | the evidence-backed floor is kept (contrast, hit sizes, legibility, motion brevity/reduced motion, loading/feedback, accessibility, undo/error recovery, plain writing, consistency); **Apple chrome is dropped** (SF, tab bars, sheets, Dynamic Island, rating prompts); **folklore is dropped** (golden ratio, three-tap rule, 7±2 as a menu limit, 5 users as a law) |

---

## 4. What each correction changed, file by file

- `references/checklists/habit-delight.md` — the five claims not to build on, the no-PBL rule, the dark-pattern ship-blockers, the seven-question ethics test, the point-of-view/consistency/execution scorecard.
- `references/checklists/polish.md` — service recovery framed as satisfaction-only; the neglected states as the premium surface; the 5–10 user protocol.
- `references/checklists/slop-test.md` — the floors, the 19 machine tells, the 12 human tells, the HIG checklist, the release record.
- `references/checklists/coherence.md` — the two governing rules, the six five-second tests, the solid-product checklist.
- `references/colour.md`, `type.md`, `spacing-radius.md`, `shapes.md`, `motion.md`, `material.md`, `components.md`, `voice.md` — the design system as shipped after the colour, type, block-forms and relations passes.
- `references/slop.md`, `anti-patterns.md` — the taxonomy and the refusals.
- `references/sources.md` — the registry with the grades; `docs/analyses/` — one analysis per source; `docs/research/studies-deep-dive.md` — the full trace and bibliography.
- `references/counter-examples.md` — 35+ "don't → do" pairs with the images.
