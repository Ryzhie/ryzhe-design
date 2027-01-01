# Components

The shared primitives, the states, the block forms, and the RYZHE inventory. Build each primitive once in `src/ui/` and delete the per-screen duplicates; a screen that invents its own button is a coherence defect.

---

# Part 1 — Aswattha

## The button hierarchy (one family, four emphases)

| Emphasis | Look | Use | Rules |
| --- | --- | --- | --- |
| **Primary (ink pill)** | background `--ink`, text `--on-ink`, height 32 (36 for the hero), padding 0 14, radius 12 squircle, weight 600 | the one main action of the screen/state ("Keep it", "Add a source", "Save") | **One filled primary per screen/state.** Never two filled buttons side by side |
| **Secondary** | transparent, 1 px `--edge`, text `--ink-2`, hover `--raise` | the alternative ("Not now", "Cancel" where cancel is safe) | equal weight to ghost; never competes with primary |
| **Ghost** | no border, text `--dim`/`--ink-2`, hover `--raise` | toolbar actions, tertiary paths | icon-only ghost must have a tooltip + aria-label |
| **Destructive** | ghost or secondary with `--rose` text/border; a filled destructive is allowed only in a confirm dialog | remove, delete, archive | never a red filled primary in a normal flow; undo is the first line of defence |
| **Link** | `--accent-hi`, underline on hover | navigation, "open source ↗" | never a button styled as a link for an action |

- Heights: `--h-sm` 28 (toolbar/inline), `--h-md` 32 (default), `--h-lg` 36 (first-run/hero). Padding 0 12 (sm/md) or 0 14 (lg). Gap 6 between icon and label. Icon 14–16 px.
- Press: `scale(.97)` 120 ms. Focus: 2 px `--accent-hi` ring, 2 px offset, radius inherited. Disabled: `--faint` text, `--edge-soft` border, no hover, `cursor: not-allowed`, and a tooltip saying why.
- Loading: the label stays, a 12 px spinner replaces the leading icon; the button keeps its width.

## Chips, pills and badges

| Component | Height | Radius | Fill | Text | Where |
| --- | --- | --- | --- | --- | --- |
| **Status pill** | 26 | pill | role `-soft`, 1 px role `-line` | role hue, 11.5 px 600, dot + word | lifecycle state, sync state (synced/syncing/offline/error) |
| **Filter chip** | 28 | pill | transparent → hover `--raise`; active `--accent-soft` + `--accent-line` | `--dim` → active `--ink` | note filters, Library filters, graph filters |
| **Kind chip** (margin) | 22 | pill | role `-soft` | role hue, 11 px mono/sans | the block's kind, the relation verb |
| **Tag pill** | 26 | pill | `--raise` + `--edge` | `--ink-2`, 11.5 px | tags on a note header; hover reveals × |
| **Source chip** | 26 | pill | `--sky-soft` + `--sky-line` | `--sky` | source annotation / citation link |
| **kbd cap** | 20 | 5 squircle | `--raise-2` + `--edge` | `--dim`, 11 px mono | shortcuts in menus, tooltips, the palette |

**Rules:** a chip never carries the primary action; **state is never colour alone** (dot + word, glyph + word); the dot is 6 px flat (no glow); no chip without a purpose — a decorative chip is chrome. The 12-hue Charm wheel is **data only** (Canopy regions, block kinds, marks) and never chrome.

## Inputs and fields

- Height 32 (textarea: min 72, auto-grow), radius 8 squircle, background `--raise`, 1 px `--edge`, padding 0 10, 14 px `--ink`; placeholder `--faint` (≥4.5:1 — `#8f897d` on Onyx passes 5.66:1).
- Focus: border `--accent-line` + 3 px `--accent-bloom` halo; no outline removal.
- Error: border `--rose-line`, a 12 px `--rose` line beneath saying what to do, never a shake; the text stays.
- Labels: 11.5 px 600 `--dim` above the field, 4 px gap; optional hint 12 px `--faint`. No floating labels.
- Search fields: leading 14 px search glyph, clear button (×) appears when non-empty, `Esc` clears/leaves.

