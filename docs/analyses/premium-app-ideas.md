# Premium-app ideas — the commodity ceiling, the neglected states, service recovery

**Source:** *The Psychology of Premium Apps* (Tim Gabe, https://www.youtube.com/watch?v=8EAYZe6y3I8, 15 Oct 2026), plus the polish pass's synthesis of the best desktop apps and the HIG floor.
**Type:** practitioner thesis + convergent HCI principles · **Evidence grade:** B− for the principles; D for the borrowed numbers
**Analysed:** 2026-12-31 · checklist: `references/checklists/polish.md` §G

## The thesis

"The brain has no premium detector, but it keeps score quietly of every piece of evidence that a product is good." AI has raised the floor: anyone can get "the AI look" in a day, so good-looking screens no longer clear the **commodity ceiling**. What clears it is **evidence of quality** in three places:

1. **The unglamorous UI gaps AI leaves out** — the neglected states: undo, help, system status, error recovery, offline, slow, long content. (Design Theater: >25% of AI design rationales never reach the interface; 34% for functional requirements — Imteyaz et al. 2026.)
2. **Cohesive experiences across every screen** — not screen 1 next to screen 80; one pattern per state, one word per thing, one behaviour per control.
3. **Service recovery in the worst moments** — a failure handled well leaves the person as satisfied as before, or more (de Matos et al. 2007: **satisfaction only**, not repurchase/WOM/image; holds under specific conditions, McCollough et al. 2000).

## The ideas, translated for Aswattha

### 1. Clear the commodity ceiling

- **Named point of view, logo removed.** Hide the wordmark on every core screen: a viewer can still say it is Aswattha — Basteleur, the Canopy, block-kind forms, the Charm data colours, true-black night.
- **No AI-default look.** Zero hits for the slop list: purple/blue gradient hero, generic glassmorphic card grid, 01/02/03 filler markers, emoji icons, Inter, placeholder "feature tour" copy, lorem ipsum, stock empty-state clip art.
- **The edge shows in small decisions.** Every core flow (Think → Note → Reader → Library → History → Publish) contains at least one inference or automation the person does not manage (state, tags, block kind, relations, reading state, title/author on import).
- **Real content, not a demo tour.** First run and the demo vault show real work, never a tour of the app's own syntax.
- **No stock component-library defaults.** Every control comes from the shared primitives + tokens.

### 2. Fill the unglamorous gaps (the states)

- **Every action leaves evidence within 100 ms** — optimistic paint, an in-progress state, or a toast; never "I tapped and nothing happened".
- **A state matrix for every list/screen** — populated, loading, empty, error, partial, offline, long text, slow network — reachable by a test switch.
- **Loading is designed** — skeleton in the final layout for 100 ms–1 s; a spinner only for short unknown waits; no bare "loading…"; the rest of the app stays interactive.
- **Empty teaches** — tile + title + one plain line + one primary action; never "No records" while still loading.
- **Error is local, specific and actionable** — next to the thing that failed; what happened + what to do + Retry/recovery; no raw `String(e)` or stack trace; one error component everywhere.
- **No "expecting anything instead of nothing"** — every rejected action (too short, too small, duplicate, unsupported) shows what was captured and what to do next.
- **No design theater** — every control's result is visible or undoable; no fake progress; no "Done" toast when the change is not visible.
- **Partial renders** — one failed sub-resource does not block the screen; a quiet inline notice for the missing part.
- **Offline works** — the app opens; every local flow works; sync/publish say "Offline — changes saved locally"; reconnect resumes and shows "Synced".
- **Long text survives** — titles, names, tags, paths truncate or wrap; no overflow at 1100×700 or zoom 150%.
- **Slow network is legible** — progress after 1 s, cancellable, times out with a recoverable message, queued work visible.

### 3. Cohesive experiences across 80 screens

- **One pattern per state** across screens (limit/quota, empty, loading, error, offline, saved, synced).
- **Same word for the same thing everywhere** (note, source, thought, board, vault, version, publish, sync).
- **Same control, same behaviour everywhere** (Esc closes overlays, Ctrl+K toggles the palette, Ctrl+Z undoes, Tab order follows layout, close/confirm patterns match).
- **One visual language, two modes** — the same tokens, type, radii, motion; night and day are two measured answers for the same slots.

### 4. Service recovery in the worst moments

- In the person's most anxious moments (a failed sync, a lost source, a destructive action): **specific advice + a way to reach help + undo**.
- The recovery template: what happened → where it was / what is kept → what to do next → one action.
- **Satisfaction only**: design recovery for the person's satisfaction, not as a growth lever.

## What the evidence supports

| Idea | Evidence | Grade |
| --- | --- | --- |
| Neglected states are where quality is judged | Khalid et al. 2015 (functional complaints >50%, interface 3.4%); Imteyaz et al. 2026 (>25% of rationales unimplemented); Nielsen #1/#9; Kano 1984 | B− |
| Service recovery | de Matos et al. 2007 (satisfaction only); McCollough et al. 2000 (conditions) | B− |
| Cohesion / consistency | Reber et al. 2004 (fluency); Thorndike & Woodworth 1901 (transfer); Nielsen #4 | B− |
| Aesthetic craft matters | Kurosu & Kashimura 1995 (r = 0.589); later studies mixed/bidirectional | B− |
| "Premium = evidence of quality" | processing fluency + Kano; a synthesis, not a single study | C |
| Packaging studies 2010/2021; York 2009; 60%/79% | not located / unverified | D/X |

## Counter-examples

| Don't | Do |
| --- | --- |
| A glossy onboarding over a broken empty state | Every state designed with the same care as success |
| "The AI says it added undo and error handling." | A Playwright check that triggers an error and asserts the text is preserved and Undo restores it |
| "Something went wrong." | "Sync failed — your 3 notes are saved here. [Retry sync] [Export a copy]" |
| Two different end-of-session screens without a counter or date | One template per state: "Used two out of two sessions" |
| A text-only "loading…" | A skeleton in the final layout; determinate progress |
| "No records" while still loading | The empty state teaches: a plain line + one primary action |
| A demo tour of the app's syntax | Real demo content — a real note, a real source, a real thought |
| "Premium" as more polish on the hero | The premium is in the error state: "Your text is kept in Quick note — Try again" |
