# Components

The inventory of what exists on the site, what it looks like, and where it lives.
This is a map, not a spec: read the component before changing it. Paths are
relative to `src/components/` (routes under `src/app/`) in `Ryzhie/PORTFOLIO`.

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
- Pressables declare a cursor (Tailwind v4's Preflight dropped
  `button { cursor: pointer }`) and a 24px target.
- Reveals fail open; idle runs no frames.
- Structural marks encode real information; otherwise they are deleted.
- No `framer-motion` and no dependency added to get one effect. The current
  runtime dependencies are `gsap`, `lucide-react`, `matter-js`, `ogl`, `next`,
  `react`.