## Segmented control, tabs and nav

- **Segmented control**: 32 px track, `--raise`, radius 12; thumb `--raise-2` or `--ink` (selected) radius 10, 120 ms `--ease`; 2–4 options max.
- **Tabs in the title bar**: 30 px pill, radius 8, active `--raise-2` + `--ink`, inactive `--dim`; close × on hover; middle-click closes; 120 ms.
- **Sub-nav**: 46 px tall, hairline bottom; active = 600 `--ink` + 2 px `--accent-hi` underline; no filled tabs.

## Menus, popovers, tooltips, palette

| Component | Surface | Motion | Behaviour |
| --- | --- | --- | --- |
| **Context menu** | glass Regular/Strong, radius 12, 1 px rim, shadow-card, 6 px padding | 180 ms from the trigger, down toward where it opens | Esc closes and restores focus; arrows move; Enter activates; outside click/scroll/blur closes; submenus use the safe triangle + hover intent |
| **Popover** (relate, kind picker, target picker) | glass Strong, radius 18, 32 px padding (or 12 for compact), shadow-pop | 180 ms scale .96→1 from trigger | autofocus first field; Esc cancels; Enter accepts the suggestion |
| **Tooltip** | `--panel-solid` or glass Strong, radius 8, 6/8 padding, 11.5 px | fade 120 ms; first after ~700 ms, then instant | action name + kbd; also on focus; never essential info only |
| **Command palette** (`Ctrl+K`) | glass Strong, radius 18, 64 px top offset, max-width 560, shadow-pop | 180 ms from the top centre; list rows 36 px | one search field, fuzzy match over notes/commands/views, arrows + Enter, Esc; selected row kept in view; `>` for commands, `#` for tags, `@` for notes |

## Cards, modals, toasts

- **Card**: `--panel` (glass Regular) or `--panel-solid` over content; radius 12 (compact 12, large 18); padding 20 (compact 16); 1 px `--edge`; hover `--raise` + `--edge-strong`; no shadow on flat content, `--shadow-card` only when floating over the graph.
- **Modal**: scrim `--scrim`; glass Strong frame, radius 18, padding 32, shadow-pop; focus trapped; Esc closes; the primary action is the ink pill; content area opaque if it holds text.
- **Toast**: bottom-centre (desktop), 32–36 px, radius 12, `--panel-solid`, shadow-card, 180 ms `--ease` in / 120 ms out; auto-dismiss 4 s; one action max ("Undo"); **no toast for autosave** (the sync dot is the status); errors are inline in the state, not only a toast.
- **Hover card**: glass Regular, radius 12, max-width 320, 12 px padding, 180 ms; shows state chip, path, title, 4-line excerpt, words · updated; appears after ~300 ms intent, closes on leave.

## The eight neglected states (a first-class screen set)

Every state uses the same template: **what happened → what to do next → your work is kept → one action.** One component per state, shared across screens.

| State | What it shows | One action | Never |
| --- | --- | --- | --- |
| **Loading** | skeleton in the final layout (same blocks, shimmer 1.2 s, reduced-motion static), or a determinate bar when progress is known | — | a full-screen spinner over local data |
| **Empty** | one plain sentence about what lives here + one invitation | "Add a source" / "Write a thought" | "No data." / a dead end |
| **Zero results** | what was searched, what to try | clear filters / search all | an empty loop back to the same list |
| **Slow** | determinate progress ("Reading your vault · 2,140 notes"), the app stays usable | keep working / cancel | "loading…" with no state |
| **Offline** | "Offline — notes still save here" + what is pending | Retry sync | a blocked editor |
| **Error** | what happened in plain words, where the file was, what is kept | Retry / Locate file… / Open folder | "Something went wrong."; lost text |
| **Long content** | sticky title, reading progress, fold long blocks, virtualised lists | fold / expand | a 20,000-word wall with no structure |
| **Undo** | "Archived — Undo" for 8 s; undo restores position and focus | Undo | "Are you sure?" for reversible things |

