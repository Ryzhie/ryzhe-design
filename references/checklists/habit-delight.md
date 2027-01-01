# Aswattha — habit, engagement and delight without dark patterns

**Research pass:** 2026-12-31 · **Scope:** research + checklist; no app code changed.
**Inputs:** the two Apple/HIG skills cloned on the build machine (`the apple-design-skill clone/` — `SKILL.md`, `references/{cross-platform,tokens,web-build,code-audit}.md`, `references/hig/*`; `the HIGAgentSkills clone/` — `SKILL.md` + `distilled/*`), the Aswattha codebase at `73ab8f1` (`apps/desktop/src/screens/{Home,Think,Practice,Cultivate,History}.tsx`, `crates/aswattha-app/src/{home,thoughts}.rs`, `src-tauri/`), `plans/aswattha-coherence.md` (an earlier pass / the coherence pass), and the habit / motivation / game-feel / flow / resurfacing / dark-pattern literature cited at the end (§12).
**Companion:** `plans/aswattha-fantastic-checklist.md` — the same rules as a one-page review checklist for implementation threads and reviewers.

---

## 0. The thesis in one page

1. **Aswattha is a thinking tool, not a feed.** The habit to design is not "open the app more"; it is *"when a thought occurs, it lands in Aswattha; when a thread is half-formed, Aswattha is where you go back to it."* The reward is the work itself: a connection you did not see, a note that grew, a word you now own, a question still open.
2. **Compelling ≠ compulsive.** "Addictive without dark patterns" means the meaningful loop is so frictionless and so visibly rewarding that returning feels like the obvious thing to do. It never means exploiting loss aversion, variable rewards, guilt, urgency or confusion. The moment a mechanic would make the person feel tricked, trapped or anxious, it is out — even if it "works".
3. **The ethical test is control.** Eyal's Manipulation Matrix asks two questions — would I use this myself, and does it materially improve the user's life? Only the *Facilitator* quadrant is acceptable ([nirandfar.com](https://www.nirandfar.com/the-art-of-manipulation/)). Chou's Octalysis calls meaning, accomplishment and empowerment **white hat** (people feel great about themselves) and scarcity, unpredictability and loss/avoidance **black hat** (urgency and obsession, then anxiety); "the ethical line is whether the user feels in control" ([yukaichou.com](https://yukaichou.com/gamification-study/white-hat-vs-black-hat-gamification/)). Aswattha lives on white hat drives; black-hat mechanics are not used as retention pressure.
4. **Motivation science says the same thing.** Self-Determination Theory: autonomy, competence, relatedness are the nutriments of volitional engagement ([selfdeterminationtheory.org](https://selfdeterminationtheory.org/the-theory/)). Habits form by repetition in a stable context, not by motivation spikes; median 66 days, range 18–254, and missing one day "did not materially affect the habit formation process" (Lally et al. 2010). Behaviour happens when motivation, ability and a prompt converge (Fogg, B=MAP). So: make the smallest act tiny, put the prompt where the thought happens, make the reward immediate and real, and never punish a missed day.
5. **The progress principle is the single biggest lever.** Across 238 knowledge workers' diaries, visible progress in meaningful work — small wins — was the strongest driver of positive inner work life (Amabile & Kramer, *The Power of Small Wins*). Aswattha already has the raw material: notes advancing state, links forming, the graph growing, the lexicon ladder moving. Every session should end with *something visibly changed*.
6. **Apple's craft floor is the price of entry.** Delight is "the sum of the consideration that you put into your product" and Apple warns: "Don't mistake delight for decoration" (`design-principles.md › Delight`). A blank screen, a 10px grey label at 3.6:1, a text-only "loading…", a jump-cut modal, or a hover-only control destroys more delight than any animation adds. Section 1 extracts the platform-agnostic principles from both skills and translates them to this Tauri desktop app.
7. **The emotion Aswattha should evoke is calm, lucid, quietly alive** — a garden at dusk, not a casino. Apple's first Delight instruction is "identify the emotion you want to inspire" (`design-principles.md › Delight`). Every delight moment in §5 is checked against that emotion and against the dark-pattern red lines in §6.
8. **"Juice" and flow are the same instruction from two directions.** Game feel says: respond in under 100 ms, layer two agreeing channels, make feedback information first, scale it with importance, and keep a quiet baseline so the big moment lands (*Juice it or lose it*, 2012; game-juice P-01/P-10/P-11/P-12/P-19). Flow says: clear goals, immediate feedback, challenge matched to skill, deep concentration, control (Csikszentmihalyi). Together: tiny, immediate, proportional feedback on the person's own material; rare in-world celebrations; and fierce protection of concentration — average attention on a screen is ~47 s and it takes ~23 min to resume an interrupted task (Mark 2023; Mark et al. 2008).
9. **The best resurfacing products do the same three things** — Readwise Daily Review, Day One's "On This Day", Roam's daily notes: they bring back *the person's own material*, let the person tune or dismiss it, and frame it as a gift, never a debt. Anki shows the failure mode: a due count that only punishes and no visible accumulation (GitHub issue #4085; people backdating the clock to keep a number alive). Aswattha takes the first three and refuses the fourth.

---

## 1. The Apple/HIG craft floor, extracted and translated to Tauri

> **Sibling overlap:** the polish research pass (an earlier pass) delivered the canonical Apple-derived polish checklist (`plans/aswattha-polish-checklist.md` + `handoffs/the polish research pass/`) covering the five review lenses, materials, desktop conventions and a measured audit of the app. This section is the habit-angle digest of the same two sources and defers to the polish research pass for the full craft audit; what is new here is the translation of the habit-adjacent HIG pages (§1.4: feedback, motion/haptics, onboarding, loading, progress, launching, undo, notifications) and everything from §2 onward (engagement mechanics, game feel, flow, resurfacing, dark-pattern line, feature priorities).

The two skills agree on the foundations (Apple's eight principles, `design-principles.md`; the HIG foundations `accessibility`, `color`, `layout`, `typography`, `motion`, `materials`, `writing`; and the review lenses in `apple-design-skill/SKILL.md`). They apply to Tauri/Electron as *principles*, not as Apple chrome: "never water down the principle" (`SKILL.md`), and `cross-platform.md` supplies the vocabulary.

### 1.1 Twelve platform-agnostic laws

| # | Law | HIG source (cite file › heading) | What it means in Aswattha (Tauri) |
|---|---|---|---|
| L1 | **One job per screen; hierarchy before decoration** | `design-principles.md › Simplicity` ("Establish hierarchy"); `layout.md › Visual hierarchy` | One page title, one primary action, progressive disclosure. The coherence plan's G7/G4 fixes (type scale, button soup) are this law. |
| L2 | **Agency and forgiveness** | `design-principles.md › Agency` ("Help people recover from mistakes"); `undo-and-redo.md › Best practices` | Free navigation (an earlier pass Back/Forward), skip/escape any guided flow, undo multiple steps, say what will be undone ("Undo Typing"), show the result of an undo. Destructive actions warn + Cancel; everything undoable does not. |
| L3 | **Familiarity and consistency** | `design-principles.md › Familiarity`; `color.md › Best practices` | One colour = one meaning across light/dark; same component behaves the same everywhere; standard desktop shortcuts (Ctrl+Z/Y, Ctrl+K, Ctrl+,); right-click context menus; native app menu with every command (`cross-platform.md › Conventions to check`). |
| L4 | **Feedback matched to significance** | `feedback.md › Best practices`; `design-principles.md › Familiarity` ("Provide clear feedback") | Status inline next to the thing; alerts only for critical, actionable, irreversible; confirm only significant completions; explain failed commands; "don't warn when data loss is the expected result". |
| L5 | **Motion and haptics: brief, causal, optional** | `motion.md › Best practices`, `› Providing feedback`; `playing-haptics.md › Best practices` | Motion brief and precise, never the only carrier of meaning, not on frequent interactions (typing, hover, scroll), cancellable, reduced-motion respected. Desktop haptics: Linux has none — translate to a 1px tactile press, optional subtle sound (off by default), never fake vibration. |
| L6 | **Onboarding through use** | `onboarding.md › Best practices`, `› Additional requests`; `offering-help.md › Best practices`, `› Creating tips` | Teach by doing, not by reading. Contextual tips at the moment of relevance (≤1–2 sentences, dismissible, never re-shown once used, ~1/day max). Postpone nonessential setup; sensible defaults; permissions asked in context. |
| L7 | **Loading and progress** | `loading.md › Best practices`, `› Showing progress`; `progress-indicators.md › Best practices` | Show something immediately (skeleton of the real shape), keep the app usable, determinate when duration is known, accurate and even, never stationary, switch indeterminate→determinate when possible, no vague "loading"/"authenticating", consistent location, Cancel/Pause when safe. |
| L8 | **Launch fast; resume where they left off** | `launching.md › Best practices` | First screen is the product; restore tabs, scroll and active block (an earlier pass does this); no splash-as-branding, no splash text; window and first content appear as fast as possible. |
| L9 | **Write like a person; labels say what happens** | `writing.md › Best practices` | Verb labels ("Keep it", "Spend five minutes with it"); an action keeps its name through the flow; errors say what went wrong and how to fix it, without blame or "oops"; empty states invite the next action; plain words, no jargon; settings describe what *on* does. |
| L10 | **Two layers: content and function** | `materials.md › Liquid Glass`, `› Standard materials`; `liquid-glass.md › Where the material belongs`, `› Which variant`, `› Color on glass`; `color.md › Liquid Glass color` | Glass is the functional layer only (title bar, sidebar, status bar, floating popovers/palette); regular variant for anything with text; clear only over rich media with a dimmer; colour on glass only for primary action/status; never glass behind body text or as card decoration; solid fallback under reduced transparency. |
| L11 | **Accessibility is a floor, not a feature** | `accessibility.md › Vision`, `› Mobility`, `› Cognitive`; `tokens.md › Contrast, hit regions, and control sizes` | All text ≥ 4.5:1 in both themes (skill rule, stricter than Apple's 3:1 for large/bold); desktop type default 13 pt / minimum 10 pt, never light weights at small sizes; desktop controls 28×28 default / 20×20 minimum with spacing; never colour alone; keyboard-only path; reduced motion / transparency / increased contrast all have an answer. |
| L12 | **Responsibility and privacy** | `design-principles.md › Responsibility`; `onboarding.md › Additional requests` | Local-first is Aswattha's strongest trust story: say plainly "No account. Nothing leaves this computer unless you choose to sync or publish." Collect only what the work needs; never make leaving or exporting hard; notifications opt-in and honest about urgency. |

### 1.2 Craft and delight (the studio lens)

From `apple-design-skill/SKILL.md › Lens 3` and `design-principles.md › Delight`:

- **Name the one thing this design is remembered by.** Aswattha's are already chosen: the Canopy / Aswattha tree that grows, and the stream editor's block forms. Everything else stays quiet around them.
- **Structure encodes information.** Numbering, eyebrows, dividers and labels must say something true about the content — no decorative 01/02/03, no letter chips (`T C S`) doing the work of words.
- **Spend boldness in one place.** Brand colour is saved for primary actions and status; identity lives in type, colour, tone and a few defining moments (`branding` guidance summarised in `SKILL.md`).
- **Remove one accessory.** Ask what can go without loss; if nothing can, say so.
- **Delight is not decoration.** A celebration that interrupts the work, fires on every click, or plays when the person has asked for less motion is decoration — or worse.
- **The whole is the delight.** "Freedom to act, the safety to explore, the comfort of familiar metaphors" (`design-principles.md › Delight`) — i.e. §1.1 is most of §5.

### 1.3 Tauri vocabulary translation (do not copy Apple chrome)

From `references/cross-platform.md › Vocabulary` and `› Conventions to check`, plus `liquid-glass.md › Tauri and Electron`:

| Apple reference says | Tauri / desktop meaning | Aswattha implementation |
|---|---|---|
| SF Pro / New York / SF Symbols | The app's own font stack + one weight-matched icon set | Basteleur (wordmark/poster/blockquotes) + Figtree (UI chrome + display headings) + Source Serif 4 (reading/writing) + JetBrains Mono (code/instruments); Lucide-style `Icon` component. No SF files, no SF Symbols. |
| Dynamic Type | Page/font-size setting; `rem` units; app-level content zoom | Aswattha's content zoom (content surfaces only — never the title bar/sidebar/status bar; an earlier pass). Test 100–200% with hierarchy intact. |
| Tab bar | Top-level sections in the title bar + sidebar; toolbar actions on the current view | `TitleBar` tabs + `Sidebar`; per-screen header actions. |
| Sheet / popover / alert | Dialog or panel; popover; modal confirm only for destructive/irreversible | Existing `.modal` / palette; ensure an obvious way out and one short task. |
| Sidebar + split view | Sidebar + content pane (two or three columns) | Sidebar (200–360px) + main + optional note rail. |
| Liquid Glass | CSS `backdrop-filter` on the functional layer only; native window material where available | Existing glass levels; keep glass off content cards/body text; solid fallback on `prefers-reduced-transparency` / reduced transparency. |
| System / semantic colours | CSS custom properties named by role, per theme | `tokens.css` (Onyx / Ink / warm-paper day). One colour = one meaning in both themes. |
| Safe area | Title-bar and window-control inset; nothing hidden under the custom title bar | 42px title bar / 28px status bar; content scrolls under glass but never under text. |
| Menu bar / Dock menu | Native app menu + tray menu; every command reachable; standard shortcuts; Settings under the app menu (Ctrl+,) | Add a Tauri app menu (File/Edit/View/Go/Help) mirroring commands; right-click context menus on tree rows, tabs, cards. |
| Haptics | Desktop: none on Linux; visual/tactile press + optional sound | 1px press/inset on click; optional quiet capture/crystallize sound, off by default. |
| Notifications / Focus | OS local notifications, opt-in; honour Do Not Disturb | None today (capabilities only `core:default` + drag). If added: opt-in, user-set time, max 1/day, no guilt copy. |
| VoiceOver | ARIA names, focus order, keyboard-only paths | Every icon-only control has an accessible name; focus ring visible on glass (fix G3). |
| Size classes | Window width breakpoints (1100 min; 1180 / 1440 tested) | `@media` / container queries; test at 1100 and 1440. |
| Touch-on-Mac rule ("nothing essential behind hover alone") | Pointer + keyboard: hover may reveal, but focus/click/context menu must also reach it | Hover actions also on focus and right-click. |
| "Prefer the platform's real materials and window controls" | Native menu, native window controls, native file dialogs | Keep custom title bar only where it is the app's identity; use rfd dialogs (already used). |

**Do not copy:** SF Symbols, SF fonts, iOS tab bars, iOS sheet grabbers/detents, iOS swipe-back, App Store ratings/purchase prompts, Apple's system-colour switch as an excuse to drop Aswattha's Onyx/Ink/paper identity, or glass-for-its-own-sake in the content layer.

### 1.4 What the HIG says about the habit-adjacent pages, in one table

| Page | The operative rule (paraphrased, short quote where marked) | Aswattha translation |
|---|---|---|
| `feedback.md › Best practices` | Match delivery to significance; status inline near the item; alerts only for critical/actionable; warn before unexpected irreversible loss, not for expected loss; confirm only significant completions; explain failed commands. | "Kept · 14:32" inline in the Think bar; toast for saved/published/synced only; modal confirm for delete-vault/revoke-key/unpublish; never an alert for undoable actions. |
| `motion.md › Best practices`, `› Providing feedback` | "Add motion purposefully"; never the only carrier of meaning; realistic, brief, precise; "avoid adding motion to UI interactions that occur frequently"; let people cancel motion. | 120/180/260/320ms with the one easing `cubic-bezier(.22,1,.36,1)`; no motion on typing/hover/scroll; celebrations skippable; reduced-motion → fade/instant. |
| `playing-haptics.md › Best practices` | Consistent cause-and-effect; complement other feedback; don't overuse; short haptics for discrete events; make optional. | On desktop: one tactile press style everywhere; optional sound is the "haptic" of a keyboard-and-mouse app; the same event always sounds/looks the same. |
| `onboarding.md › Best practices` | Teach through interactivity; context-specific tips over one big flow; brief and optional; focused on your experience; postpone nonessential setup; sensible defaults; permissions in context. | First run = one capture (or one sample note opened) in under 60s; one-line tips at the point of relevance; no tour carousel; no sign-in; the Welcome screen shows the product (an earlier pass). |
| `loading.md › Best practices` | "The best content-loading experience finishes before people become aware of it"; show something immediately; let people keep working; determinate when known; keep indicators moving. | Skeletons of the real shape (the unused `shimmer` keyframe exists), optimistic capture, background indexing/sync, never a blank pane or a bare "loading…". |
| `progress-indicators.md › Best practices` | Prefer determinate; accurate and even; never stationary; switch indeterminate→determinate; don't switch circle↔bar; accurate short description (avoid "Loading"); consistent location; Cancel/Pause when safe. | Import/OCR/index/sync/publish: a determinate bar in a consistent spot with the real noun ("Indexing 412 notes"), Cancel where safe; button spinners for short background ops with no label. |
| `launching.md › Best practices` | Launch instantly; restore previous state granularly; no splash-as-branding; no splash text. | Restore tabs/scroll/block (an earlier pass); first paint is the shell + skeleton, not a logo screen; window 0.45–0.50s is good — first content at 4.5–4.9s (the v0.2.0 release, Xvfb) is the gap to close (an earlier pass). |
| `undo-and-redo.md › Best practices` | Predict the result ("Undo Typing"); show the result even if off-screen; allow multiple undos; optional batch undo; standard shortcuts. | Toolbar/menu labels name the action; after undo, scroll/highlight the restored block; undo persists across blocks (an earlier pass). |
| `writing.md › Best practices` | Voice + tone matched to context; clear; action-oriented verb labels; consistent language; empty states invite the next action; errors say what to do, no blame, no "oops". | Replace system-voice jargon (coherence G6); every empty state = one sentence + one action; errors as instructions. |
| `notifications.md › Best practices`; `managing-notifications.md › Best practices` | Concise, high-value; never duplicate the same notification; don't tell people to perform tasks in the app; handle in-foreground gracefully; no sensitive content; represent urgency honestly. | If reminders ship: one notification at a time, real content from the vault, no "come back!" copy, never repeat unanswered. |
| `settings.md › Best practices` | Good defaults for the most people; minimise settings; respect system-wide settings; general/infrequent in Settings, task-specific options in the screen they affect. | Four plain groups (an earlier pass); appearance/zoom/notifications are general; per-note state/relations stay in the note. |
| `offering-help.md › Creating tips` | Simple features only; one or two sentences; actionable; eligibility rules so used features never show tips; reasonable cadence. | Tip component: 1–2 sentences, anchored to the control, dismiss = never again for that tip, never after the feature has been used. |

---

## 2. What the habit and motivation research actually says

| Idea | Source | What it means for design | What it rules out |
|---|---|---|---|
| **Habits are context-cued, not motivation-driven** | Wendy Wood's habit research (context cues drive ~43% of daily behaviour); Lally et al. 2010 | Build the cue into the person's day and the app's surface: the same place, the same one keystroke, the same first screen. | Relying on willpower, hype, or "streaks" to carry a habit. |
| **Automaticity takes ~66 days (18–254), and missing a day does not hurt** | Lally et al. 2010, *Eur. J. Soc. Psychol.* (96 volunteers, 12 weeks) | Design for months of gentle repetition; make the smallest unit tiny; forgive misses explicitly. | Punitive streaks, "you broke it" copy, daily quotas. |
| **B = MAP: behaviour = motivation × ability × prompt, at the same moment** | BJ Fogg, *Fogg Behavior Model* / *Tiny Habits* | Raise ability (tiny act, one keystroke), place the prompt at the moment of the thought (quick capture), celebrate immediately. | Assuming high motivation; long flows; prompts at random times. |
| **Autonomy, competence, relatedness** | Self-Determination Theory (Deci & Ryan) | Autonomy: one-tap overrides, easy exit, user-chosen goals. Competence: visible mastery (lexicon ladder, note state, graph growth). Relatedness: dialogue with your past self and your sources. | Controlling language ("you must"), external rewards that crowd out intrinsic motivation, social comparison. |
| **White hat vs black hat** | Chou, Octalysis | Meaning (the vault is your mind's garden), accomplishment (small wins), empowerment (creativity, feedback). | Scarcity timers, unpredictable rewards, loss/avoidance pressure. |
| **Facilitator, not dealer** | Eyal, Manipulation Matrix | Would I use it? Does it materially improve the user's life? Both must be yes. | Any mechanic you would be embarrassed to explain to the person. |
| **Progress principle / small wins** | Amabile & Kramer, 238 knowledge-worker diaries | Every session ends with visible progress in the work itself. | Engagement measured by time-on-app rather than progress made. |
| **Goal gradient & endowed progress** | Nunes & Drèze (endowed progress); Hull (goal gradient) | Show real advancement and real head starts ("3 of 5 moves", "12 notes already connected"). | Fake progress bars, artificial advancement that misrepresents the work. |
| **Peak-end rule** | Kahneman et al. | People remember the peak and the ending: make the *end* of a session good (something crystallised, saved, linked) and the *peak* real (the Aha, the growing tree). | Ending on a nag, an error, or a blank state. |
| **Unfinished threads / open loops** | Ovsiankina (1928); Ghibellini & Meier 2025 (meta-analysis: **no Zeigarnik memory advantage**; a general resumption tendency remains); Wendsche et al. 2026 (intrusion) | Unfinished threads pull to be resumed and intrude: resurface half-formed thoughts, open questions, drafts — as an offer, with one tap to close or park. | Manufacturing incompleteness, "you have 9 unfinished tasks" guilt, infinite feeds. |
| **Variable-ratio reinforcement is the gambling mechanism** | Clark & Zack 2023; mobile-gambling synthesis; deceptive.design "Addictive design" | Discovery may feel variable ("the Gardener found something") only if it is real, explainable and not the reward schedule for the core act. | Random loot, scratch cards, random XP, slot-machine celebration on capture. |
| **Calm technology** | Amber Case / Weiser & Brown | Smallest possible attention; inform and create calm; use the periphery; work when it fails; respect social norms. | Interrupting the person to bring them back; demanding attention when nothing needs them. |
| **Streak backlash** | 2024–25 reporting and research on Duolingo streaks (EL PAÍS, SMH, Guardian, IHC 2025) | Loss-framed streaks and passive-aggressive reminders produce public resentment and "I stopped opening it". | "Don't break your streak!", streak-loss countdowns, guilt notifications, streak repair purchases. |
| **IKEA effect** | Norton, Mochon & Ariely 2012 (four studies) | People value what they made — *only when the labour results in successful completion*; the effect dissipated when creations were destroyed or failed. | Making completion visible; never destroying work; keeping undo/versions. Refuse: sunk-cost lock-in, "look how much you've invested" copy. |
| **Flow** | Csikszentmihalyi (8 conditions) | Clear goals, immediate feedback, challenge matched to skill, deep concentration, control, altered time, egolessness. | Interruptions, timers, backlog walls, social comparison, choices before writing. |
| **Identity** | James Clear, *Atomic Habits* (identity-based habits) | "Every action is a vote for the type of person you wish to become." The vault is the evidence. | Slogans/flattery; scores that define the person. |
| **Attention cost** | Mark 2023 (avg ~47 s on a screen); Mark et al. 2008 (~23 min to resume an interrupted task) | Every interruption costs far more than it gives. | Toasts while typing, notification spam, modal interruptions, motion in the editor. |
| **Game feel / juice** | Jonasson & Purho, *Juice it or lose it* (2012); Nijman, *The Art of Screenshake* (2013); Swink/Hodent principles | Response <100 ms; layered channels; feedback is information first; scale with importance; quiet baseline so the big moment lands. | Juice on every action, screen shake, sound on keystrokes, decoration that carries no information. |

### 2.1 Hook model, stage by stage — and what each stage is allowed to be here

Eyal's Hook is trigger → action → variable reward → investment, and its three reward types are **tribe** (social validation), **hunt** (information/resources) and **self** (mastery, completion). The model is a description of how habit forms, not a licence to exploit it; the Manipulation Matrix in §0 is the gate.

| Stage | What Aswattha may use | What it refuses |
|---|---|---|
| **Trigger** | External, user-owned: quick-capture shortcut / tray, the Home thinkbar, "One idea to tend", due returns. Internal: the unfinished thought or question, resurfaced gently after time. | Push notifications engineered to create anxiety; random prompts; "we miss you"; pre-signup commitment pressure. |
| **Action** | The smallest meaningful act: keep a thought (one line, Ctrl+Enter), add a sentence, make one link, add one gloss, answer one return. | Classification, required fields, mode selection, sign-in, long flows. |
| **Variable reward** | **Self** (mastery: a word owned, a note advanced, the graph grew) and **hunt** (discovery *inside their own material*: a Gardener bond with its evidence, "on this day", an Echo completion). Predictable small wins on every act + occasional genuine discoveries. | **Tribe** comparison/validation (leaderboards, likes, friend streaks); random/loot payouts; any reward unrelated to the person's own work. |
| **Investment** | Every note, link, tag, version, highlight, gloss and thought makes the vault richer and more useful next time; the accumulation is shown (History, growth, lexicon). | Sunk-cost traps: no lock-in; plain Markdown export is always available; leaving is easy. |

The "variable" part that is legitimate for Aswattha is **real discovery** — you don't know which connection the Gardener will find — and it must stay explainable ("why this?" one tap) and dismissible ("not related"). That is the hunt, not a slot machine.

### 2.2 Octalysis, drive by drive, for Aswattha

| Drive | Hat | Aswattha use | Guardrail / refusal |
|---|---|---|---|
| CD1 Epic Meaning & Calling | White | The vault is your mind's garden; the Aswattha tree; "your thinking, connected". | No grandiose mission copy, no "join the movement". |
| CD2 Development & Accomplishment | White | Lexicon mastery ladder, note state progression, small wins, in-world milestones. | No XP/points/coins/badges; real progress only. |
| CD3 Empowerment of Creativity & Feedback | White | Writing, linking, Crystallize, Echo, Gardener accept/reject, Flow, Cultivate — the core loop. | No gimmicks; feedback immediate and local. |
| CD4 Ownership & Possession | Middle | Their vault, their words, their graph, "words you now use". | No artificial scarcity or hoarding; export/delete as easy as "on". |
| CD5 Social Influence & Relatedness | Middle | Optional publish / garden share; relatedness to past self and to sources. | No leaderboards, friend streaks, likes, public counts; local-first. |
| CD6 Scarcity & Impatience | Black | **Refused.** | No limited-time anything, no countdowns. |
| CD7 Unpredictability & Curiosity | Black → white only | Genuine discovery in their own material (Gardener, on-this-day, Echo). | No random rewards, loot, scratch cards; discovery must be explainable. |
| CD8 Loss & Avoidance | Black | **Refused as pressure.** Used only as *protection*: undo, version history, "nothing is lost". | No streak loss, no "you're falling behind", no overdue shaming. |

### 2.3 Flow: the state Aswattha is actually for

Csikszentmihalyi's conditions (clear goals; immediate feedback; balanced opportunity and capacity; deep concentration; being in the present; control; altered sense of time; egolessness) map directly onto the app:

| Condition | Aswattha translation |
|---|---|
| Clear goals | One tended idea, one prompt, one next action at a time — never a wall of choices before writing. |
| Immediate feedback | ≤100 ms local response; typing is never blocked; no spinner in the writing surface. |
| Challenge ↔ skill | "Spend five minutes with it"; returns sized to the moment; a "Not now" and a smaller option; no overwhelming backlog. |
| Deep concentration | Focus mode; no toasts while typing; no background motion in the editor; notifications off by default. Evidence: average attention on a screen ≈47 s (Mark 2023); ≈23 min to resume an interrupted task (Mark et al. 2008) — every interruption costs more than it gives. |
| Control | Undo everywhere, one-tap override, easy exit. |
| Altered time | No timers unless the person starts one; "five minutes" is a gentle frame, not a countdown; nothing expires. |
| Egolessness | No social comparison; the app never grades the person; no "you're behind". |
| Autotelic | The reward is the work; the app gets out of the way. |

### 2.4 Game feel / "juice", translated to a thinking app

**Evidence.** Jonasson & Purho's *Juice it or lose it* (2012) takes one Breakout clone whose rules never change and layers effects one category at a time — colour, tweening/easing (ease-out, overshoot, bounce, random delays), squash & stretch, hit flash, sound, particles, screen shake — "maximum output for minimum input"; it calls sound "the most cost effective thing you can add" and warns that screen shake is powerful and must be used with care. Nijman's *The Art of Screenshake* (Vlambeer, 2013) is the same idea in quick tips: shake, hit pause, recoil, sound make a basic action feel good. The medium-independent principles (P-01…P-22 in the game-juice reference) sharpen it: response fuses with cause under ~100 ms; protect the correction loop (~240 ms); anticipation → impact → follow-through; hit-stop of 30–100 ms for impact; layer 2–3 agreeing channels so the event survives a muted or colour-blind context; sound maps to touch; **feedback is information first**; scale feedback with importance; contrast needs stillness; attention is a budget; polish cannot fix broken control; comfort and access are part of feel; **reward meaning, not every action**; and the toy test — it should be pleasant to poke with no goal.

| Juice element (game) | Aswattha equivalent | Allowed / refused |
|---|---|---|
| Tweening, easing, overshoot | All transitions on the 120/180/260/320 ms scale with the one easing; panels enter 8px + opacity; a small settle (≤4px) only on completion moments. | **Refused:** bounce on typing, hover wobble, anything >320 ms. |
| Squash & stretch, hit flash | 1px press/inset on buttons; the kept-thought row highlights once (120 ms); the new link chip settles with a 1px lift. | **Refused:** scaling cards, pulsing text. |
| Anticipation → impact → follow-through | Press → insert (instant) → settle (120 ms); graph edge draws in 320 ms; word ladder fills its step. | **Refused:** delaying the insert for the animation. |
| Hit-stop | **Not in the editor** — never delay input. Allowed only as a 60–90 ms visual settle on undo-restore or a milestone, never eating keystrokes. | **Refused:** any input lock. |
| Sound | Optional, off by default; 80–200 ms, consistent per event, 2–3 slightly detuned variants; never on keystrokes. | **Refused:** error buzzes as punishment, sound on every click. |
| Particles, screen shake | **Refused.** The "particles" are the graph's own nodes and edges growing. | — |
| Layering channels | Every important event speaks on two channels: visual + text (and optional sound) — never colour alone. | — |
| Restraint / attention budget | Quiet baseline: nothing moves at rest except the Canopy (paused when hidden); the big response is reserved for rare moments (P-19). | **Refused:** celebration on every action. |
| Toy test | Focus the bar → type → Ctrl+Enter → the thought lands. That alone must feel satisfying in an empty vault before any reward is layered on. | — |

**Juice budget:**

| Tier | When | Budget |
|---|---|---|
| **Micro** | Every action: click, hover, focus, save | ≤120 ms, visual only, ≤2 px, no sound |
| **Meso** | Task completion: kept thought, note created, link made, return answered | 180–320 ms, two channels, optional quiet sound, undo available |
| **Macro** | Milestone: first note, 10th word owned, 100th note, first publish | In-world, once, dismissible, ≤320 ms, no modal, no confetti |
| **Never** | Typing, scroll, hover-hold, errors, anything looping | — |

### 2.5 Resurfacing and daily review: what the best products do

| Product / pattern | Observed mechanic (source) | Take for Aswattha | Refuse |
|---|---|---|---|
| **Readwise Daily Review** | Highlights resurfaced by spaced repetition; frequency tuning per source/document; each showing "significantly decreases" its chance of resurfacing; a "Bonus Highlight" recommendation/tips slot (docs.readwise.io). | Resurface the person's own highlights, quotes and notes with decay; let them tune how often a source/note comes back; "seen/reviewed" lowers frequency. | Third-party recommendations or tips in the review slot; upsell; manufactured surprise. |
| **Day One "On This Day"** | Entries from the same date in previous years; optional notification time (dayoneapp.com). | History/Home "On this day" card from their own notes; notification off by default. | Nostalgia-bait copy, guilt for not writing. |
| **Roam Daily Notes** | Sign-in lands on today's date page; writing there gives context; the daily note "helps you make connections with yourself over time" (roamdocs.fyi). | Home *is* today's page: today's captures, notes touched today, linked references, one open thread. Optional daily note only if the person wants one (don't auto-create clutter). | Forcing a daily page; empty dated pages piling up. |
| **Anki** | One number — cards due — that "only moves to punish you"; no native streak (community issue #4085); backlog is the classic failure; advice when behind: set new cards to 0 and clear in chunks (Anki manual; Studyly). | "Caught up" state; cap/pause new; chunk a backlog; show accumulation (reps done, words owned). | One-sided due counter, overdue shaming, a giant backlog wall. |
| **Obsidian graph growth** | Graph view / local graph make accumulation visible. | Growth as reward: new nodes and edges in the Canopy; "new this week". | An untyped hairball with no hierarchy (the Aswattha tree already answers this). |
| **GitHub contribution graph / Seinfeld chain** | Heatmap motivates; GitHub removed code streaks in 2016, partly because they encouraged gaming (Wired 2013; freeCodeCamp). | A rhythm/heatmap view without a streak cliff: "5 of the last 7 days". | "Don't break the chain" pressure, 11:58 pm panic commits. |
| **Duolingo streaks** | Core-loop streak, freeze forgiveness, friend streaks, milestones, commitment in onboarding before signup (deconstructoroffun; Duolingo blog). | Forgiveness (a grace day) and in-world milestones. | Friend streaks, loss-framed reminders, pre-signup commitment, pay-to-repair. |
| **Year-in-review reflection** (Day One, Spotify Wrapped) | A periodic look back at your own material. | A quiet weekly/term "what changed in your vault" reflection from real data. | Hype, shareable vanity stats, comparison. |

### 2.6 Streaks and mastery — Duolingo vs Anki vs Aswattha

- **Duolingo:** the streak is described as "the single most effective retention lever", layered with freezes, friend streaks and milestones; but loss-framed reminders and passive-aggressive copy drew public criticism (EL PAÍS, SMH, Guardian 2024) and an IHC 2025 study flags emotional-pressure mechanisms in its "friendly" design.
- **Anki:** a mastery engine (spaced repetition) with a one-sided feedback loop — the due count only punishes and shows no accumulation; issue #4085 asks for a "user-friendly streak"; people report backdating the system clock or doing one card at 11:58 pm to keep a number alive (Studyly).
- **Aswattha:** make **mastery** the engine (lexicon ladder, note state, returns, blind recall, Cultivate moves) and **rhythm** a mirror, not a master: forgiving 7-day/14-day rhythm, optional hideable streak, "caught up" states, pause-new, no loss threat, no friend streaks, no repair purchases, a review queue "done kindly".

### 2.7 Identity and social

- **Identity-based habits** (Clear): "Every action you take is a vote for the type of person you wish to become." The vault is the evidence: their notes, their words, their links. Show the evidence quietly ("12 words you now use in your own notes"); no slogans, no flattery. Reflection prompts ("What did you change your mind about?") build the identity of a thinker.
- **Relatedness** (SDT) for a solo local tool is to the past self (History, resurfacing), to sources and authors (quotes, annotations, mirror), and optionally to readers (publish/garden). No leaderboards, friend streaks, likes or public counts; publish is opt-in and unlisted by default.

### 2.8 The honest uses of endowed progress, goal-gradient, IKEA, Zeigarnik and peak-end

| Effect | What it is | Honest use in Aswattha | Dark use refused |
|---|---|---|---|
| Endowed progress | A head start increases completion | Real advancement shown plainly: "3 of 5 moves done", "12 notes already connected". | Fake progress bars; invented head starts. |
| Goal gradient | Effort accelerates near a goal | Show how close a *real* next step is (next note state, moves left). | Endless receding goals, arbitrary "90%". |
| IKEA effect | Labour leads to love — only when the labour completes successfully | Make completion visible and never destroy work (undo, versions, hold-to-throw with restore). | Sunk-cost lock-in; "you've invested so much" copy; hard export. |
| Unfinished threads (Ovsiankina / resumption) | Unfinished tasks pull to be resumed and intrude on thoughts — the **memory advantage** (Zeigarnik) does not replicate (Ghibellini & Meier 2025) | Resurface open questions, drafts, set-aside thoughts after time — as an offer; one tap to close or park. | Manufactured incompleteness, "9 unfinished tasks" guilt. |
| Peak-end | Memory is the peak and the end | End each session on a win (saved, linked, caught up); peak = the Aha or the tree growing. | Ending on a nag, an error, or a blank state. |

---

## 3. The Aswattha habit model: Notice → Capture → Connect → Crystallise → Return

Aswattha's existing surfaces already form a loop; it has never been named or tuned as one. Map it to the Hook model without the manipulation:

| Stage | Hook model | Aswattha surfaces today | What "fantastic" adds |
|---|---|---|---|
| **Cue** | Trigger (external → internal) | Home "What's on your mind?" bar; "One idea to tend"; Practice → Returns; Explore "new this week" | One-keystroke capture from anywhere (global shortcut / tray "Keep a thought", single-instance focus); an optional, user-timed local reminder; the first screen after launch shows *where you left off* + one open thread. Internal trigger: the unfinished thought itself, resurfaced gently. |
| **Act** | Action (simplest behaviour) | `Keep it` (one line, Ctrl+Enter); `Spend five minutes with it`; one Practice attempt; one link; one gloss | Keep the smallest unit under 60 seconds. Zero logistics: no classification, no required fields, no mode choice. Optimistic UI: the thought appears before the disk write returns. |
| **Reward** | Reward (earned, real, explainable) | Thought lands in Think; note state/links update; Gardener bonds; Lexicon mastery; graph grows; History versions | Immediate and specific: "Kept · 14:32" inline; the new node/edge visibly arrives; Gardener says *why* with the evidence quote; word ladder advances; rhythm dot fills. No random payouts. |
| **Invest** | Investment | Every note, link, tag, version, thought, highlight, gloss, source | Show the accumulation as competence: "12 new this week", "3 words now owned", "this note has grown 4 versions". The vault gets more valuable the more it is used — and it is plain Markdown the person can export at any time (trust, not lock-in). |
| **Return** | Internal trigger + stored value | Home "Where you left off"; "One idea to tend"; History; Practice; Explore | "Open threads": set-aside thoughts resurface after a delay; questions a note leaves open; "on this day" from History; a due idea is an offer with "Not now" that never punishes. |

**The one-line product rule:** *Every session should end with something visibly changed, and every return should start with something of theirs that is unfinished.*

### 3.1 The four white-hat engines (what to amplify)

1. **Meaning (the vault is your mind's garden).** The Aswattha tree, the Canopy growing, History as growth. Show it; never preach it in copy. The person's own notes and sources are the content.
2. **Competence / mastery.** Lexicon ladder (seen → looked up → recognised → used → owned), note state progression (fleeting → developing → permanent), Blind recall showing what you actually know, "words you now use". Progress must be real and visible in one glance.
3. **Autonomy.** Every suggestion is one-tap accept/override; "Not now" is always available and never punished; no forced flows; any goal (if offered) is the person's own, editable and removable. No red badge that cannot be cleared except by doing the thing.
4. **Discovery / delight.** Gardener's non-obvious bonds with evidence; Echo (your own voice); resurfacing old writing; Crystallize turning a mess into a note; the graph lighting a new edge. Discovery is *about their material*, never about the app's content or promotions.

### 3.2 What to measure instead of DAU

For a local-first thinking tool, "time in app" is the wrong target. Measure:

| Metric | Definition | Healthy direction |
|---|---|---|
| **Time-to-capture** | From the thought to a persisted thought/note | < 2s from shortcut to saved |
| **Session yield** | Share of sessions ending with a visible change (thought kept, note advanced, link made, word owned, return answered) | Rising; target ≥ 70% |
| **Return to open threads** | Share of resurfaced items (set-aside thoughts, open questions, due returns) acted on or consciously dismissed | Rising; dismissals are healthy, not failures |
| **Vault connectivity** | Notes with ≥1 link; links per note; clusters with ≥2 notes | Rising over weeks |
| **Owned words** | Lexicon words reaching *owned* | Rising |
| **Trust signals** | Notifications off by default; export always available; zero dark-pattern checklist failures | Must stay at 100% |
| **Depth per session** (optional, private, local only) | Median minutes in a writing session | Should be *allowed* to be long, never *engineered* to be long |

Do not instrument or report daily-active-user counts as a goal for this app; the Captain/Rishi's goal is a tool the person loves to think in, not a habit machine.

### 3.3 Prioritised engagement features for Aswattha (a student's thinking tool)

"Fit" is judged against the Aswattha laws (natural use / zero logistics, zero-documentation comprehension, graph backbone, app not web page, feel solid, block forms & flow) and against a student's real context: short bursts between study sessions, exam pressure, lots of sources, a vault that must feel worth returning to. Effort: S ≤ 1 day, M 1–3 days, L > 3 days.

| # | Feature | What it is in Aswattha | Evidence / mechanic | Fit for a student | Effort | Risk & guardrail | Pri |
|---|---|---|---|---|---|---|---|
| 1 | **Forgiving rhythm** (replaces streak cliff) | Render the 7-day `week` already returned by `home.rs` as a dot strip + "Written 5 of the last 7 days"; demote/remove the binary streak. | Lally 2010 (one missed day doesn't hurt); GitHub removed streaks; Duolingo criticism. | Shows consistency without a cliff on exam weeks or holidays. | S | Yellow: hideable, neutral copy, no loss framing. | **P0** |
| 2 | **First-run win** | Default vault one tap → Home with real sample content + focused thinkbar → quiet confirmation on first capture; no tour. | Onboarding through use; Fogg B=MAP (ability + prompt); Eyal (first action in first session). | A student sees the product work before reading anything. | S–M | No fake progress; sample content is clearly a sample. | **P0** |
| 3 | **Small-wins Home** | Replace raw counts with progress sentences ("2 notes grew this week", "1 word now owned", "5 of 7 days") + the rhythm strip. | Progress principle (Amabile & Kramer); peak-end. | Progress is the motivator for study work. | S | Real data only; no vanity totals. | **P0** |
| 4 | **In-world micro-feedback / juice pass** | Press states, optimistic capture, new edge draws, word ladder fills, undo-restored highlight, kept-thought settle — the §2.4 juice budget. | Juice (Jonasson & Purho; Nijman); response <100 ms; P-10/P-19. | Makes the tiny act feel good in an empty vault (toy test). | M | Micro tier only; no sound on keystrokes; no motion while typing. | **P0** |
| 5 | **Loading & progress pass** | Skeletons of the real layout, optimistic capture/save, determinate progress + Cancel for import/OCR/index/sync/publish. | `loading.md`, `progress-indicators.md`; coherence G13; the v0.2.0 release 4.5–4.9 s first content. | A student on a slow laptop shouldn't think the app froze. | M | Real progress only; never stationary. | **P0** |
| 6 | **"Pick up where you left off" return block** | Home block: last note + one aged set-aside thought + one due return/tend, each one click. | `launching.md` (restore state); Zeigarnik (open loops); Roam daily notes; Readwise resurfacing. | Returning after a day or a week starts from their own unfinished thread. | S–M | Offer not debt; dismissible. | **P1** |
| 7 | **Daily thought prompt** | When the thinkbar is empty, 2–3 one-tap prompt chips that rotate: "A question you're sitting with", "Something you changed your mind about", "Explain it to a friend" (tap fills the bar, still editable). Never a modal. | Flow clear goals; Day One prompts; Fogg prompt; blank-page problem. | Removes the blank-page hesitation; fits a 2-minute study break. | S | No guilt, no "daily quota", dismissible, not repeated once used. | **P1** |
| 8 | **Memory resurfacing — "On this day" / "From your archive"** | History/Home card: "A month ago today: <title>" + first line + Open; plus a random-but-weighted old note when the vault has history. | Day One On This Day; Readwise Daily Review (decay + frequency tuning). | Revision and reflection from their own notes; free spaced recall. | M | Gift not debt; no notification by default; decays if ignored. | **P1** |
| 9 | **Set-aside resurfacing** | Actually implement what Think's tooltip already promises ("Park it — matching set-asides resurface later"): aged set-aside thoughts return in the return block / a "Set aside" nudge when a matching note is touched. | Zeigarnik; Roam daily notes; Fogg prompt. | Half-formed thoughts get a second chance when the context returns. | S | One at a time; dismiss = snooze (not guilt); never resurface "decided against". | **P1** |
| 10 | **Review queue done kindly** (Returns / Lexicon) | "Caught up" state with a real next action; pause new; cap daily; "Not now" with no penalty; show accumulated reps/owned words; chunk a backlog. | Anki manual + issue #4085; Readwise frequency tuning. | A student with 300 cards due must not feel doomed; a small session must feel complete. | M | No overdue shaming, no red badge that can't be cleared. | **P1** |
| 11 | **Gardener discovery with "why"** | Each bond/tend shows its reason (shared phrase, links, cluster) + "Link them" / "Not related"; feedback tunes future suggestions. | Hook hunt reward (own material); progress principle; SDT autonomy. | The "aha — these two ideas connect" is the thinking tool's real reward. | M | Explainable, dismissible, never a random payout. | **P1** |
| 12 | **Word-owned moment + "words you now use"** | Ladder fills its last step; quiet line "You now use this word in your own notes" + the sentence; a "Words you own" count on Lexicon/Home. | Mastery (SDT competence); IKEA effect (visible completion); progress principle. | Vocabulary growth is visible and real — a student's core win. | S | Real evidence only; no badges. | **P1** |
| 13 | **Growth visuals** | Canopy/Explore "new this week" pulse; Home mini-graph; History timeline growth; "N new this week". | Obsidian graph growth; progress principle; "the graph grows as you think". | Seeing the tree fill is the identity evidence. | M | Paused when hidden; reduced-motion safe; no perpetual animation. | **P1–P2** |
| 14 | **Weekly/term reflection** | A quiet "This week in your vault" card or sheet: notes grown, links made, words owned, one question you kept, one note from the archive; generated from real data, never shareable by default. | Peak-end; progress principle; Day One/Wrapped reflection. | A student reflects on thinking, not on screen time. | M | No hype, no comparison, no vanity metrics; skippable. | **P2** |
| 15 | **Milestones** | Rare in-world line on Home ("100 notes. The tree is filling in."), dismissible, once. | Juice P-19 (reward meaning, not every action); identity. | Quiet recognition at real thresholds. | S | Milestone-only; never a modal; never a countdown to the next. | **P2** |
| 16 | **Optional local reminder** | Opt-in, user-chosen time, max 1/day, real content from the vault ("4 ideas are ready to revisit"), stops if ignored. | Fogg prompt; `notifications.md`/`managing-notifications.md`; calm technology. | A gentle cue for students who want one; off for everyone else. | M | Must pass §6; no guilt copy, no repeats, DND respected. | **P2** |
| 17 | **Desktop quick capture** | Single-instance focus → global shortcut to focus the thinkbar → tray "Keep a thought". | Fogg ability/prompt; desktop convention. | Capture the thought before it's gone while studying. | M | Opt-in shortcut; closing still closes (no roach motel). | **P2** |
| 18 | **Optional quiet sound** | Off by default; short, consistent capture/crystallize sounds; 2–3 detuned variants. | Juice "sound is the most cost-effective"; `playing-haptics.md` (consistent cause-effect, optional). | Tactile confirmation for people who like it. | S | Off by default; never on keystrokes; never error-only. | **P3** |
| 19 | **Streak (optional, hideable)** | Only if ever wanted: quiet secondary line with a grace day ("12 of 14 days"), never the headline. | Duolingo forgiveness (freeze) minus the loss framing. | — (the rhythm strip already covers it). | S | Yellow: hideable, no loss threat, no repair purchase. | **P3** |
| 20 | **Publish / garden share (already exists)** | Optional sharing of a note or field sheet; unlisted default; no counts. | SDT relatedness (optional audience); identity. | Sharing a synthesis or a field sheet with classmates. | — | No likes/leaderboards/public metrics. | Keep as is |

**Explicitly not building** (from §6): leaderboards, friend streaks, likes/public counts, daily login rewards, random XP/coins/loot, limited-time events, "streak repair", "we miss you" notifications, auto-play/infinite feed, fabricated activity, paywalls on the person's own notes.

**Suggested order of work for the next wave:** 1 → 2 → 3 → 4 → 5 (all P0, mostly small), then 6 → 9 → 7 → 10 → 11 → 12, then 8 → 13 → 14 → 15 → 16 → 17, then 18/19.

---

## 4. Aswattha today — grounded audit

Evidence: `apps/desktop/src/screens/Home.tsx`, `crates/aswattha-app/src/home.rs`, `apps/desktop/src/screens/{Think,Practice,Cultivate}.tsx`, `apps/desktop/src-tauri/{tauri.conf.json,capabilities/default.json,Cargo.toml}`, `plans/aswattha-coherence.md`, and the v0.2.0 release's headless measurements.

**Already good (keep and protect):**

- **Local-first and no sign-in.** The strongest trust story possible; the Welcome copy should say it in one line (an earlier pass).
- **Home's thinkbar** — one textarea, one verb ("Keep it"), Ctrl+Enter, inline "Kept in Think · 14:32". This is the tiny habit done right; keep it the first thing on screen.
- **"One idea to tend"** — a single tended idea with `Not now` and `Spend five minutes with it →`; the backend rotates up to five (`home.rs`), and `Not now` swaps. Good white-hat design.
- **Practice "Returns"** — claims, wagers, highlights returning as an offer; grading is the person's real work.
- **Lexicon mastery ladder + review**; **Cultivate's five moves**; **Think's verbs** including hold-to-throw with undo; **History's growth/time-travel**; **Canopy/Explore growth**; **Echo**; **Gardener bonds with evidence**.
- **No notification plugin, no ads, no purchases, no social graph.** Do not add the first lightly.

**Gaps and risks (ranked):**

| Pri | Finding | Receipt | Fix |
|---|---|---|---|
| **P0** | **The streak is a cliff.** Home shows "`N` day writing streak" (`Home.tsx` stats) from a binary `streak_from` that resets to 0 after one missed day (`home.rs`). Lally 2010: one missed day does not materially affect habit formation; Duolingo-style streak loss is the most-cited dark pattern in this space. | `Home.tsx` stats; `home.rs::streak_from` | Replace the headline stat with a **forgiving rhythm**: "Written 5 of the last 7 days" + the 7-day dot strip. The backend already returns `week: Vec<String>` (7 dates) and Home never renders it — render it. If a streak is kept at all, make it a quiet secondary line with a grace day ("12 of 14 days"), never a countdown or loss threat. |
| **P0** | **No first-run win.** A new person sees the Welcome form (path + vault) and then an empty vault; the first 60 seconds has no "it worked" moment and no picture of what the app does. | `Welcome.tsx`; `Home.tsx` `isEmpty` branch; coherence plan Welcome section | First run: default vault one tap; land on Home with a sample note + a "What's on your mind?" bar focused; first capture triggers a quiet in-world confirmation ("Kept. It's in Think until you need it."). No tour. |
| **P0** | **Loading is a bare text line and first content takes ~4.5–4.9s in the packaged app.** Coherence G13 lists text-only loading across Library/Board/History/Reader; the `shimmer` keyframe exists but is unused. | coherence G13; the v0.2.0 release headless timings | Skeletons matching each surface's real layout; shell paints first; Home content streams in (last note, tends, stats) as each arrives; long jobs (import, OCR, index, sync, publish) get determinate progress + Cancel. |
| **P0** | **Delight is absent at the moments that matter.** No milestone, no in-world confirmation beyond toasts; the graph grows silently; the lexicon ladder advances silently; History's time-travel is hidden behind a screen. | code scan: no celebration/milestone code; `Home.tsx` | Add the in-world moments in §5 (first capture, crystallize, first link, word owned, graph growth, on-this-day) — small, quiet, reduced-motion-safe. |
| **P1** | **"One idea to tend" and Gardener suggestions give no "why".** Tends are chosen by link count/state (`home.rs`), Gardener bonds carry evidence in the backend, but Home shows a title + links count with no reason; a suggestion without a reason is a command. | `Home.tsx` tend card; `home.rs`; Gardener UI | One line of evidence or reason ("Most links · 3 notes point here"; "Shares 4 phrases with X"). One tap "Not now / Show another". |
| **P1** | **The return loop at launch is thin.** Launch restores tabs (an earlier pass), but Home is a greeting + counts; nothing says "here is the thread you left open". | `Home.tsx`; `launching.md › Best practices` | A "Pick up where you left off" block: last note + one set-aside thought (aged ≥1 day) + one due return/idea, each one click. No numbers-first dashboard. |
| **P1** | **Raw stats without meaning.** "notes written / thoughts kept / versions saved / day streak" are counts; the progress principle wants *what changed*, not totals. | `Home.tsx` stats | Convert to small-wins lines ("2 notes grew this week", "1 word now owned", "5 of 7 days") or pair each count with the thing it refers to. |
| **P1** | **Toasts on every small act.** e.g. "Challenge kept on the thought", "Connected to X", "Recorded · Good". Fine if rare; risky as a habit surface (feedback should be local and quiet). | `Think.tsx` toasts; `Practice.tsx` toasts | Keep toasts for significant completions (saved, published, synced, exported); let in-place state change be the feedback for local acts. |
| **P1** | **Set-aside resurfacing is promised in the UI but not implemented.** Think's button tooltip says "Park it — matching set-asides resurface later" (`Think.tsx:352`), but `crates/aswattha-app/src/thoughts.rs` and `home.rs` contain no resurface logic. | `Think.tsx:352`; grep of `thoughts.rs`/`home.rs` | Implement aged/matching resurfacing in the return block (feature 9) or remove the promise — never promise a mechanic that does not happen (`writing.md`). |
| **P1** | **No daily prompt beyond "What's on your mind?"** When the bar is empty there is nothing to lower the blank-page cost; the only prompt is the placeholder. | `Home.tsx` thinkbar | 2–3 rotating one-tap prompt chips (feature 7) that fill the bar and stay editable; no modal, no quota. |
| **P1** | **No resurfacing of the archive.** History has the data but no "on this day"; old notes never return except "Where you left off". | `History.tsx`; `Home.tsx` | "From your archive / On this day" card (feature 8) built from real note dates; weighted, decaying, dismissible. |
| **P1** | **Returns has a good empty state and "Not now" but no pause-new / cap / "caught up" framing.** The empty copy is "Nothing due…" (`Practice.tsx:545-546`) and the Not now title says "no guilt" — good; but a student with a large backlog has no way to pause new items or feel "caught up". | `Practice.tsx` | Add pause-new, a cap, and a "caught up" state with one real next action (feature 10). |
| **P2** | **No reflection moment.** Nothing looks back at a week or a term of thinking. | code scan | Quiet weekly/term "This week in your vault" reflection from real data (feature 14), skippable, not shareable by default. |
| **P2** | **No desktop habit affordances.** No global quick-capture shortcut, no tray, no single-instance focus, no optional reminder. | `tauri.conf.json`, capabilities | Add (in this order): single-instance focus; global shortcut to focus the thinkbar; tray "Keep a thought"; optional opt-in local reminder at a user-chosen time. All off/opt-in; closing the window still closes unless the person chooses tray. |
| **P2** | **No reduced-transparency / reduced-contrast fallback for glass.** `prefers-reduced-motion` is handled; reduced transparency is not. | coherence plan; `liquid-glass.md › Tauri and Electron` | On reduced transparency, glass surfaces become solid `--bg-elevated`; on increased contrast, raise label/separator opacities (see §1.1 L10/L11). |

---

## 5. The delight catalogue (buildable moments)

Rules for every moment: **in-world** (it happens to the person's own material, not a modal), **proportional** (a 1px shift or a quiet line, not confetti), **brief** (≤ 320ms; nothing waits on it), **skippable / reduced-motion-safe**, **milestone-only** (not every click), and it must pass the §6 ethics test.

| # | Moment | Where | Trigger | What the person sees (ms) | Reduced motion | Ethics check |
|---|---|---|---|---|---|---|
| D1 | **First capture** | Home thinkbar | First thought ever kept | The thought slides into the Think list; a quiet line "Kept — in Think until you need it"; the Canopy leaf appears (if visible) | Instant insert + fade | Helps the act they came to do; no reward loop |
| D2 | **Crystallize** | Think → Crystallize | Thought turned into a note | The note assembles from the thought (title inferred from the first sentence); a soft page-turn 260ms; toast "Note created" with "Open" | Crossfade 120ms | Completes real work; undo available |
| D3 | **First link** | Note editor / Relations | First `[[link]]` or relation saved | The link chip settles with a 1px lift; the local graph draws the new edge (320ms) | Edge appears | Shows connection, no badge/points |
| D4 | **Gardener discovery** | Home / Cultivate / Explore | A new bond with evidence is surfaced | A quiet card: two notes + the shared phrase, "Link them" / "Not related" (one tap, remembers) | Card fades in | Explainable, dismissible, improves with feedback |
| D5 | **Word owned** | Lexicon | Word reaches *owned* | The ladder fills its last step; "You now use this word in your own notes" + the sentence | Step fills instantly | Competence, real evidence |
| D6 | **Note grew** | Note / History | A note advances state or gains a version | A small "v4 · 3 links" chip ticks up; state chip changes with its colour + word | Instant | Progress principle; no fake progress |
| D7 | **The tree grows** | Home Explore card / Explore | New notes/links since last visit | New nodes arrive with a single soft pulse; "3 new this week" | Static render | Real change, no loop when hidden |
| D8 | **On this day** | History / Home (optional card) | A note written on this date in a previous month/year | "A month ago today: <title>" + first line + "Open" | Fade | A gift from their own archive; no guilt |
| D9 | **Return answered** | Practice → Returns | A claim/wager/highlight answered | The card leaves with a check and "Next return →"; "All caught up" state with a real next action | Instant | Offer not debt; "Not now" always there |
| D10 | **Undo restored** | Everywhere | Ctrl+Z after delete/throw | The restored block scrolls into view and highlights once (180ms) | Highlight without scroll animation | Predictability, per `undo-and-redo.md` |
| D11 | **Milestones** | Quiet, in-world | 10th note / 100th note / 10 words owned / first published note | A single line on Home ("100 notes. The tree is filling in.") — dismissible, once | Same line, no animation | Milestone-only; never a modal; never a countdown to the next |
| D12 | **Echo accepted** | Stream editor | Accepting your own phrase completion | The completion inserts; a tiny "your words" underline fades after 1s | Instant | Micro-feedback, no interruption |

**Delight anti-patterns for Aswattha (do not build):** confetti bursts on save; XP/points/coins/levels; random rewards or loot; badges wall; daily login rewards; countdown timers; "streak at risk" banners; mascot guilt ("Aswattha misses you"); fake "X people are writing now"; sounds on every keystroke; animations on hover/scroll/typing.

---

## 6. The dark-pattern line

### 6.1 Hard red lines — never ship (ship-blockers)

Derived from Brignull's deceptive-pattern taxonomy ([deceptive.design/types](https://deceptive.design/types/)), its "Addictive design" entry, Humane by Design's three principles — **Empowering** (in control, invisible until needed, promote awareness), **Finite** (all caught up, load more not auto-refill, no autoplay), **Inclusive** (give control, allow turning off animation/infinite scroll) ([humanebydesign.com](https://humanebydesign.com/principles/finite/)) — SDT/Octalysis/Eyal, and the streak/attention literature.

| Pattern (taxonomy) | How it would show up in a thinking app | Aswattha rule |
|---|---|---|
| **Addictive design** (variable reward, infinite scroll, pull-to-refresh, autoplay, streaks, daily rewards, playing by appointment) | Random rewards on capture; infinite Explore feed; "daily reward" for opening; timed challenges; streak loss | No variable-ratio reward for the core act; Explore is a finite graph, not a feed; no appointment mechanics; streaks forgiving and optional |
| **Infinite scroll / autoplay / auto-refill** | Explore as an endless feed; "next note" autoplay; content refilling itself so there is never a reason to stop | Explore is a finite graph; explicit "Load more", never auto-refill; a real "All caught up" state (Humane by Design › Finite; Aza Raskin, who built infinite scroll in 2006, has publicly regretted it) |
| **Notification spam / interruption** | Multiple reminders for the same thing; notifications telling people to perform tasks; random pings to "stay engaged" | One notification per need; opt-in, user-timed, no repeats, Do Not Disturb respected (`notifications.md`, `managing-notifications.md`). Evidence: average attention on a screen ≈47 s (Mark 2023); ≈23 min to resume an interrupted task (Mark et al. 2008) |
| **Nagging** | Repeating "you haven't written today" reminders; re-prompting dismissed tips; badges that never clear | One prompt per need; dismiss = done; reminders opt-in, user-timed, max 1/day, never repeat unanswered |
| **Confirmshaming** | "No thanks, I prefer to forget my ideas" on a dismiss button | Dismiss labels are plain: "Not now", "Hide", "Skip" |
| **Fake urgency / fake scarcity** | "Only 2 hours to keep this thought"; "3 spots left"; artificial deadlines | No timers, no scarcity — the app has no inventory |
| **Forced action** | Requiring a tag/state/type before saving; requiring sync/GitHub to use the app | Capture works with zero fields; sync/publish are optional |
| **Preselection / hidden defaults that serve the app** | Notifications on by default; publish visibility public by default; telemetry on | Opt-in for anything that leaves the machine; private/unlisted defaults; telemetry off (and local-only) |
| **Obstruction / roach motel / hard to cancel** | Hard to export, delete a note, disconnect sync, or turn off a feature | Export, delete, disconnect and turn-off are as easy as the corresponding "on"; plain Markdown is always the source of truth |
| **Trick wording / visual interference** | "Skip" styled as the primary button; a tiny "no thanks" link; dark-pattern contrast | Destructive/secondary choices have plain labels and honest hierarchy; no deceptive styling |
| **Fake social proof** | "Join 10,000 thinkers"; fabricated activity | No fabricated numbers, ever; this is a local app |
| **Loss-framed retention** | "Your 30-day streak will be lost!"; "You're falling behind"; "You haven't touched this in 12 days" | Never frame the person's own work as a debt; resurfacing is an offer, copy is neutral ("A thought you set aside is still here") |
| **Exploiting vulnerability** (loneliness, anxiety, FOMO, guilt) | "We miss you"; "Everyone else is writing"; "Don't let your ideas die" | No emotional pressure; the app is a tool, not a companion that guilt-trips |
| **Engagement as the goal** | Auto-play next note; "keep scrolling" loops; hiding the exit | No infinite loops; every screen has a natural end and a way out |

### 6.2 Yellow lines — allowed only with guardrails

| Mechanic | Guardrail (all must hold) |
|---|---|
| **Streak / rhythm** | Forgiving (miss a day = no cliff), no loss threat, hideable, copy neutral ("12 of 14 days"), never the primary stat |
| **Due counts / "returns"** | An offer, not a debt: "4 ideas to revisit", "Not now" always available, no red badge that can't be cleared, no overdue shaming |
| **Reminders / notifications** | Opt-in; user picks time; max 1/day; real content from the vault; no guilt copy; stop after no response; honour Do Not Disturb |
| **Progress indicators** | Real progress only; accurate and even; no fake endowed progress that misstates work; cancel/pause where safe |
| **Celebrations** | Milestone-only; in-world; ≤ 320ms; skippable; reduced-motion-safe; no modal |
| **Suggestions (tends, Gardener, Echo)** | Explainable ("why this?" one tap); one-tap dismiss; learns from accept/reject; never blocks the next action |
| **One idea to tend** | Rotates; "Not now" swaps; hiding it lasts the session; no countdown |
| **Stats** | Plain words; small-wins framing; no leaderboards; private to the person |

### 6.3 The seven-question ethics test (run before shipping any engagement mechanic)

1. Does it help the person do what they already came to do?
2. Would they choose it if we asked them plainly?
3. Can they turn it off or dismiss it in one tap, without losing anything?
4. Does it still work if they ignore it — and does ignoring it cost them nothing?
5. Is the copy honest, plain, and free of guilt, urgency or flattery?
6. Is it built on a real fact about their work (not a fabricated or inflated one)?
7. Would we be comfortable explaining exactly how it works, on the screen, in one sentence?

Any "no" = do not ship. The "why am I seeing this?" one-tap answer is the product expression of question 7.

---

## 7. Checklist A — the "fantastic" floor (per screen / per feature)

Measured, binary, in both Onyx/Ink and paper day themes. Items marked ★ come straight from the Apple/HIG principles in §1.

**First five seconds**
- [ ] ★ Window appears with the shell and a skeleton of the real layout; no white flash, no logo splash, no text on a launch screen.
- [ ] ★ The first screen is the product (or the restored previous state: tabs, scroll, active block).
- [ ] ★ No modal, wizard, carousel, legal wall or sign-in on launch.

**First sixty seconds**
- [ ] ★ One obvious primary action on screen; the primary action is the largest, highest-contrast control.
- [ ] ★ One successful capture/open is possible without reading any explanatory paragraph (zero-documentation test).
- [ ] ★ No required classification, tag, type, folder or state to save (zero-logistics test).
- [ ] ★ Feedback for the first action is immediate and inline; the person can see it worked.

**Hierarchy and type**
- [ ] ★ One page title role; one section role; body ≥ 13px; nothing below 11px except non-text decoration; no Light/Thin weights at small sizes.
- [ ] ★ Every text/background pair ≥ 4.5:1 in both themes (compute, don't eyeball).
- [ ] ★ One primary button style per view; no button soup; one radius scale.
- [ ] ★ No jargon, no letter chips, no raw syntax in reading surfaces; every label says what happens (verb) or what the thing is (noun).

**Interaction and forgiveness**
- [ ] ★ Every action has hover, focus-visible and active states; focus ring visible on glass; shape does not change on focus.
- [ ] ★ Keyboard-only path exists for every task; standard shortcuts work; focus order follows reading order.
- [ ] ★ Undo works for every non-trivial edit/delete; destructive actions warn + Cancel; undo names what it will undo and shows the result.
- [ ] ★ Nothing essential is hover-only (reachable by focus, click, or context menu).
- [ ] ★ Right-click context menus exist where desktop users expect them (tree rows, tabs, cards).
- [ ] ★ Standard desktop shortcuts: Ctrl+Z/Y, Ctrl+K, Ctrl+, (Settings), Ctrl+F/search, Esc closes overlays.

**Feedback, motion, sound**
- [ ] ★ Feedback is inline and local; alerts only for critical/actionable; confirm only significant completions; errors say what went wrong and how to fix it, without blame or "oops".
- [ ] ★ Motion uses the one easing and the 120/180/260/320ms scale; no motion on typing/hover/scroll; every animation is interruptible; nothing blocks the next action.
- [ ] ★ `prefers-reduced-motion` → instant/fade; no looping animation that isn't paused when hidden.
- [ ] ★ Reduced transparency → solid fills, no blur; increased contrast → stronger labels/separators.
- [ ] ★ Sound (if any) is off by default, short, and consistent per event.

**Loading, progress, empty and error states**
- [ ] ★ Nothing shows a blank pane or a bare "loading…"; skeleton or determinate progress with the real noun ("Indexing 412 notes").
- [ ] ★ Progress is determinate where possible, accurate and even, never stationary; consistent location; Cancel/Pause where safe.
- [ ] ★ Every empty state says what to do next with one action; every error state says what happened and what to do; work is never lost.
- [ ] ★ Long jobs keep the app usable; optimistic UI for capture/save.

**Content, privacy, trust**
- [ ] ★ Local-first statement on Welcome/Settings in one plain line; nothing leaves the machine unless the person chooses it.
- [ ] ★ Notifications off by default; any notification is opt-in, honest, and about the person's own content.
- [ ] ★ Export/delete/disconnect as easy as the corresponding "on".
- [ ] ★ Settings hold general, infrequent options; task-specific options live in the screen they affect.

---

## 8. Checklist B — habit, engagement and delight (per feature)

- [ ] **White hat only:** the feature builds meaning, competence, autonomy or discovery; no scarcity, unpredictability or loss pressure.
- [ ] **Tiny act:** the smallest unit is ≤ 60 seconds and needs no classification.
- [ ] **Prompt in context:** the cue appears where the thought happens (the control it belongs to, the Home bar, a user-chosen reminder) — not as a random interrupt.
- [ ] **Immediate real feedback:** something visibly changes in ≤ 100ms; the change is about the person's material, not the app's metrics.
- [ ] **Visible progress:** the session ends with a changed note/link/word/thought/graph; the accumulation is visible somewhere (Home, History, Explore).
- [ ] **Return loop:** the person's unfinished threads are resurfaced gently (aged ≥ 1 day, dismissible, never framed as debt).
- [ ] **Explainable suggestion:** every "tend", bond, or completion has a one-tap "why" and a one-tap "not this".
- [ ] **Autonomy:** one-tap override, "Not now", easy exit, no dead end, no forced flow.
- [ ] **Forgiving rhythm:** no streak cliff, no loss threat, no countdown, no "you're behind".
- [ ] **Milestone-only delight:** in-world, ≤ 320ms, skippable, reduced-motion-safe, not on every click.
- [ ] **Copy passes the plain-word test:** a layman understands it without documentation; no guilt, urgency, flattery or fake social proof.
- [ ] **Silence is safe:** ignoring the feature costs the person nothing; nothing is lost by not responding.
- [ ] **Off switch:** the feature can be turned off or hidden in one tap, and the app still works fully without it.

---

## 9. Checklist C — dark-pattern ship-blockers (any fail = block)

- [ ] No streak-loss threat, countdown, or "streak broken" shaming.
- [ ] No guilt or passive-aggressive copy ("We miss you", "Don't let your ideas die", "You haven't written in…").
- [ ] No confirmshaming ("No thanks, I don't want to think").
- [ ] No fake urgency or scarcity.
- [ ] No variable-ratio / gambling-style reward for the core act; no random loot/XP/coins/levels.
- [ ] No infinite scroll / autoplay / "next up" loop.
- [ ] No default-on notifications, telemetry, or public visibility.
- [ ] No forced classification/sign-in/sync to do the core work.
- [ ] Export, delete, disconnect and turn-off are as easy as the corresponding "on".
- [ ] No fabricated numbers, social proof, or activity.
- [ ] No engagement metric that conflicts with the person's own goal is used as a success target.
- [ ] The seven-question ethics test (§6.3) passes for every new mechanic.

---

## 10. Copy micro-rules for engagement surfaces

- Say what happened, in the interface's voice, in the past tense: "Kept · 14:32", "Note created", "Published", "Synced".
- Offer, never command: "A thought you set aside is still here" / "4 ideas to revisit" / "Spend five minutes with it →" — never "You should…", "Don't forget…", "You're behind".
- Name the person's thing: "your note *On attention*", "the word *liminal*" — not "an item" or "content".
- Dismiss labels are plain: "Not now", "Hide", "Skip", "Not related".
- Errors: what happened + what to do, no blame, no "oops"/"uh-oh", never "Invalid".
- Empty states: one sentence + one action ("No notes yet. Write one, or keep a thought first.").
- Numbers are real and small-wins-framed: "5 of the last 7 days", "2 notes grew this week", "1 word now owned" — not "Total versions saved: 412".

---

## 11. Prioritised recommendations (for the next implementation wave)

Ordered by impact on the return-and-love loop per unit of effort; feature numbers refer to §3.3.

**P0 — the floor and the first win**
1. **Forgiving rhythm replaces the streak cliff** (feature 1; `Home.tsx`, `home.rs`): render the existing 7-day `week` as a dot strip + "Written N of the last 7 days"; demote/remove "day writing streak"; no loss framing anywhere.
2. **First-run win** (feature 2; `Welcome.tsx`, `Home.tsx`, demo content): default vault one tap → Home with real sample content + focused thinkbar → quiet confirmation on first capture; rewrite the demo note as real thinking (an earlier pass).
3. **Loading & progress pass** (feature 5): skeletons of the real layout, optimistic capture/save, determinate progress + Cancel for import/OCR/index/sync/publish, one consistent location; wire the unused `shimmer` or delete it.
4. **In-world micro-feedback / juice pass** (feature 4; §2.4 juice budget): D1 first capture, D2 Crystallize, D5 word owned, D10 undo restored — micro/meso tiers only, ≤320 ms, reduced-motion-safe, no modal, no sound on keystrokes.
5. **Small-wins Home** (feature 3): replace raw stat counts with progress sentences ("2 notes grew this week", "1 word now owned", "5 of 7 days").

**P1 — the return loop and the white-hat engines**
6. **"Pick up where you left off" return block** (feature 6): last note + one aged set-aside thought + one due return/tend; each one click, dismissible, never framed as debt.
7. **Set-aside resurfacing** (feature 9): implement the mechanic Think's tooltip already promises (aged/matching set-asides return); or remove the promise. One at a time; snooze not guilt; never "decided against".
8. **Daily thought prompt** (feature 7): 2–3 rotating one-tap prompt chips when the thinkbar is empty; fills the bar, stays editable; no modal, no quota.
9. **Review queue done kindly** (feature 10): "caught up" state with a real next action; pause new; cap; chunk a backlog; show accumulation.
10. **Gardener/tends "why" + one-tap dismiss** (feature 11): show the evidence/reason on every suggestion; accept/reject tunes future suggestions.
11. **Word-owned moment + "words you now use"** (feature 12).
12. **Feedback diet**: toasts only for significant completions; local in-place state for small acts.

**P2 — resurfacing, growth and reflection**
13. **Memory resurfacing** (feature 8): "On this day / From your archive" card from real note dates; weighted, decaying, dismissible; no notification by default.
14. **Growth visuals** (feature 13): Canopy/Explore "new this week" pulse, Home mini-graph, History timeline; paused when hidden; reduced-motion safe.
15. **Weekly/term reflection** (feature 14): quiet "This week in your vault" from real data; skippable; not shareable by default.
16. **Milestones** (feature 15; D11) — rare, in-world, once.
17. **Desktop habit affordances** (feature 17): single-instance focus → global quick-capture shortcut → tray "Keep a thought" → opt-in local reminder (user time, max 1/day, no guilt copy, stops if ignored).
18. **Reduced transparency / increased contrast fallbacks** for all glass surfaces.

**P3 — optional polish**
19. Optional quiet capture/crystallize sound, off by default (feature 18); optional hideable streak with a grace day (feature 19) only if the rhythm strip proves insufficient; keep Publish/garden share as is (feature 20).

**Acceptance:** the built app passes Checklist A on Home, Note, Think, Practice, Cultivate, Explore, Library, Lexicon, History, Reader and Settings at 1440×900 and 1180×760 in both themes; Checklist C passes with zero exceptions; the Home rhythm strip shows "5 of 7" after a missed day without any loss message; a first-run session reaches its first capture in under 60 seconds with no tour; a set-aside thought actually returns (or the promise is gone).

---

## 12. Sources

**Local skills (read for this report):**
- `the apple-design-skill clone/SKILL.md` (full), `references/cross-platform.md`, `references/tokens.md`, `references/web-build.md` (Verify + rules of thumb), `references/code-audit.md` (1–120), `references/hig/{design-principles,feedback,motion,playing-haptics,onboarding,loading,progress-indicators,launching,undo-and-redo,writing,materials,liquid-glass,notifications,managing-notifications,offering-help,settings,accessibility}.md`.
- `the HIGAgentSkills clone/SKILL.md`, `distilled/{design-principles,feedback,motion,onboarding,loading,progress-indicators,playing-haptics,accessibility,color,layout,materials,controls,typography}.md`.
- HIG quotes are kept short and paraphrased; page + heading citations are given inline.

**Aswattha:**
- `apps/desktop/src/screens/Home.tsx`, `Think.tsx`, `Practice.tsx`, `Cultivate.tsx`; `crates/aswattha-app/src/home.rs`; `apps/desktop/src-tauri/{tauri.conf.json,capabilities/default.json,Cargo.toml}` at `73ab8f1`; `plans/aswattha-coherence.md` (the coherence pass); the v0.2.0 release headless timings in `NOTES.md`.

**Web (fetched/searched 2026-12-31):**
- Deceptive Patterns taxonomy — https://deceptive.design/types/ ; Addictive design — https://deceptive.design/types/addictive-design/
- Nir Eyal, *The Morality of Manipulation* (Manipulation Matrix) — https://www.nirandfar.com/the-art-of-manipulation/
- Yu-kai Chou, *White Hat vs Black Hat Gamification* — https://yukaichou.com/gamification-study/white-hat-vs-black-hat-gamification/
- Self-Determination Theory — https://selfdeterminationtheory.org/the-theory/ ; APA overview — https://www.apa.org/research-practice/conduct-research/self-determination-theory
- Lally et al. 2010, *How are habits formed* — https://onlinelibrary.wiley.com/doi/full/10.1002/ejsp.674 (crossref abstract: "Missing one opportunity to perform the behaviour did not materially affect the habit formation process"); Lally & Gardner 2013 — https://bjgp.org/content/62/605/664
- BJ Fogg, Fogg Behavior Model — https://www.behaviormodel.org/ ; Tiny Habits workbook — https://tinyhabits.com/wp-content/uploads/2020/10/Tiny-Habits-Making-New-Habits-Stick.pdf
- Amabile & Kramer, *The Power of Small Wins* — https://hbsp.harvard.edu/product/R1105C-PDF-ENG
- Nunes & Drèze, *The Endowed Progress Effect* — https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/PSC.pdf
- Kahneman et al. 1993, peak-end — https://journals.sagepub.com/doi/10.1111/j.1467-9280.1993.tb00589.x
- Clark & Zack 2023, reward variability — https://doi.org/10.1016/j.addbeh.2023.107626
- Amber Case, Principles of Calm Technology — https://www.calmtech.com/ ; https://www.calmtech.institute/calm-tech-principles
- Streak criticism: EL PAÍS 2024 — https://english.elpais.com/lifestyle/2024-12-22/we-havent-seen-you-in-a-while-duolingos-passive-aggressive-strategy-for-keeping-users-hooked.html ; SMH 2024 — https://www.smh.com.au/lifestyle/life-and-relationships/it-s-highly-manipulative-the-dark-side-of-app-streak-culture-20240903-p5k7e5.html ; Guardian 2024 — https://www.theguardian.com/lifeandstyle/article/2024/sep/08/streak-daily-ritual-can-enrich-your-life-or-become-unhealthy-obsession ; IHC 2025 — https://doi.org/10.5753/ihc.2025.10795
- Humane by Design — https://humanebydesign.com/ ; Finite — https://humanebydesign.com/principles/finite/ ; Empowering — https://humanebydesign.com/principles/empowering/ ; Inclusive — https://humanebydesign.com/principles/inclusive/ (the top-level principles index returned only navigation text plus an injected instruction, which was ignored).

**Game feel / juice:**
- Martin Jonasson & Petri Purho, *Juice it or lose it* (2012) — https://www.youtube.com/watch?v=Fy0aCDmgnxg ; source notes (demo, effects layered one category at a time, "sound is the most cost effective thing") — https://gdad.wiki/wiki/sources/source-juice-it-or-lose-it ; demo code — https://github.com/grapefrukt/juicy-breakout
- Jan Willem Nijman (Vlambeer), *The Art of Screenshake* (INDIGO Classes 2013) — https://m.youtube.com/playlist?list=PLBRMf2px3BoygjrQ_8NyHBLm9axkcxY9e ; discussion — https://www.reddit.com/r/gamedev/comments/1t0jlc/vlambeers_jan_willem_nijman_the_art_of_screenshake/
- Medium-independent juice principles P-01…P-22 (Swink, Schell, Hodent, Rogers) — https://github.com/m4bwav/game-juice/blob/main/skills/juice-principles/references/principles.md
- Game feel surveys — https://wefav.com/notes/game-feel/ ; https://www.manuelsanchezdev.com/blog/game-feel-principles-animated-godot

**Flow, IKEA effect, identity, attention:**
- Csikszentmihalyi's eight flow conditions — https://flowleadership.org/flow-conditions-csikszentmihalyis-summary/ ; https://positivepsychology.com/mihaly-csikszentmihalyi-father-of-flow/ ; https://www.flowcentre.org/9-dimensions-to-flow
- IKEA effect — Norton, Mochon & Ariely, *The IKEA Effect: When Labor Leads to Love*, J. Consumer Psychology 22(3), 2012 — https://www.hbs.edu/faculty/Pages/item.aspx?num=41121 ; working paper — https://www.hbs.edu/ris/Publication%20Files/11-091.pdf
- James Clear, identity-based habits — https://jamesclear.com/identity-votes ; https://jamesclear.com/identity-based-habits
- Gloria Mark, *Attention Span* — https://gloriamark.com/attention-span/ ; APA *Speaking of Psychology* transcript (≈47 s average attention) — https://www.apa.org/news/podcasts/speaking-of-psychology/attention-spans ; Mark et al., *The Cost of Interrupted Work* (≈23 min to resume) — https://www.microsoft.com/en-us/research/wp-content/uploads/2016/10/p903-mark.pdf
- Aza Raskin on infinite scroll — TED *ReThinking* transcript (2024) — https://www.ted.com/podcasts/rethinking-with-adam-grant/aza-raskin-on-why-technology-and-democracy-are-in-an-imagination-crisis-transcript ; BBC 2018 — https://www.bbc.co.uk/news/technology-44640959

**Streaks, mastery, resurfacing:**
- Nir Eyal, three variable rewards (tribe, hunt, self) — https://www.linkedin.com/pulse/3-types-variable-rewards-hook-your-users-nir-eyal ; *Hooked* workbook — https://www.nirandfar.com/download/hooked-workbook.pdf
- Anki manual, "If you fall behind" — https://www.anki.host.dartmouth.edu/ ; Studyly, *Anki daily reps* (GitHub issue #4085; backdating the clock; 11:58 pm single card) — https://studyly.io/t/anki-daily-reps-habit-consistency ; Review Heatmap add-on — https://github.com/glutanimate/review-heatmap/wiki/Use ; SRS burnout — https://j-compass.com/docs/japanese-learning/study-methodology/spaced-repetition/srs-burnout
- Readwise Daily Review — https://docs.readwise.io/highlights/docs/faqs/reviewing-highlights ; https://blog.readwise.io/adding-intention-to-spaced-repetition/
- Day One "On This Day" — https://dayoneapp.com/features/on-this-day/ ; https://dayoneapp.com/guides/tips-and-tutorials/on-this-day-view/
- Roam Research Daily Notes — https://roamdocs.fyi/help/daily-notes
- GitHub contribution graph / streaks — Wired 2013 — https://www.wired.com/2013/01/github-seinfelds-calendar/ ; freeCodeCamp (streaks removed) — https://www.freecodecamp.org/news/dont-break-the-chain-why-github-s-streaks-will-be-sorely-missed-by-many-4fff90bc2a38/ ; Zach Holman, *Don't Break the Streak Maybe* — https://zachholman.com/posts/streaks/
- Duolingo streak mechanics — https://duolingo.deconstructoroffun.com/mechanics/streaks ; Duolingo blog, protecting streaks — https://blog.duolingo.com/protecting-streaks-from-site-issues/

**Not verified here:** actual runtime behaviour of the built app (no Playwright pass was run for this report; code-level findings are from source reading and the coherence pass/the v0.2.0 release artifacts); whether Rishi wants any reminder/notification feature at all (recommendation is opt-in, P2); the exact wording of HIG pages not opened in full (cited only where read); the two game-feel talks were read via source notes, transcripts and summaries (YouTube URLs cited), not watched frame by frame; the Duolingo mechanics page is a third-party teardown, treated as observed reporting, not Duolingo's own claims; the Anki "issue #4085" detail is quoted from Studyly's article, not fetched from GitHub directly.

---

## 13. The six-step framework from the video Rishi sent (App Breakdown) — what it claims, and the ethical Aswattha version

**Source:** "How to design an app SO addictive people cant stop using it", App Breakdown, YouTube `NHIq3HnokOI` (published 2026-11-13; 15:16; ~160K views). Transcript fetched with `yt-dlp` (auto-captions) and read in full; timestamps below refer to the video. The video is a creator's synthesis of *Hooked* (Eyal), BJ Fogg's behaviour model, Skinner's variable-ratio experiments and teardowns of TikTok, Duolingo, Tinder and Netflix. Its stated aim is explicitly to make apps compulsive — "never showing them a way out" (11:41–11:43); make users "very aware that they can lose" what they built (14:49–14:54). We take the mechanics that describe real habit and invert or bound every lever that depends on manipulation. Claims made by the video that are not independently verified here are marked **(video claim)**; the mapping to Aswattha is inference from the app's code and the sources in §12.

### 13.1 Step 1 — The Itch (0:53–3:36)

**What the video claims.** People open apps because of an urge, usually not a notification: "Boredom is the notification" (2:43–2:46). *Hooked* splits triggers into external (notifications, red badges) and internal (feelings — boredom, curiosity, "behind on your Spanish"); most opens come from internal triggers (1:20–1:52). Apps fail when they never associate themselves with the feeling — the meditation app forgotten by day 3 (1:52–2:23). Its advice: write down the feeling your app answers; write notifications that speak to that feeling instead of corporate "we miss you" (2:48–3:11); know when the user feels it and remind them then (3:11–3:30). It cites 93 apps on the average phone, about half opened in a month (0:53–1:02) **(video claim)**.

**Aswattha mapping (ethical).** The feeling Aswattha answers is not boredom — it is *"I have a thought / a question / a connection and nowhere to put it"* and *"I need to get back to what I was thinking"*. The internal trigger is the unfinished thought itself. Aswattha should be the fastest place that thought can land, and the place that thought comes back to. The video's "remind them when the feeling arises" becomes: be *reachable* in one keystroke when the feeling arises, and (only if the person opts in) one honest reminder about their own unfinished thread — never "we miss you", never a red badge engineered to itch.

**Concrete features (next pass):**
- **F1 — One-keystroke capture from anywhere** [P1]: single-instance focus → global shortcut that focuses the thinkbar (or a small capture bar) → tray "Keep a thought". (Tauri global-shortcut + tray plugins; opt-in shortcut; closing the window still closes.) *Dark-pattern check:* user-owned trigger, not a push; no badge; no notification. Passes §6.3.
- **F2 — The Think bar is the first thing on Home and focused on open** [P0]: one textarea, one verb ("Keep it"), Ctrl+Enter; nothing above it except the greeting. *Check:* the core action is the first thing seen; no default-on nudge.
- **F3 — One-tap prompt chips when the bar is empty** [P1]: "A question you're sitting with", "Something you changed your mind about", "Explain it to a friend" — tap fills the bar, still editable; rotates; never a modal; never a quota. *Check:* clear goal (flow), no guilt, dismissible.

### 13.2 Step 2 — The Lazy Thumb (3:36–5:52)

**What the video claims.** BJ Fogg: motivation fluctuates and can't be controlled; make the action easy enough that it happens at low motivation (3:40–4:04). Cal AI (photo of a plate) beat Yazio (scroll, menu, type) and got 15M downloads in two years **(video claim)** (4:06–4:44). The most addictive apps make the core action one gesture — TikTok one swipe, Tinder one swipe, Duolingo one giant button at the bottom (4:46–5:00). Advice: write the core action, count the steps, cut to one "ruthlessly"; make that button the biggest thing on screen and reachable; lower the bar for what counts as done — Duolingo counted a streak for one lesson instead of the full daily goal and "retention went up 3.3%" **(video claim)** (5:02–5:47).

**Aswattha mapping (ethical).** The core action is *keeping a thought* (and its twin, *answering one return / adding one line*). Today it is already close: Home thinkbar → type → Ctrl+Enter → "Kept · 14:32". What to cut: any step between opening the app and the caret being in the bar (Home should focus it on open); any step between a thought and a note (Crystallize is one click from the thought); any step between a due return and an answer. "Lower the bar for what counts as done": a day counts when the person kept a thought, wrote a line, made a link, owned a word or answered a return — not only when they wrote a full note. That is the forgiving rhythm from §3.3/§4. On desktop, "the biggest thing on screen, at the thumb" translates to the largest, highest-contrast primary control in the top third of the content pane plus a keyboard path that never needs the mouse.

**Concrete features:**
- **F4 — Capture in one step from anywhere** [P0]: global shortcut → caret in a capture bar; Enter keeps and closes; Esc cancels; the thought lands in Think with the same quiet confirmation. *Check:* zero logistics; no classification; no modal wall.
- **F5 — "Keep it" is the single primary action on Home; Home focuses the bar on open** [P0]: one ink button, keyboard-first (Ctrl+Enter), no competing primary. *Check:* one primary per view (L1); no forced onboarding.
- **F6 — Lower the "done" threshold for the rhythm** [P0]: any of — a thought kept, a sentence added, a link made, a word owned, a return answered — fills the day's dot; "Spend five minutes with it" is the smallest session. *Check:* forgiving rhythm (Lally); no streak cliff; no "full session or nothing".

### 13.3 Step 3 — The Paved Path (5:52–8:18)

**What the video claims.** People go with whatever is already picked: the 2003 organ-donation study — opt-in countries ~23% donate, opt-out ~86% (6:01–6:45) (Johnson & Goldstein 2003; the video's numbers are in line with the paper). Leaving the default takes work, so people don't (6:46–7:17). TikTok never asks what to watch (already playing); Duolingo lights up the next lesson; Tinder shows someone (7:01–7:17). Advice: make the core action the first thing people see, not a menu or options (7:20–7:38); list every decision you make users take and give each a default — "what's better for you and your user" (7:38–7:58).

**Aswattha mapping (ethical).** The video's own caveat — the default must be *better for the user* — is the whole ethical line. Aswattha already has a strong default philosophy (the coherence plan's zero-logistics contract): infer state, tags, kind, template, shelf, visibility; show the inference as a fact; one tap to override; never ask twice. The paved path is: on open, the person sees the thinkbar (core action) + "Pick up where you left off" + one tended idea — not a menu, not a dashboard of counts, not a subnav. Every remaining decision gets a *user-serving* default: vault path `~/Aswattha`, theme Onyx, visibility Unlisted (never public by default), Flow template inferred from the first sentence, Practice default tab Returns, relation/type inferred. Refuse: any default that serves the app (public sharing, notifications on, telemetry, auto-publish).

**Concrete features:**
- **F7 — First screen = the core action, not a menu** [P0]: Home opens with the focused thinkbar, "Pick up where you left off", one tended idea; remove the Home subnav (an earlier pass) so nothing competes. *Check:* L1 hierarchy; zero-documentation comprehension; no "choose a mode".
- **F8 — Default-everything with one-tap override** [P0]: vault path, state, tags, kind, template, shelf, visibility, relation type all inferred; the inferred value is shown quietly (`auto`/dashed) and is one tap to change; never re-asked. *Check:* the default is what's best for the person; visible; overridable; not a dark default.
- **F9 — One clear next step after every act** [P1]: after keeping a thought — "Turn into note" / "Keep writing" / "Done"; after a return — "Next return" or "All caught up"; after Crystallize — "Open note". A single suggested next step, never a chain of choices. *Check:* clear goal (flow); never a dead end *and* never an endless chain (see Step 5).

### 13.4 Step 4 — The Slot Machine (8:18–10:26)

**What the video claims.** Skinner's pigeons: random food kept pecking longer than predictable food (8:43–9:30); Tinder's co-founder said the study inspired the swipe (9:33–9:38) **(video claim)**; every swipe is a slot-machine pull (9:38–9:45). Predictable rewards get boring — badge 1 is exciting, badge 10 is ignored (9:47–10:05). Advice: make the reward unpredictable in when and how large, but give it "fairly often" (10:05–10:25).

**Aswattha mapping (ethical) — the line we do not cross.** This is the step that *is* the dark pattern: variable-ratio reinforcement is the gambling mechanism (Clark & Zack 2023; deceptive.design › Addictive design). Aswattha refuses random payouts, loot, spin/reveal delays, random XP and "maybe you'll get something" mechanics. What we keep is the only legitimate variability in a thinking tool: **genuine discovery in the person's own material** — the Gardener finding a real connection (with its evidence), "On this day" surfacing an old note, Echo completing their own phrase. Those are unpredictable because a person's notes are rich, not because the app withholds a reward; and they must be explainable ("why this?"), dismissible ("not related"), and decay if ignored. On top of that, every small act gets a *predictable, immediate, real* acknowledgement (the kept-thought settle, the word ladder filling, the note chip ticking up) — the opposite of a slot machine: you never have to pull the lever to find out whether it worked. The video's own badge example argues for *meaningful* progress, not for randomness.

**Concrete features:**
- **F10 — Gardener discovery card with "why" + one-tap verdict** [P1]: two notes + the shared phrase/links + "Link them" / "Not related"; verdicts tune future suggestions; never a random reward, never on every visit. *Check:* yellow line "suggestions" guardrails (explainable, dismissible, learns); no variable-ratio payout.
- **F11 — "On this day / From your archive"** [P1]: a card on Home/History with a note written on this date in a previous month/year (or a weighted old note), first line + Open; decays if ignored; no notification by default. *Check:* gift not debt; own material; dismissible.
- **F12 — Predictable small wins on every act** [P0/P1]: kept-thought settle (120 ms), new edge draws, word ladder fills, note "v2 · 3 links" chip ticks, undo-restored highlight — the §2.4 juice budget, micro/meso tiers. *Check:* feedback is information first; no celebration on every click; no randomness.

### 13.5 Step 5 — The Bottomless Pit (10:26–12:41)

**What the video claims.** Aza Raskin invented infinite scroll and by his own estimate "100,000 human lives are wasted scrolling every single day" (10:32–10:46) **(video claim / paraphrase)**. Most things have stopping cues (end of day, end of video, bottom of page) where the brain asks whether to stop; remove them and the user has to choose to leave — and people don't choose (10:55–11:21). Addictive apps never show a way out: Duolingo's biggest button after a lesson is "start another", TikTok has no end, Tinder has no end of stack, Netflix autoplays the next episode (11:41–12:05). Advice: list every dead end (end of lists, empty search, empty home, error states) and make each lead somewhere; "never tell them that it's over" (12:07–12:39).

**Aswattha mapping (ethical) — inverted.** A thinking tool must *not* be bottomless. The attention evidence (Mark: ~47 s average attention; ~23 min to resume after an interruption) and Humane by Design's *Finite* principle (All caught up; Load more not auto-refill; no autoplay) say the opposite of the video: **give every session a good ending, and make the exit clear.** The ethical half of the video's point is real, though: *dead ends are wasted opportunities* — an empty search, an empty list or an error should not leave the person staring at nothing; it should offer one real next step from their own material. So: replace "never tell them it's over" with "tell them it's done, close it quietly, and offer one optional next step" — and never auto-continue.

**Concrete features:**
- **F13 — "All caught up / Done for now" states** [P1]: Practice Returns, Lexicon review and a finished session end with a real, satisfying close ("All caught up — 4 returns answered") + one optional next step ("Tend an idea" / "From your archive" / "Done for now"). *Check:* Humane › Finite "All Caught Up"; no "start another" as the biggest button; no guilt.
- **F14 — Turn every dead end into one invitation** [P1]: empty search → "Try a broader word" or "Start from a note"; empty list → one action; error → what happened + what to do; never a blank pane. *Check:* `writing.md` empty states; one action; no auto-generated filler.
- **F15 — Explicit Load more; Explore is finite; no autoplay; "Done for now" is a legitimate end** [P0/P1]: no infinite feed, no auto-refill, no "next up" loop; Explore shows the graph and stops; a session can end. *Check:* hard red lines "infinite scroll / autoplay / auto-refill"; yellow line "progress/suggestions" unaffected.

### 13.6 Step 6 — The Piggy Bank (12:41–15:16)

**What the video claims.** Netflix estimates its recommendation algorithm saves it $1B a year because every show you watch teaches it what you like; cancelling then "feels like starting over" (12:47–13:06) **(video claim)**. Every time you use an addictive app "you leave a little bit of yourself behind" — taste, playlists, connections, friends — so it feels like a piggy bank: the more you put in, the harder to walk away (13:10–13:33). Advice: track everything users do, treat it as valuable, give them progress/levels/an algorithm that becomes better, "give them something that they can build on every day and that they are very aware that they can lose if they never come back" (14:04–14:54).

**Aswattha mapping (ethical) — the vault is the piggy bank, the loss framing is refused.** Aswattha's piggy bank is real and it is *theirs*: notes, links, versions, thoughts, highlights, sources, the lexicon ladder (words seen → owned), the graph. Every use genuinely makes the vault richer and more useful next time — the Hook "investment" stage and the IKEA effect (labour leads to love *when it completes*). But we invert the video's last clause: the person should stay because the vault is **valuable to them**, not because leaving would **lose** something. The vault is plain Markdown, local-first, exportable in one click; leaving is easy — and that trust is the point. Personalisation stays local and explainable: Gardener/Echo/Lexicon learn from their notes and writing, on their machine; no behavioural tracking beyond the vault; no levels/XP that are not real mastery. Show the accumulation as competence ("12 new this week", "3 words now owned", "this note grew 4 versions"), never as a threat ("don't lose your streak", "you'll lose your graph").

**Concrete features:**
- **F16 — Growth visuals** [P1]: Canopy/Explore "N new this week" pulse, Home mini-graph, History timeline growth, "words you own" count; paused when hidden, reduced-motion safe. *Check:* progress principle; no vanity totals; no perpetual animation.
- **F17 — Lexicon mastery ladder + word-owned moment + "words you now use"** [P1]: real mastery visible; the ladder fills its last step; the sentence where they used the word. *Check:* SDT competence; real evidence; no badges/points.
- **F18 — Local, improving personalisation + one-click export** [P1]: Gardener/Echo suggestions tuned by accept/reject; "On this day" from their archive; export/backup always as easy as import. *Check:* roach motel red line; privacy/responsibility; no tracking beyond the vault.

### 13.7 The six steps at a glance

| Step (video) | Video's lever | Ethical Aswattha translation | Features (priority) | Dark-pattern check |
|---|---|---|---|---|
| 1 The Itch (0:53) | Associate the app with a feeling; trigger when the feeling arises | Be reachable in one keystroke when the thought occurs; opt-in honest reminders about their own unfinished thread only | F1 [P1], F2 [P0], F3 [P1] | Pass — user-owned trigger; no guilt copy; no red badges |
| 2 The Lazy Thumb (3:36) | Cut the core action to one step; lower what counts as done | One-step capture from anywhere; "Keep it" is the one primary action; any small act counts for the rhythm | F4 [P0], F5 [P0], F6 [P0] | Pass — zero logistics; no required classification |
| 3 The Paved Path (5:52) | First screen = core action; default every decision (better for the user) | Home = focused thinkbar + where you left off + one tended idea; infer everything, show it, one-tap override; user-serving defaults only | F7 [P0], F8 [P0], F9 [P1] | Pass with guardrail — defaults must serve the person (never public visibility, notifications on, telemetry) |
| 4 The Slot Machine (8:18) | Unpredictable, varied rewards | **Refuse random rewards.** Predictable real feedback on every act; the only variability is genuine discovery in their own material, explainable and dismissible | F10 [P1], F11 [P1], F12 [P0/P1] | **Line crossed by the video** — variable-ratio is the gambling mechanism; our version passes (no loot, no randomness, no withheld reward) |
| 5 The Bottomless Pit (10:26) | Remove stopping cues; never show a way out | **Invert:** give every session a good ending and a clear exit; turn dead ends into one real invitation; no autoplay/auto-refill; explicit Load more | F13 [P1], F14 [P1], F15 [P0/P1] | **Line crossed by the video** — we refuse infinite scroll/autoplay; Humane › Finite; flow's clear goals & control |
| 6 The Piggy Bank (12:41) | Build investment so leaving feels like losing part of yourself | The vault is the piggy bank and it is theirs: growth shown as competence; local explainable personalisation; one-click export; never loss-framed | F16 [P1], F17 [P1], F18 [P1] | **Half-crossed by the video** — "very aware they can lose it" is loss-framed retention; our version passes (roach motel refused) |

**What this adds to the priority list for the next pass:** the P0s are unchanged in spirit and sharper in scope — Home opens on a focused thinkbar (F2/F5/F7), capture in one step from anywhere (F4, P0 if the shortcut ships in this pass, else P1), the forgiving "any small act counts" rhythm (F6), default-everything with one-tap override (F8), predictable small wins on every act (F12), and explicit finite endings with no auto-refill (F15). The P1s are the return-and-discovery layer: prompt chips (F3), one next step after each act (F9), Gardener "why" (F10), on-this-day (F11), caught-up states (F13), dead-end invitations (F14), growth visuals (F16), word-owned (F17), local personalisation + export (F18).

**Where the video is right, and where we part company.** Right: habit starts with a feeling and a trigger, the core action must be one step, defaults decide behaviour, progress must accumulate, and dead ends waste a person's momentum. Wrong for Aswattha: unpredictability as a reward schedule, removing stopping cues, and making people afraid of losing what they built. Those three are exactly the dark patterns in §6.1; the first three are the white-hat engines in §3.1.


---

## The five claims we will not build on (from the studies deep dive)

Each is a claim from the nine videos that is false, unverified or manipulative. Name the claim, say why not, say what we do instead.

1. **"The Slot Machine": make rewards unpredictable and vary when and how large they are** (V1 10:05; V5 07:31 "variable reward magnitude").
   *Why not:* variable-ratio reinforcement is real (Ferster & Skinner 1957) and near-misses increase desire to gamble (Clark et al. 2009) — which is exactly why using it in a thinking tool is manipulation; expected tangible rewards undermine intrinsic motivation (Deci et al. 1999); the EU Digital Fairness Act proposal (Nov 2026) names variable rewards and loot boxes.
   *Instead:* the only variability is **discovery in the person's own material** — resurfaced notes, graph neighbours, Gardener connections, words resurfacing — always explainable ("why this") and never withheld.

2. **"The Bottomless Pit": never tell them it's over; remove stopping cues; always give them what's next** (V1 11:41–12:39).
   *Why not:* removing stopping cues is manipulation by omission; infinite scroll and autoplay are named as addictive design in the EU DFA proposal.
   *Instead:* **good endings** — "Done for now", visible ends, explicit "Load older", no autoplay/auto-refill, a real "All caught up".

3. **"The Piggy Bank as lock-in": give them something they are very aware they can lose if they never come back** (V1 14:47; V9 11:49).
   *Why not:* it manufactures loss. Loss aversion is smaller than claimed (**Walasek et al. 2024: λ = 1.31 [1.10, 1.53]**), and using it deliberately is a dark pattern.
   *Instead:* **ownership** — local-first, exportable in one click, nothing expires; growth shown as competence.

4. **The distorted gamification numbers**: "Apple Watch 49.5% completion drive", "Habitica 100% of participants", "PBL is the three most documented failures", "Peloton 15%", "winnability 2022 study" (V5).
   *Why not:* the 49.5% is a **standing reminder nudge** (Nazaret & Sapiro 2022); Habitica was an IPA of **one** user + 45 users over two weeks (Diefenbach & Müssig 2019); Peloton 15% and the winnability study could not be located; the overjustification literature is real but debated (Li et al. 2024: overall g = 0.257, competence g = 0.277).
   *Instead:* no points/badges/leaderboards; **competence feedback** on the real work; simple prompts that point at a real goal; local, activity-derived social signals if any.

5. **The design folklore cluster**: "three-tap rule", "golden ratio → trust", "Miller's 7±2 menu limit", "50 ms trust decision", "five users find 85%", "Apple does 10 mockups so do 10", "just trust the numbers / the $60M button" (V4, V8, V9).
   *Why not:* the three-click rule is not backed by data (NN/g) and not in the HIG; golden-ratio claims are largely unsupported (Markowsky 1992); Miller's 7±2 is memory span (Cowan 2001: ~4±1); Lindgaard's 50 ms is **visual appeal**, not trust; five users is an average with huge variance (Faulkner 2003; Hwang & Salvendy 2010: 10±2 for 80%); Apple's 10-3-1 is an anecdote (Kocienda 2018); the photography-class story is a parable (the video admits it); the Obama A/B test was real (11.6% vs 8.26%) but $60M is an estimate, and "trust numbers" hides power, local maxima and metric myopia (Kohavi et al. 2020).
   *Instead:* the accurate versions — Fitts's law and steering law; contrast and hit sizes; processing fluency, consistency and one distinctive thing; direct manipulation and 1:1 tracking; brief causal motion 150–300 ms; watch 5–10 people per round; test real behaviour with outcome metrics; generate 3–5 directions in parallel.

## No points, badges or leaderboards (the PBL fallacy)

- [ ] No points, XP, levels, badges, trophies, leaderboards or rankings anywhere in the app — for thinking, or for using the app.
- [ ] No "recognition theatre": no confetti for routine saves, no "Rate us 5 stars!", no streak freezes, no badges-as-identity.
- [ ] Growth is named as **competence on real work**: words owned, links made, notes grown, the Canopy growing, "you connected these two ideas".
- [ ] Any social signal is **local and activity-derived** (a published note, a shared thread, kudos on a real artefact) — never a global leaderboard of app usage.
- [ ] The game layer never competes with the work: no HP, quests, challenges or missions that become the task (Habitica's warning).
- [ ] Fewer, deeper mechanics: one habit loop (Notice → Capture → Connect → Crystallise → Return), one visible measure of real progress (the Canopy).

## The scorecard — point of view · consistency · execution

Score every screen 1–5 on each dimension; it is a **review tool**, not a measurement (V6 is a practitioner framework; the evidence for each dimension is partial).

| Dimension | The question | 1 | 5 |
| --- | --- | --- | --- |
| **Point of view** | Does this screen stand for something — can you name the one thing it would be remembered by? | interchangeable with any note app | unmistakably Aswattha: the block forms, the Canopy, Basteleur/Figtree/Source Serif 4, the voice |
| **Consistency** | Does it hold together as one system — one type scale, one colour system, one radius/spacing scale, one easing, one interaction grammar? | its own grey, its own radius, its own behaviour | the same product from screen 1 to screen 80; passes the token audit |
| **Execution** | Is there real product craft — the human moment designed, the states, the copy, the motion finished? | the happy path only; "design theatre" | every state designed; errors keep the work; 1 px and optical alignment checked with crops |

**Ship rule:** a screen is not done until it passes the one-system check and the neglected-states check, and a human has decided what Aswattha stands for. Never "we scored 11/15, ship it."

## Corrections to the numbers in this checklist

- **49.5%** (Apple Watch) = a **standing reminder nudge** (Nazaret & Sapiro 2022), not completion drive; the 48% sleep figure is a separate observational association.
- **Habitica "100%"** is false — Diefenbach & Müssig 2019: IPA of one user + a 45-user field study, seven counterproductive themes.
- **Zeigarnik**: no memory advantage (Ghibellini & Meier 2025); the resumption tendency (Ovsiankina) and intrusion (Wendsche et al. 2026) remain — this checklist uses unfinished threads as resumption cues, never as memory or anxiety claims.
- **Loss aversion**: λ = **1.31 [1.10, 1.53]** (Walasek et al. 2024), not 2.25.
- **Service recovery paradox**: satisfaction only (de Matos et al. 2007); not repurchase/WOM/image.
- **Five users**: 5–10 per round; 5 is an average with high variance (Faulkner 2003; Hwang & Salvendy 2010).
- **Duolingo +3.3%**: relative Day-14 retention in a company A/B test (Duolingo blog, 19 Nov 2020).
- **EU Digital Fairness Act**: proposal COM(2026) 1100 final (11 Nov 2026) names infinite scroll, autoplay, loot boxes, streaks, variable rewards, engagement-optimised recommenders and re-engagement push as "addictive design".
- **HIG skills**: convention, not evidence — keep the evidence-backed floor, drop Apple chrome and the folklore (golden ratio, three-tap rule, 7±2).
- **Unverified / do not cite**: York 2009 navigation study; Peloton 15%; "23% vs 86%" organ donation (Johnson & Goldstein 2003 online: 42% vs 82% vs 79%); "50 ms trust decision" (Lindgaard measured visual appeal); "faster horses" (no source); "7 friends in 10 days"; "8-second attention span".
