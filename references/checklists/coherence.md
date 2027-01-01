# Aswattha coherence checklist — zero-documentation comprehension, zero logistics and the solid-product floor

> Extracted from the coherence plan. Use with the six five-second tests and the solid-product checklist below.

## 0. The two governing rules

Everything below is judged against these two rules. Where the current app fails, it is because a screen asks the user to **read** or to **manage** instead of letting them **look** and **work**.

### Rule 0 — Zero-documentation comprehension

> "there is no fucking visual hierarchy as to what each and everything does..... it does say what does what, but HOW AM I FUCKING SUPPOSED TO KNOW? IM NOT SITTING THERE AND READING ALL OF THAT, I AM NOT READING THE DOCUMENTATION FIRST!!! the design principle we are working on is such that we don't and shouldn't have to read the documentation before knowing what the entire thing is about.... any layman can understand and see what it is about just by looking at it (this doesn't mean removing features... it means we can build a complex product but present it in such a way that we don't have to think about it as much afterwards, everything is connected, people can just look at it and understand and see what it is and how it's working and how they'd be able to use that feature...)" — Rishi, 31 Dec 2026

**Operationalised — every screen must pass these six tests in five seconds, without reading prose:**

| # | Test | How a screen passes |
|---|---|---|
| 1 | **Where am I?** | One page title in plain words (Figtree 900 display 40 px, or a Basteleur poster title) and a one-line purpose in human language — never a paragraph of definitions. |
| 2 | **What is the one thing to do here?** | Exactly one primary button per view (ink pill). Everything else is secondary, ghost, or behind `⋯`. The primary action is the largest, highest-contrast control on the screen. |
| 3 | **What are the things on screen?** | Objects have a recognisable icon and a plain name. No single-letter tiles, no letter codes (`T C S`), no sigils (`v1 ? ~ +`), no mono jargon chips (`12 chapters · neighbours first`). |
| 4 | **What state is each thing in?** | State is a word + colour + dot, used with the same meaning everywhere. Colour is never the only carrier of meaning. |
| 5 | **What happens if I click?** | Hover/focus states change the affordance (border, lift, "Open →"). Cards are obviously clickable; dead ends are impossible; empty and loading states show what to do next. |
| 6 | **Do I need a manual?** | Delete every explanatory sentence that is doing the work of design. If a paragraph explains a concept (DNA, mirror, metabolised, region, flow, relations), the concept is either renamed in plain words, shown visually, or moved to a tooltip/help. |