Renders: `docs/images/prototype/states-night.webp`, `docs/images/prototype/states-day.webp`.

## The eleven block forms (block kinds have their own visual form)

A block's kind is **inferred from the sentence as you type** and shown as a form; the picker (`K` on the focused block) is a one-tap override, never a required classification. The specimen is `docs/images/block-forms/block-forms.webp` and `forms-day.webp`.

| Kind | Marker | Form | Role hue | Hotkey |
| --- | --- | --- | --- | --- |
| **Claim** | filled rounded square | heavy sans, 3 px accent left rule, accent wash fading right, radius 0 12 12 0 | accent | 1 |
| **Question** | `?` in a circle | outlined card, 20 px round `?` badge, open/answered badge; answered → solid `✓` + `answers` link | violet | 2 |
| **Definition** | `:` / term pill | a sky pill holding the term, a colon, the definition | sky | 3 |
| **Evidence** | `❝` in a rounded square | green 3 px left rule + wash, 44 px poster quote glyph, quote in Basteleur, mono citation line | green | 4 |
| **Contrast** | `◆` in a rounded square | two poles with a `VS` lozenge: the claim (rose-outlined) and the dashed `OPPOSES CLAIM` ghost pole | rose | 5 |
| **Fleeting** | `~` in a circle | amber 2 px dashed left rule, amber wash, italic 86% | amber | 6 |
| **Aside** | `↳` | indented, 2 px hairline, small dim italic with `ASIDE` eyebrow | dim | 7 |
| **Step** | number in a circle | 22 px teal numbered circle (mono), consecutive steps joined by a 1.5 px teal line | teal | 8 |
| **Branch** | fork `⑂` | elbow from the parent marker, sky fork badge, foldable (`N deeper · folded`) | sky | 9 |
| **Plain** | none / small dot | plain text 15 px `--ink-2` 1.55 | — | 0 |
| **Heading** | none | Source Serif 4 700, zero tracking (document heading); no rail | — | H |

**Flow connectors** (block-to-block links): drawn in the margin gutter, 1.5 px, role-hued by relation (supports green, opposes rose, questions violet, defines sky, answers violet, expands accent, example teal); a dashed connector when the target is inferred and unconfirmed; margin chips name the link ("supports → Chain rule"); contrast's `vs` sits on the seam between the two poles. Hovering a block dims everything but its connectors. Specimen: `docs/images/block-forms/note-flow.webp`, `note-flow-day.webp`, `relations.webp`, `kind-picker.webp`, `source-annotations.webp`.

## The Canopy and the local graph

- **Canopy** (Explore): the one place glow belongs. Nodes 4–10 px additive sprites by kind/role; edges 1 px at 12–20% alpha; travelling pulses 2600 ms on hovered paths only; hover card with relations; day theme uses soft non-additive glows. The graph is the backbone (Design Law 3): every screen routes back to it.
- **Local graph** (note rail): the note at the centre, neighbours on a ring, branches expandable per neighbour (`+N` / `−`); same visual language; deterministic layout.

## Component rules (every primitive)

1. Uses tokens only — no literal colour, size, spacing or duration.
2. Pressables declare a cursor and a ≥24 px hit area; icon-only controls have a tooltip and an accessible name.
3. Reveals fail open; idle runs no frames.
4. Structural marks encode real information; otherwise deleted (the chrome ban in `anti-patterns.md`).
5. No dependency added to get one effect.
6. One state component per state; no bespoke one-off screens for the same state.
7. Every interactive element has a `:focus-visible` ring and is keyboard reachable.
8. The component is checked in Night (Onyx + Ink) and Day.

