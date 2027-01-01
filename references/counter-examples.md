# Counter-examples — what NOT to do → what to do instead

The fastest way to learn the taste is to look at the wrong thing beside the right one. Every pair below is a real defect from the app's history or a pattern from the videos, with the fix that shipped, the evidence behind it, and — where a render exists — the before/after image. Images live in `docs/images/`; the before shots are the app at v0.2.0 (the coherence audit), the after shots are the rev-2/rev-3 prototypes and the applied rev-3 screens.

---

## 1. Colour and material

| # | Don't | Do | Evidence | Image |
| --- | --- | --- | --- | --- |
| 1 | Blue-black night `#07070c` with an indigo/sky/violet aurora wash behind every screen | **Onyx** true black `#050505`/`#0b0b0b`/`#121212` (default) or **Ink** soft charcoal; flat neutral canvas + grain | Rishi: "keep it black rather than purply"; slop tell #7 (wash blobs) | `../docs/images/slop-test/night-home.webp` |
| 2 | Cold blue-white day `#F1F5FB` / `#E9EEF7` | **Warm paper** `#f5f1e8` / `#f8f5ee` / `#fffdf8`; warm brown-grey inks; warm shadows | Rishi: "off whitish or slightly paper like… it should feel rich"; day `--faint` 2.71:1 → 5.47:1 | `../docs/images/prototype/home-day.webp` |
| 3 | `--faint` at 3.78:1 (night) / 2.71:1 (day); 230 failing text nodes | Every text token ≥4.5:1; Onyx faint 5.66:1, day faint 5.47:1, day dim 6.82:1 | WCAG 2.x; slop floor 0.1 | `../docs/images/slop-test/slop-test-scorecard.html` |
| 4 | 35–52 glowing dots, glowing chips, coloured drop shadows in chrome | Flat dots; neutral shadows; **glow only in the Canopy** | slop tell #6; ZettelFlow teardown | `../docs/images/rev3/explore.webp` |
| 5 | Glass on the note body over the graph | Opaque `--panel-solid` for content; glass only on the functional chrome (title bar, sidebar, menus, palette) | legibility (translucency lowers contrast); HIG audit D/C for Liquid Glass as evidence | `../docs/images/rev3/note.webp` |
| 6 | 12-hue Charm dots in chrome with no legend | Neutral chrome; Charm hues as **data only** (Canopy regions, block kinds, marks) | "one colour = one meaning"; slop tell #10 | `../docs/images/rev3/home.webp` |
| 7 | Pill everything (56% Library, 48% Reader, 44% History) | Radius scale 5/8/12/18/26 + pill for real pills; squircle shape | slop tell #9 | `../docs/images/prototype/library-night.webp` |
| 8 | A circular-cornered app icon / arbitrary radii per component | n = 5 superellipse path; one squircle radius scale | Rishi: "PLEASE USE SQUIRCLES"; `shapes.md` | `../docs/images/prototype/squircle-brand-4x.webp` · `../docs/images/prototype/squircle-card-4x.webp` |

## 2. Type

| # | Don't | Do | Evidence | Image |
| --- | --- | --- | --- | --- |
| 9 | Inter for 70–85% of the interface | **Figtree** (heavy grotesque from the "addictive." title card) for interface chrome + display headings; **Source Serif 4** for reading/writing (note body 16/1.6, reader 20 px, headings 700 zero tracking); **Basteleur** for wordmark/poster/blockquotes; **JetBrains Mono** for instruments | slop tell #1; Rishi's design law (Inter is banned) | `../docs/images/type/reference-vs-figtree.webp` |
| 10 | Nine sizes with near-duplicates (10/10.5/11/11.5/12/12.5/13/14/15.5/16/24/34/42); 45–82 off-scale nodes per screen | The 8-token scale: 40 / 28 / 20 / 16 / 14 / 12 / 11.5 / 12 mono | slop tells #2, #3; the one scale | `../docs/images/type/home-night.webp` |
| 11 | 8–10.5 px uppercase tracked micro-labels (32 on History) | Minimum 11.5 px; uppercase only for a real label at 11.5 px 600; no decorative eyebrow | slop tell #5; legibility | `../docs/images/rev3/history.webp` |
| 12 | Letter-spaced mono used as decoration (`PERSONAL IDENTITY · RISHI PATEL · UK`) | Plain Figtree for labels; mono only for real data | the chrome ban | — |
| 13 | The wordmark set in the UI sans | Basteleur for the wordmark, matched to the same ascender height | the type specimen | `../docs/images/type/wordmark-basteleur-vs-figtree.webp` |

## 3. Layout, hierarchy, states