**Worked example (Rishi's): the Reader "Five ways through" screen.** Today it is five identical 114px cards: 14px title, 10px mono meta, 12px sentence, and rows of coloured letter chips (`T C C C C C +6`, `T S S S S S +6`), under a 13px section title the same size as the card titles. A newcomer must read all five sentences to learn that "T" means thesis and "C" means context. The redesign (prototype `reader` moment, `prototype-1440-reader.png` / `prototype-1180-reader.png`) replaces the text cards with five **visually distinct modes**, each with its own colour, icon and a **live miniature of its shape** (neighbourhood graph, supports/contradicts map, timeline, hub stack, folder region); plain outcome lines; role chips written as words (`Claim · Supports · Counters · Context · Synthesis`); and a real reading panel underneath. You understand each way by looking at it.

### Rule 0.1 — Zero logistics: the app infers, the user writes and thinks

> "I want to optimise this app such that its intuitive and such that the person using this doesnt have to be stuck with the management for the logistics of how this entire thing works, and instead just use it naturally and let the work that they want to get using this." — Rishi, 31 Dec 2026

**Operationalised — no screen may require the user to manage the system's bookkeeping** (classifying, selecting types/states/relations/tags, picking folders/flows, doing formatting). The app infers and does it; the user writes and thinks. **Every inferred default is visible and one tap to override** — inference never traps the user, and never blocks the next action.

**The inference contract (put in the design system, not in each screen):**
1. **Infer from content, not from questions.** State from edit history and links; tags from the note's own words; kind from the file/URL; title from the first sentence; relations from `[[wikilinks]]` and typed bonds already computed by `bonds.rs`; shelf/region from topic.
2. **Show the inference as a fact, quietly.** `Developing · auto`, dashed tags, `Reading` from progress. No modal, no wizard step, no empty required field.
3. **One tap to override.** Clicking the chip opens a small popover; choosing something turns it from `auto` to pinned.
4. **Never ask twice.** Remember overrides per note/source; never re-ask on open.
5. **Advanced controls are demoted, not deleted.** Sigils, typed relations, Stream/Source, templates and manual versions stay reachable from `⋯` or keyboard — features are not removed, their management burden is.

**Zero-logistics audit — every screen, every control that exists only for the system's bookkeeping:**

| Screen | Bookkeeping controls today (receipt) | What the app should do instead | One-tap override |
|---|---|---|---|
| **Welcome** | Vault path input + "Name for a new vault (optional)" field (`Welcome.tsx:68-84`); two equal-weight buttons | Default path `~/Aswattha`; create on one tap; derive vault name from folder name; drop the name field | Path is editable inline; "Open existing" card remains |
| **Home** | "Not now" cycling through `tends`; nothing else | Keep — the system already picks the idea to tend | `Not now` swaps idea; `Spend 5 minutes` opens Think prefilled |
| **Note editor** | 5-state picker (`StateChipEditor`), tag editor, `+ Relation` builder (types: supports/contradicts/expands/example), Stream/Source switch, block-kind sigils (`v1 ? ~ + > = /`), raw block ids (`#000197`), manual "Save version", Focus | State inferred (developing/permanent/fleeting from edits, links, age) and shown `auto`; tags suggested from text (dashed); relations derived from `[[links]]` + `bonds.rs`; kind inferred from sentence shape (question mark → question, quote → evidence, indentation → branch); Stream is the default and only mode, Source in `⋯`; versions auto-checkpointed | Click state chip → popover; click tag → edit; `+ Link a note`; `⋯ → Markdown source`, `Save a version now` |
| **Reader** | "Pick a note" select (`Reader.tsx:130-146`), 5 equal cards with letter chips, "Resume" list | Open the natural way (**Around this note**) immediately for the note you came from; remember last way per note; five ways as distinct visual modes with previews | Click any other way tile |
| **Library** | Add-source form asks Title, Author, Kind, Year, Shelf, Tags, URL, Text (`Library.tsx:510-580`); "New shelf" text input; reading-state selector (Unread/Reading/Finished/Abandoned) in SourceReader; "Drag to record where you stopped"; kind/state filters including zero-count options | Parse URL/file/paste → title, author, year, kind, shelf, tags; reading state inferred from scroll position; only show filter options with items | Click kind/state chip → change; `New shelf` stays as secondary; state chip popover in SourceReader |
| **Source reader** | "Mirror / DNA / Notes" tabs; "Metabolised / Encountered / Unmetabolised" categories; "DNA rebuilt" toast | Rename to plain facts: **In your notes** / **Quoted** / **Not used yet**; one "Overview" panel with the 3 numbers; no DNA vocabulary | Tab to Notes; click a phrase → jump to note |
| **Lexicon** | "Add word", "Add gloss", mastery picker, review queue scheduling | Collect words automatically from notes/sources; gloss optional (one tap "Add a gloss"); mastery inferred from use counts; review = only words not yet owned | Click mastery step to pin; `Add a word` in `⋯` |
| **History** | "Save version" button, "Compare" toggle, "Fork copy", "Save diff as note", "Hold to restore", raw markdown diff view | Auto-checkpoints (manual versions still possible via `⋯`); open on the latest change with a plain "what changed" summary; render prose (not raw `**`, `==`, `![[ ]]`) | Hold to restore; Fork; Open note |
| **Board** | 7-tool palette (cursor, note, text, image, link, frame, pen), edge labels (supports/example/expands), frame creation, "Empty board" prompt | A new board pre-places the notes you're working with; edges typed by inference; tools live in one "Add" popover with labels; default view fits content | Tool palette toggle; drag/type edges |
| **Explore** | Regions list (folders), time scrubber, 2D/Canopy toggle, target/`⋯` menu, `Ask` bar | Keep — it is exploration, not logistics. Rename `Canopy` → `3D` (Canopy can stay as subtitle); make `Ask` the hero | Region click, scrub, toggle |
| **Think** | "No note — just a thought" select; 7 verbs per thought (Crystallize, Set aside, Challenge, Fork, Connect, Decide against, Throw away); All/Kept/Set aside/About a note tabs | One primary verb: **Turn into note** (target suggested from text, one tap to change); other verbs in `⋯`; tabs reduced to All / Set aside | `⋯` menu; target chip |
| **Practice** | 5 tabs (Returns, Blind recall, Collisions, Which arrow?, Record); `+ Claim / wager`, `+ Highlight`; `Not now`/`Answer`; accept/modify/reject/not now | Claims and highlights auto-extracted from notes and sources; default tab = **Returns** (what's due); other modes secondary; grading is the user's real work (keep) | Tabs; `+ Add` in `⋯` |
| **Cultivate** | "Or pick any note" select + "One idea to tend" cards; five-move session | Open on the tended idea straight away; "pick another note" is a secondary text button | Note picker |
| **Flow wizard** | "Choose a type" (5 templates: Capture, Concept, Literature, Argument, …) + prompt count + drafts | Don't ask for a type first: let the user start writing; infer the template from the first sentence and show "Looks like a concept note — 3 prompts" with one tap to accept/change | Template chip |
| **Publish** | Visibility picker (Private/Unlisted/Garden), Diff/Preview tabs, "Publish first revision" | Remember last visibility (default Unlisted); show a plain "What will go out" preview rendered as prose; one primary button | Visibility segmented; Diff/Preview |
| **Settings** | 10 sections, technical labels (Vault, GitHub, Sync & devices, Keys, Appearance, Editor, Publishing, About, Advanced), "At a glance" plain sentences with non-clickable status, status bar lists all 10 keys | 4 plain groups: **General** (Appearance, Editor), **Connections** (GitHub, Sync, Publishing), **Security** (Keys), **About**; "At a glance" becomes 4 actionable status cards ("GitHub not connected → Connect") | Each card opens its section |
| **Title bar / Sidebar / Status bar** | Home subnav duplicates title bar + hides Think/Cultivate/Practice/Flow; sidebar stacks Outline + 184px Vault Pulse; status bar shows 5×5 glyph matrix, branch `main`, 10 settings keys | Remove Home subnav (ritual cards on Home); sidebar: Files/Search/Thoughts + tree + compact Vault pulse row; Outline moves to the note's right rail; status bar: context left, "All changes saved" right; fps only on Explore | Sidebar collapse; `⋯` menus |
| **Demo content** | "A thought stream" is a feature tour (`Try ==highlighting a phrase== or setting {amber:a word in amber} while you edit`, `![[spec.ma#What the spec has to name]]`); Reader excerpt leaks raw sigils (`! A sentence… ? What… ~ Maybe… + **Br…`); Rishi saw a demo note whose body was only sigils (`\ so ? what ! this = that / is this contrasting? …`) | Rewrite seed notes as real thinking (prose about the idea, marks used naturally and sparingly, links as real titles). Keep syntax examples in a single optional "Field guide" note. Render marks/wikilinks in Reader, History and Publish previews — never raw syntax | n/a |

---


## 5. The solid-product checklist (for implementation threads)

An implementation thread is done only when all of these are measured true on the built app (script in `the scratch folder` can be reused; run against `vite preview` at both 1440×900 and 1180×760):

**System**
- [ ] No CSS font-size below 11.5px on content text (only `.kbd`/micro-tags may use 11px); count of distinct font sizes in `styles/*.css` ≤ 12 (excluding poster 24–44).
- [ ] Contrast: `--faint` ≥ 4.5:1 on `--bg-1` and `--panel-solid`; `--dim` ≥ 4.5:1 day and night; measured with the WCAG formula in the audit script.
- [ ] Distinct border-radius literals in CSS ≤ 8 (6, 10, 12, 16, 20, 999, 50%, inherit).
- [ ] Distinct transition durations in CSS ≤ 6 (120, 180, 260, 320, 600, 1.6s shimmer) + aurora 42s.
- [ ] Zero interactive controls with `transition-duration: 0s` (excluding `prefers-reduced-motion`).
- [ ] `:focus-visible` uses `outline: 2px solid var(--accent-hi); outline-offset: 2px`; tabbing through Home, Library, Note, Reader shows a visible ring on **every** stop (including `.note-card`, `.pulse`, `.pill-ink`) and **never changes border-radius**.
- [ ] Every `IconButton` and cryptic glyph has `aria-label` + tooltip.
- [ ] Z-index values ≤ 10 distinct; no new `!important` outside `glass.css` reduced/off overrides.

**Hierarchy / zero-documentation**
- [ ] Each screen has exactly one `<h1>` and one primary (ink) button in the viewport at rest (dialogs: footer cancel + primary).
- [ ] Page title display 40 (Figtree 900, or a Basteleur poster); section titles heading 20/600 Figtree; card titles 16/600; body 16 Source Serif 4 for prose; meta ≥ 12px; label ≥ 11.5px.
- [ ] No explanatory paragraph longer than one line under any page title; grep the screens for "DNA", "mirror", "metabol", "fingerprint", "clusters", "chains", "gloss", "read-only", "resume kept", "The system's state", "Kept in Think. None of it" — 0 hits in UI copy.
- [ ] No letter chips (`T C S`), no raw sigils (`v1`, `~`, `+`), no `#000197` ids in any reading surface; Reader/History/Publish render marks, wikilinks and embeds as prose/cards (grep rendered text for `![[`, `**`, `==`, `{amber:` → 0 hits).
- [ ] Welcome shows the product (Write/Link/See strip) and has no "later milestones" copy.
- [ ] Home has no subnav; Think/Cultivate/Practice/Flow are visible cards with icon + name + one-line purpose.

**Zero-logistics**
- [ ] Note: state and tags display as inferred (`auto` / dashed) and open an override popover in one click; no relation builder, no mode switch in the header, no tag editor visible at rest.
- [ ] Library: adding a source via URL/text infers title, author, year, kind, shelf, tags (editable chips); reading state inferred from progress; zero-count filters hidden.
- [ ] Reader: opens on Around this note without a picker; five tiles are visually distinct with previews; role chips are words.
- [ ] History: "Save version" not in the header; auto-checkpoint exists; `1 version` pluralises.
- [ ] Think: one primary verb per thought; other verbs in `⋯`.
- [ ] Settings: ≤ 8 nav entries in 4 groups; At a glance cards are actionable; status bar doesn't list section keys.
- [ ] Status bar: no glyph matrix, no branch name, no "indexed 0s ago" on non-Settings screens; Explore shows fps.

**States / responsiveness / motion**
- [ ] Skeleton components used for Library, Note, History, Lexicon, Palette, Board load; no bare "loading…" text; errors use one `.error` style with a retry.
- [ ] Empty states use the shared component (icon tile + title + one line + primary action) on Library, History, Board, Explore, Think, Practice, Cultivate, Palette.
- [ ] Modals/popovers over text are opaque: screenshot Add source and Publish — no page text visible through the dialog.
- [ ] At 1180×760 with 6 tabs open, every tab label is fully readable (min-width 88px; overflow scrolls + `+N`); no horizontal page overflow (`scrollWidth == innerWidth`) on Home, Library, Note, Reader, Settings, Board, History, Explore.
- [ ] 1440×900 key screens fit without scrolling (Home, Note, Library, Reader) — or if they scroll, the primary action and first content row are above the fold.
- [ ] View enter is 260ms fade+4px; hover 120ms; lift 180ms; modals 320ms; reduced-motion disables all.
- [ ] 0 console errors, 0 failed requests at both sizes.
- [ ] Demo vault reads like real thinking: "A thought stream" contains no editor instructions; Home's first card shows real prose.

---