---

# Part 2 — RYZHE brand (`ryzhe.me`) component inventory

The inventory of what exists on the site, what it looks like, and where it lives. This is a map, not a spec: read the component before changing it. Paths are relative to `src/components/` (routes under `src/app/`) in `Ryzhie/PORTFOLIO`.

## Shell

| Component | What it is | Where |
| --- | --- | --- |
| `SiteHeader` | the spine: mark and `/rise/` key, one flat index of the five routes (About, Explorations, Gallery, Journey, Projects), `Write to me` at the foot; below 1200px the Top Seam replaces it | every route except the card |
| `SiteFooter` | the complete index of pages, feed link, `The same person, off the record: RYZHE.` | every route |
| `shell/ShellCursor` | the reticle cursor; locks to targets from one `cursor-targets` vocabulary | every route |
| `shell/GradualBlur` | controlled blur at a viewport edge | route seams |
| `shell/Noise` | fixed film-grain layer (static, not a loop) | every route |
| `shell/BorderGlow` | a lit border for the focused shell control | header |
| `shell/Magnet` | pointer-attracted control wrapper | header / dock |
| `shell/GlassSurface` | the one glass surface primitive | shell controls |
| `shell/RouteFocus` | moves focus to `#main-content` on route change | every route |
| `interaction/InteractionProvider` | mounts the interaction layer once | root |
| `interaction/FocusRadio` + `RadioDock` | generative radio: five stations, one dial, a dock on every page | footer/dock |
| `interaction/SquishSwitch` | theme toggle (recessed track, knurled thumb) | header |
| `interaction/ElasticSlider` | the volume control | dock |
| `interaction/GlideSelect`, `SwipeToast`, `ToastHost`, `MotionToggle`, `SoundToggle`, `ShortcutsToggle` | small interaction controls | shell |

## Entry and motion

| Component | What it is |
| --- | --- |
| `.plate-curtain` (CSS) | the printed sheet lifting once per document; fails open |
| `writing/WordStagger` | build-time word-split heading entrance, zero JS |
| `bits/ScrollRuler` | the scroll-progress hairline; driven by `--page-p` |
| `motion/MotionProvider` | one rAF, dirty-flag scroll writer |
| `bits/AnimatedContent` | content that animates on state change, fails open |
| `bits/ClickSpark` | pointer feedback on press |
| `bits/MarginalNote` + `annotations` | the MARGINALIA system: `Annotated` (underline / ring) and the bracketed note in the gutter; three marks, a closed set; the ring marks a value the record can defend (see `brand.md`). Record routes, the desk, the gallery |

## Image language

| Component | What it is |
| --- | --- |
| `bits/DitherPortrait` | the hero: an interference image screened to ink and paper, resolving near the pointer (ogl, one shader) |
| `bits/HalftoneReveal` / `certificate/HalftoneScan` | a document printed as a halftone screen, swelling to the real scan under the cursor or tap |
| `home/StickerPeel` | a physical sticker whose underside is a real public link |
| `bits/DitherPortrait` poster | the static fallback under the canvas |

## Home

| Component | What it is |
| --- | --- |
| `home/Thinking` · `home/TurningOver` | the homepage rail: how he thinks, what he is currently turning over |
| `home/Contact` · `home/FoldSend` · `home/SendButton` | the contact moment; FoldSend folds a paper plane through three path morphs |
| `home/VariableProximity` | type that answers the pointer (used once, in the hero) |

## Record routes