| # | Don't | Do | Evidence | Image |
| --- | --- | --- | --- | --- |
| 14 | Empty Home with a menu of options + a form asking the person to classify a note | Home opens on the focused thinkbar; "Keep it" is the default; infer type/state/relations/tags; one-tap override | Design Law 1; Johnson & Goldstein 2003; Khalid et al. 2015 | `../docs/images/before/home.webp` → `../docs/images/prototype/home-night.webp` |
| 15 | Five filled buttons and a carousel on Home | One ink primary ("Keep it"), quiet secondary, one tended idea | von Restorff 1933; Treisman & Gelade 1980; slop tell #14 | `../docs/images/before/home.webp` → `../docs/images/rev3/home.webp` |
| 16 | "Something went wrong." | "This source's file moved. It was in ~/Downloads; it isn't there now." + [Locate file…] [Open folder] | Nielsen #9; de Matos 2007 (satisfaction only); PwC 2018 (C) | `../docs/images/prototype/states-night.webp` · `../docs/images/prototype/states-day.webp` |
| 17 | A full-screen spinner over local data | Skeleton in the final layout; determinate progress ("Reading your vault · 2,140 notes"); the app stays usable | Doherty 1982; Nielsen 1993; Myers 1985; Kleppmann 2019 | `../docs/images/prototype/states-night.webp` |
| 18 | A different empty state on every screen ("No data", "Nothing here yet!", dashed box) | One EmptyState: a plain sentence + one invitation | slop; consistency (Reber 2004; Thorndike 1901) | `../docs/images/prototype/library-day.webp` |
| 19 | A 10-step onboarding that builds a folder tree | Write first; the vault organises around what they wrote; rename/re-link later | Fröhlich 2021; Norton 2012 (completion); Design Law 1 | `../docs/images/prototype/welcome-night.webp` · `../docs/images/prototype/welcome-day.webp` |
| 20 | Paragraphs and raw syntax doing design's job (DNA/mirror, Relations line, History footer, `** == {amber:} ![[ ]]`, `v1 ? ~`, `#000199`, "1 versions") | Plain words, no raw syntax, no letter codes; a block has a form, not a sigil | Design Law 2; slop tell #18 | `../docs/images/before/note.webp` → `../docs/images/block-forms/note-flow.webp` |
| 21 | A custom tab bar, moved back button, novel icons | Native/familiar navigation; spend the one distinctive thing on block forms + the Canopy | von Restorff; Thorndike 1901; Nielsen #4 | `../docs/images/rev3/board.webp` |
| 22 | Cards inside cards (7 in History); 25 radii; 30 z-index values; 6–20 control variants | One radius scale; one surface per layer; ≤8 control variants per screen | slop tells #12, #14 | `../docs/images/before/history.webp` → `../docs/images/rev3/history.webp` |
| 23 | A greeting headline ("Good afternoon."); exclamation marks in UI | No greeting H1; 0 UI "!" | slop tell #16; voice | — |
| 24 | Settings as a long undifferentiated form | Ten sections, plain labels, one column; the night finish and accent swatches as real controls | coherence pass; `../docs/images/rev3/settings.webp` | `../docs/images/before/settings.webp` → `../docs/images/rev3/settings.webp` |
| 25 | "247 cards due — you're falling behind!" | "3 things worth revisiting today — or pause until Monday"; "All caught up." | Cepeda 2006; Roediger & Karpicke 2006; habit checklist | — |
| 26 | "Recording too short — try again." (a first try that punishes) | "Saved — here's the start of your note; add to it whenever you're ready." | Imteyaz 2026 (Design Theater); de Matos 2007 | — |
| 27 | "No thanks, I don't want to grow" | "Not now" — neutral, equal weight | Gray 2018; Mathur 2019 | — |
| 28 | A splash screen over a fragile save | The first screen is the working app; the first capture is saved before anything else | Dietvorst 2015; Lindgaard 2006 (appeal ≠ trust) | `../docs/images/prototype/welcome-night.webp` |

## 4. Blocks, links, sources, relations

