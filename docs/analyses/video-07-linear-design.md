# V7 — *Behind The Scenes Of Linear's INSANE Design* (Enrico Tartarotti, with the Linear team)

**Source:** https://www.youtube.com/watch?v=icRjQePEa_A · Enrico Tartarotti · Nov 2026 · 32:56 · Andreas Eldh, Yann-Edern Gillet, Adrien Griveau
**Type:** interview-led teardown · **Evidence grade:** B− for the mechanisms (Fitts, steering law, response times, local-first); D for the anecdotes
**Analysed:** 2026-12-31 · full trace: `docs/research/studies-deep-dive.md` Part 7

## What it says

An interview-led teardown of Linear (issue tracker for developers): **opinionated software** ("not about giving people what they ask for"), **hidden defaults** (due dates live in a submenu; one assignee per issue), the **craft details** (submenu triangles, menu animation origin, tooltip timing, label picker behaviour), the **sync engine** ("no loading screens"), "**know what not to animate**", the **theme system** (3 variables → ~90 colours), the **weekly quality sessions** ("every engineer does one quality fix" for ~2 years), and the AI-era code-review redesign (five directions; "the sum of a thousand of these is what makes a product good").

## Claim by claim

| Claim (timestamp) | Primary source | What it really shows | Grade |
| --- | --- | --- | --- |
| "Building great tools is not about giving people what they ask for"; due dates hidden in a submenu; "we talk a lot to customers but have a strong point of view" (01:29, 02:36, 06:38) | Linear designers; lead-user research (von Hippel 1986; Lilien et al. 2002); say–do gap (LaPiere 1934; Sheeran 2002: r ≈ 0.53); "faster horses" has **no documented source** | users are excellent at describing *problems*, poor at specifying *solutions*; opinionated defaults that serve the goal, with a one-tap override; the rule is "ask about problems, design solutions, hold a point of view" | B− / D |
| "Submenu triangle helps the pointer move to the bottom without closing the menu" (08:55) | safe triangle / safe polygon (Smashing 2023; Aza Raskin); **Fitts 1954**; **steering law** (Accot & Zhai 1997) | menu paths should be forgiving; submenus open toward where the pointer goes; hover-intent delay | B− |
| "Menus animate from the trigger — down-right opens down-right, down-left opens down-left" (09:20) | Heer & Robertson 2007; Bach et al. 2013 (GraphDiaries); **JCR 2026** (convex: moderate speed minimises perceived wait); Material 200–300 ms; HIG `motion.md` | animate from the trigger, 150–300 ms, interruptible, reduced-motion-safe; animate what explains | B− / C |
| "Tooltip: first after ~a second, then instant" (11:41) | practitioner/OS convention; Bailly et al. 2016 (visual menu techniques) | first tooltip ~700 ms, then instant within a hover session; keyboard focus shows it; never essential info only in a tooltip | C |
| "No loading screens; keeps a copy of your workspace locally; sync in the background" (14:58) | Kleppmann et al. 2019 (local-first, position paper); Doherty 1982; Nielsen 1993; Myers 1985 | local-first + optimistic updates is the strongest "feel solid" move | B / C (position) |
| "Knowing what to not animate is even more important; animation everywhere = Christmas tree" (17:24) | Mark 2005/2008; WCAG 2.3.3; Kluger & DeNisi 1996 (feedback can hurt in 38% of effects); Sweller 1988 | animate only causal transitions; no animation on keyboard actions or high-frequency surfaces; no loops | B− |
| "3 variables → 80–90 colours; before, 98 variables per theme" (18:07) | design-system practice; WCAG contrast | tokenised colour with computed contrast; themes as token sets | C/D / B (contrast) |
| "Quality sessions every week: every engineer does one quality fix — two years; the sum of a thousand of these makes a product good" (23:47, 32:06) | progress principle (Amabile & Kramer 2011); small wins (Weick 1984); broken-windows metaphor (contested as policing; practitioner wisdom in software) | a standing, small, winnable craft habit keeps a product coherent | C / B− |
| "Five directions; button placement tried in production with the team" (27:53) | Dow et al. 2010 (parallel prototyping); Jansson & Smith 1991 (fixation) | generate several directions in parallel, try them in the real product | B− / D |
| "Whisper Flow: 700 ms from releasing the key to words appearing (200 voice + 200 model + 200 round trip)" (19:36) | response-time thresholds; trust in automation (Lee & See 2004); algorithm aversion (Dietvorst et al. 2015) | a latency budget is a design decision; trust is lost on the first visible error | B− |

## What we take (concrete details into the ryzhe-design references)

- **Motion**: menus animate from the trigger and open toward the pointer; tooltip first after ~700 ms then instant; one easing, 150–300 ms, interruptible; "know what not to animate" → `motion.md`.
- **Menus and focus**: safe triangle + hover intent; Esc closes and restores focus; arrow keys; keyboard shortcuts everywhere → `components.md`, `spacing-radius.md`.
- **Opinionated defaults with a one-tap override**: hidden due dates → inferred type/state/relations/tags, one-tap override, no forms → `taste.md` (Design Law 1), `components.md`.
- **Local-first, no loading screens**: write locally before UI confirmation; optimistic UI; quiet sync; determinate progress for indexing → `motion.md`, `components.md`, `checklists/polish.md`.
- **Theme system**: three inputs → one measured token set; Onyx/Ink/paper; accent presets → `colour.md`.
- **The craft loop**: one named quality fix per week with a before/after measurement; five directions in parallel for big moments → `taste.md`, `checklists/polish.md`.
- **Latency budget**: capture <100 ms; note open <100 ms local; search <200 ms; sync quiet in background → `checklists/polish.md`.

## What we reject

- "Users don't know what they want, so ignore them" (Linear talks to customers a lot; the real rule is about problems vs solutions).
- The "faster horses" quote as a citation (no source).
- Copying Linear's chrome or its shorthand as a licence to hide things.
- The specific anecdotes as studies.

## Counter-examples

| Don't | Do |
| --- | --- |
| "A user asked for a tag picker on every note, so we added a form." | Tags are inferred; the one-tap override is there when the person wants it; ask users *where they lose thoughts*, not what buttons to add |
| A submenu that vanishes when the pointer crosses a 2 px gap | A safe triangle keeps it open while the pointer moves diagonally toward the submenu |
| A context menu that fades in at the centre of the screen | It scales/fades from the button that opened it, in 180 ms, and can be interrupted |
| Every hover pops a tooltip immediately, covering the UI | First tooltip after ~700 ms; the next one instant; keyboard focus shows it too |
| A spinner while the note saves to the cloud | The note appears instantly in the vault, saved locally; a quiet "Synced" appears when it lands |
| Every list item fades and slides in on scroll | Content is simply there; motion only when something moves or changes state |
| A new grey for each screen | One neutral ramp, contrast computed, Night and Day themes derived from the same tokens |
| "We'll do a polish pass after launch." | Every week, one named quality fix ships with a before/after measurement |
| One mockup, three weeks of polish | Five directions, a day of comparison, one chosen, then polished |
| "The save failed silently." | "Saved locally — sync will retry; your text is here." |

## Bottom line

The best video in the corpus for *how a high-craft team actually works*: almost everything is practitioner evidence, but the mechanisms are grounded in HCI research. The concrete details — menu origin, tooltip timing, safe triangle, hidden defaults, no loading screens, what not to animate, tokens → themes, the weekly quality fix, parallel directions, a latency budget — are now in the motion, component and polish references.
