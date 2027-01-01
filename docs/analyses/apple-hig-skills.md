# The Apple HIG skills — what is evidence, what is convention, what is Apple's taste

**Sources:** [apple-design-skill](https://github.com/dickwu/apple-design-skill) (464-line SKILL.md, 124 HIG pages in Apple's own wording, `tokens.md` with source classes, `liquid-glass.md`, `cross-platform.md`, `code-audit.md`, `web-build.md`, a WCAG contrast script) and [HIGAgentSkills](https://github.com/justinwetch/HIGAgentSkills) (156 files under `distilled/` + a routing index).
**Type:** platform vendor guidance, curated into two agent skills · **Evidence grade:** B for the accessibility floor; C/D for convention and taste
**Analysed:** 2026-12-31 · full audit table: `docs/research/studies-deep-dive.md` Part 10

## What the skills are

They are **Apple's conventions** — the platform's house style and its accessibility floors — curated well. The `tokens.md` source-class system is genuinely good evidence hygiene: every value is marked **Apple text**, **Computed**, **Skill suggestion** or **Not verifiable here**, with a date. But Apple's HIG is not a research review: it is a platform vendor's design guidance, informed by Apple's testing and by accessibility standards, with a strong aesthetic/strategic point of view (Liquid Glass, SF, the tab bar, the sheet). For Aswattha — a Tauri desktop app, not an Apple app — the job is to separate the **evidence-backed floor** from the **platform convention** from the **Apple-specific aesthetic**, translate the first, take or leave the second, drop the third.

## The audit (18 principles)

| # | Principle | Evidence status | Grade | Aswattha translation |
| --- | --- | --- | --- | --- |
| 1 | **Contrast floors**: ≤17 pt 4.5:1; ≥18 pt or bold 3:1; small text aim 7:1 | WCAG 2.x / contrast-sensitivity research; WCAG 2 formula has flaws (APCA proposed successor) but is the best available standard | B | Hard floor 4.5:1 for all text, 7:1 for small text; compute in the token audit; never colour alone |
| 2 | **Hit regions**: iOS 44×44 pt default / 28 min; macOS 28 default / 20 min | touch-target research (Parhi et al. 2006: ~9.2 mm for thumb use); 44 pt ≈ 7 mm — evidence-informed convention | B− | Desktop ≥24×24 px; 44 px for primary/touch-like; never icon-only without label/tooltip |
| 3 | **Dynamic Type / minimum sizes**: 17 pt body, 11 pt min iOS; 13 / 10 macOS; avoid thin weights at small sizes | legibility research (size, weight, contrast, line length); Apple's scale is tuned convention | B− | One 8-token scale; min 11.5 px; no thin weights at small sizes; Figtree + Source Serif 4 + Basteleur + JetBrains Mono (not SF) |
| 4 | **Motion**: brief, precise, causal; reduced-motion alternatives; no gratuitous animation | JCR 2026 (convex: moderate speed minimises perceived wait); Kluger & DeNisi 1996 (38% negative feedback effects); WCAG 2.3.3; vestibular accessibility | B− | 150–300 ms, one easing, origin from trigger, interruptible, reduced-motion-safe; animate cause and effect only; no loops |
| 5 | **Feedback matched to significance**: confirm significant actions; don't celebrate routine ones; status near the item | Nielsen #1; feedback intervention meta-analysis; Myers 1985; de Matos 2007 | B− | Quiet baseline; celebration only for real milestones; errors always specific; undo for destructive actions |
| 6 | **Loading**: show something as soon as possible; skeleton; determinate progress; let people do other things | Nielsen 0.1/1/10 s; Myers 1985; Card et al. 1991; Doherty 1982 | B | Skeleton in final layout; determinate progress ("Reading your vault · 2,140 notes"); keep the app usable; no dead spinner |
| 7 | **Onboarding**: fast, fun, optional; teach through interactivity; context-specific tips; skip-able | Fröhlich et al. 2021 (perceived usability, small); "teach through use"; no strong retention evidence; Apple convention | C | No tour; first-run win in 10 s; contextual tips near the feature; optional help in Settings |
| 8 | **Consistency & standards**: familiar patterns; same thing looks/works the same everywhere; don't reinvent system controls | Thorndike & Woodworth 1901 (transfer); Norman 1988 (mental models); Reber et al. 2004 (fluency); Nielsen #4 | B− | One interaction grammar across notes/blocks/graph; keep OS-level conventions; one distinctive thing per screen |
| 9 | **Undo / forgiveness / agency**: always provide undo; make destructive actions reversible; confirm only significant ones | Ryan & Deci 2000 (autonomy); Nielsen #9; Shneiderman 1983 (reversible operations) | B− | Undo on archive/delete/edit; text kept on failure; one-tap restore; no "are you sure?" for reversible things |
| 10 | **Privacy in context**: request permission when needed, explain why, don't ask at launch | privacy paradox research; regulation (GDPR, EU DFA); Apple convention | C | Local-only by default; no telemetry; opt-in reminder; no account required |
| 11 | **Materials / Liquid Glass / translucency / vibrancy**: glass on the functional layer; thicker material for text contrast; avoid quaternary labels on thin materials | Apple's 2025 brand direction; legibility concern is real (translucency lowers contrast); no evidence glass improves usability | D/C | Translucency only where it doesn't hurt legibility; opaque surfaces for text; contrast checks on every material; glass as taste, not evidence |
| 12 | **Hierarchy / clarity / deference**: one primary action; let content lead; avoid competing chrome | Treisman & Gelade 1980; visual hierarchy (craft); Hick (RT, not menus); choice overload conditional (Chernev 2015) | B−/C | One filled primary per screen; quiet secondary/tertiary; content first; the Canopy/note is the hero |
| 13 | **Typography**: system fonts on Apple platforms; don't embed system fonts; line length and leading | legibility research; Apple convention (SF); Aswattha uses its own type per brand | B− (legibility) / D (Apple-specific) | Keep legibility rules; keep Aswattha's type system; don't copy SF |
| 14 | **Colour**: semantic colours; system colours; increased-contrast variants; don't rely on colour alone | colour-vision deficiency (~8% of men); contrast; semantic naming is convention | B | Hue accents on true black / warm paper; state always has a non-colour cue; contrast computed per theme |
| 15 | **Icons / SF Symbols**: consistent size, weight, detail; system symbols for common actions | icon comprehension varies; labels improve recognition (Wiedenbeck 1999); SF Symbols is Apple convention | B−/D | Consistent icon set + tooltips + labels where ambiguous; don't copy SF Symbols |
| 16 | **Accessibility**: VoiceOver labels, Dynamic Type, Reduce Motion, hit sizes, focus rings, captions, contrast | WCAG 2.2; motor/visual/hearing research; Apple's accessibility work is a strong convention with real user evidence | A/B | Keyboard reachable; focus rings; reduced motion; contrast; labelled controls; screen-reader labels |
| 17 | **Writing**: plain, verb-led, specific; sentence case; no jargon; errors say what happened and what to do | plain-language research; error-message research; Nielsen #2/#9; convention | B− | Verb-led buttons ("Keep it", "Add a source"); specific errors; no hype/exclamation; zero-documentation labels |
| 18 | **"Golden ratio", "three-tap rule", "7±2", "5 users find 85%"** | **Not in the HIG skills** — design folklore from the videos | X/D | Do not carry these into checklists; use the accurate versions (spacing scale; one-step capture; chunking; 5–10 users per round) |

## What the skills get right (keep whole)

- **Source classes** — every number carries its source and date. That is the pattern for this repository's own docs.
- **Accessibility floors first** — contrast, hit sizes, Dynamic Type, Reduce Motion, VoiceOver. The most evidence-backed part of the HIG and the right craft floor.
- **States and feedback as first-class** — `loading.md`, `feedback.md`, `progress-indicators.md`, `alerts.md`, `onboarding.md`: the neglected states, exactly where the Design Theater paper says AI tools fail.
- **Honesty about what is not verifiable** — e.g. visionOS/tvOS/watchOS sizes "not in this repository".

## What the skills cannot give Aswattha (leave)

- **Apple-specific chrome**: SF Symbols, SF fonts, tab bars, sheets, grabbers, iOS navigation, Dynamic Island, rating prompts, Apple Pay buttons. Aswattha is a Tauri desktop app (Design Law 5).
- **Liquid Glass as an aesthetic**: Apple's 2025 brand direction, not evidence. Aswattha's material language is its own.
- **Platform convention presented as universal law**: "44 pt" is an iOS floor (macOS is 28); "use system fonts" conflicts with Aswattha's brand type; the three-tap rule is not even in the HIG.
- **Evidence claims**: the HIG pages rarely cite studies; where the skills state a mechanism ("consistency reduces cognitive load"), treat it as convention until the underlying research is checked.

## The one-line verdict

**Evidence-backed floor:** contrast, hit sizes, legibility, motion brevity/reduced-motion, loading/feedback, accessibility, undo/error recovery, plain writing, consistency. **Convention/taste:** typography scale values, system fonts/SF Symbols, Liquid Glass, specific control layouts, platform navigation idioms. **Folklore to drop:** golden ratio, three-tap rule, 7±2 as a menu limit, "5 users find 85%" as a law. For Aswattha: **take the floor, keep the craft, drop the chrome, never cite the folklore.**

## Counter-examples

| Don't | Do |
| --- | --- |
| Copy SF Symbols, a tab bar and a sheet into a Tauri desktop app | Keep the OS-level conventions (window controls, menus); use your own icons and components |
| Treat "44 pt" as a universal rule | 24 px minimum on desktop, 44 px for primary/touch-like targets |
| Use system fonts because Apple says so | Bundle Figtree/Source Serif 4/Basteleur/JetBrains Mono; keep the legibility rules |
| Cite "golden ratio" or "three-tap" as HIG science | Markowsky 1992; NN/g — they are folklore; use the spacing scale and one-step capture |
| Copy Liquid Glass onto content | Opaque content surfaces; glass only on functional chrome; contrast checked |
| Trust a HIG page as a study | Check the underlying research (the deep dive shows the trace) |