| # | Don't | Do | Evidence | Image |
| --- | --- | --- | --- | --- |
| 29 | A kind picker that must be used before a block can be saved; letter sigils (`Q`, `C`, `E`, `~`) | Kind inferred from the sentence as you type; the form shows it; `K` opens a one-tap picker with **Auto** first | Design Law 1 + 7; block-forms pass | `../docs/images/block-forms/block-forms.webp` · `../docs/images/block-forms/forms-day.webp` |
| 30 | A Contrast that reads like any other paragraph | **Two poles with a `VS` lozenge**: the claim (rose-outlined) and the dashed `OPPOSES CLAIM` ghost pole | block forms; `../docs/images/block-forms/kind-picker.webp` | `../docs/images/block-forms/note-flow.webp` |
| 31 | A raw `.md` dump for a PDF or EPUB source | The source in its real format (PDF page, EPUB, image, audio) with locators and dynamic annotations | Design Law 7; block-forms pass | `../docs/images/block-forms/source-annotations.webp` |
| 32 | Relations as a typed-relations text bar | A living strip of chips (verb + target), one-motion relate flow, inline shorthand `contradicts [[X]]`, relation-coloured graph edges | relations pass; `../docs/images/block-forms/relations.webp` | `../docs/images/block-forms/relations.webp` |
| 33 | A note with no visible connections | The note's local graph at its side: neighbours on a ring, branches expandable, same visual language as the Canopy | Design Law 3; ZettelFlow teardown | `../docs/images/rev3/explore.webp` |
| 34 | A submenu that closes across a 2 px gap | Safe triangle + hover intent; opens toward the pointer | Fitts 1954; Accot & Zhai 1997 | — |
| 35 | A context menu fading in at screen centre | Scales/fades from the trigger, 180 ms, interruptible | JCR 2026; Material 200–300 ms; Linear | — |

## 5. Engagement and ethics

| # | Don't | Do | Evidence |
| --- | --- | --- | --- |
| 36 | "We miss you" / guilt notifications | Nothing, or an opt-in line about the person's own thread: "Your note on X is still open." | Lally 2010; Van Essen & Van Ouytsel 2023; EU DFA 2026 |
| 37 | Binary streak that resets to 0 after one missed day | "Written 5 of the last 7 days"; any small capture counts; missed days fine | Lally 2010; Duolingo A/B (+3.3% relative D14) |
| 38 | Random/mystery rewards, loot-box reveals, "variable reward magnitude" | Explainable discovery in the person's own vault ("why this") | Ferster & Skinner 1957; Clark 2009; Deci 1999; EU DFA 2026 |
| 39 | Infinite scroll / autoplay / "never tell them it's over" | "Done for now", visible ends, explicit "Load older" | Raskin mechanism; Mark 2005/2008; EU DFA 2026 |
| 40 | "You'll lose your progress if you don't come back" | "Your vault is yours; export any time; nothing expires." | Walasek 2024 (λ = 1.31); Arkes & Blumer 1985 |
| 41 | "+10 XP for opening a note! Level 4 unlocked!" | "You've connected 3 notes this week — the Canopy grew a branch." | Li, Hew & Du 2024 (competence g = 0.277); Ryan & Deci 2000 |
| 42 | A global "most active thinkers" leaderboard | Local, activity-derived acknowledgement if any ("3 people found this note useful") | Franken et al. 2022; Deci 1999 |
| 43 | "You broke your rings — you're 48% more likely to sleep badly!" | "You've written 4 days this week; the thread is here when you want it." | Nazaret & Sapiro 2022 (a nudge, not rings); observational sleep data |
| 44 | Confetti + "Rate us 5 stars!" after a save | The note settles into the graph with its first neighbour; "1 link — open the thread" | Alaybek 2022; Kluger & DeNisi 1996 |
| 45 | "Set padding to 1.618× because golden ratio" | The 4/8 spacing scale + optical alignment checked with crops | Markowsky 1992 (myth); Gestalt; Design Law 4 |
| 46 | "Hide the feature to stay within 3 taps" | Capture one keystroke from anywhere; command palette for the rest | NN/g 3-click rule false; Fitts 1954 |
| 47 | "We polished one Home screen for three weeks" | Five directions in parallel, test three with five people, ship the winner | Dow et al. 2010; Jansson & Smith 1991 |
| 48 | "We showed 5 people and they said it was great" | Watch 5–10 people try the real task silently; fix blockers; re-test | Nielsen & Landauer 1993; Faulkner 2003; Hwang & Salvendy 2010 |
| 49 | "The model says it added undo and error handling" | Playwright asserts error preserves text and Undo restores it | Imteyaz 2026 (Design Theater) |
| 50 | "Users only have 47 seconds, so make everything swipeable cards" | One thread, one screen, state preserved — protect longer thought | Mark 2005/2008/2023 |
| 51 | A sleek splash over a fragile save | First screen is the working app; first capture saved before anything else | Dietvorst 2015; Lindgaard 2006 |
| 52 | "Never show a way out" in a flow | Every flow has a visible exit; Esc closes; undo restores | Nielsen #3; Gray 2018 |

---

## The five "do" rules that cover most of the list

1. **Delete the decoration; if nothing is lost, it was decoration.**
2. **One loud thing per screen; everything else quiet.**
3. **One system: one scale each for type, space, radius, motion, colour.**
4. **Infer, don't ask; one-tap override.**
5. **If it would make the person feel used if explained, it does not ship.**

For the images' full context (which screen, which commit), see the captions in `docs/images/` and the analyses in `docs/analyses/`.