| Component | What it is | Route |
| --- | --- | --- |
| `projects/ProjectRegister` | the register: hairline finding-aid rows (No. / record / status—filed) | `/projects` |
| `projects/RecordSections` | the eight-part record ruler + sections | `/projects/[slug]` |
| `projects/StatusMark` · `StatusLevel` | drawn status mark + word, in a raised bezel | `/projects` |
| `projects/WhatIHave` | evidence slot; says "Awaiting evidence" when empty | `/projects/[slug]` |
| `projects/artefacts/{Laptop,Arm}` | isometric SVG objects that move one at a time, only in view | `/explorations` |
| `projects/reactbits/{ScrollStack,WarmTooltip}` | scroll stack; tooltip that is always in the document | routes |
| `journey/_components/{CertificateIndex,CertificateShelf,ReflectiveCard,SloshGauge,ToolGlass}` | the formal record: certificate plates and their halftone scans, the reflective cards, gauges | `/journey` |
| `library/Bookshelf` · `EmptyShelf` | the shelf beside the writing in the gallery; each book prints its honest open slot ("Review not on file"), and the empty state renders only at zero entries | `/gallery` |
| `hobbies/{SolveGauge,StringHarmonics,VideoSlot,LevelMark,ReadingShelf}` | the artefacts with real interaction, composed as the explorations sheets | `/explorations` |

## Writing

Writing is served at `/gallery/writing` from `vault/writing`; the gallery page
holds the register rows and the search cabinet that covers writing and shelf
together.

| Component | What it is |
| --- | --- |
| `writing/WritingSearch` | server-filtered search, present in the HTML with JS off |
| `writing/ArticleBody` · `ArticleSidebar` · `SourceStack` · `ReadingProgress` | the article |

## Forms and slots

| Component | What it is |
| --- | --- |
| `.ticket-card` (CSS) | a perforated record card: one surface, hairline edge, no elevation |
| `.figure-frame` / `.figure-corner` (CSS) | specimen framing; the frame's top rule is the page hue |
| `.tap` (CSS) | restores a 24×24 target to text-sized controls without moving the type |
| `.wrap-long` (CSS) | `overflow-wrap: anywhere` for URLs, hashes, CJK, RTL |
| `bits/ThermalSlip`, `bits/SpotlightCard`, `AccordionGallery`, `FolderFloat`, `GlassIcons`, `FlipCard` | older interaction pieces, tokenised onto the closed set |

## Rules every component obeys

- Uses tokens only; no literal colour, size or spacing.
- Pressables declare a cursor (Tailwind v4's Preflight dropped `button { cursor: pointer }`) and a 24px target.
- Reveals fail open; idle runs no frames.
- Structural marks encode real information; otherwise they are deleted.
- No `framer-motion` and no dependency added to get one effect. The current runtime dependencies are `gsap`, `lucide-react`, `matter-js`, `ogl`, `next`, `react`.

---

## Counter-examples

| Don't | Do |
| --- | --- |
| Five filled buttons and a carousel on Home | One ink primary ("Keep it"), quiet secondary, one tended idea |
| A 16 px icon-only button with no tooltip or label | 28×28 icon button, 16 px glyph, tooltip + aria-label + shortcut |
| A different empty state on every screen ("No data", "Nothing here yet!", dashed box) | One EmptyState component: plain sentence + one invitation |
| A custom tab bar, moved back button, novel icons | Native/familiar navigation; spend the one distinctive thing on block forms + the Canopy |
| "Something went wrong." | "This source's file moved. It was in ~/Downloads; it isn't there now." + [Locate file…] [Open folder] |
| A full-screen spinner over local data | Skeleton in final layout; determinate progress; the app stays usable |
| "247 cards due — you're falling behind!" | "3 things worth revisiting today — or pause until Monday"; "caught up" |
| A chip with no job (decorative pill, glow dot, colour-only status) | Delete it; or a status pill with dot + word |
| A kind picker that must be used before saving | Inference from the sentence + `K` one-tap override; save first |
| Glass on a note body | Opaque content surface; glass only on chrome |
| Red filled primary button for a normal flow | Ink primary; destructive as ghost/secondary with rose; undo first |
| A toast on every autosave | The sync dot settles; toasts only for actions with a consequence |
