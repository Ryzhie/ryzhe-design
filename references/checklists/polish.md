# Aswattha polish checklist — what makes an app feel great, translated for a Tauri desktop app

Handoff from the polish research pass (an earlier pass). Three evidence bases:

- **Apple HIG** — `the apple-design-skill clone/` (SKILL.md, references/{tokens,web-build,code-audit,cross-platform,heritage}.md, references/hig/liquid-glass.md, references/hig/*.md) and `the HIGAgentSkills clone/` (SKILL.md, distilled/*.md).
- **The best desktop/product apps** — Linear, Raycast, Superhuman, Things 3, Arc, Obsidian, AFFiNE, Anytype, Notion, Bear, Craft, Figma, Stripe, Vercel Geist, Eden, Dieter Rams, "juice" — full citations in `handoffs/the polish research pass/sources.md` and `reports/the polish research pass.md › Sources`.
- **"The Psychology of Premium Apps"** — Tim Gabe, YouTube, 15 Oct 2026, 10:12 (https://www.youtube.com/watch?v=8EAYZe6y3I8; transcript observed 2026-12-31) — the commodity ceiling, the unglamorous UI gaps, cohesive experiences and service recovery, turned into **Part 2G** below. The studies the video cites (packaging 2010/2021; the mid-2026 "design theater" study of five AI tools; the 2009 York nav-shift study; the 2007 service-recovery review; the 2018 survey; Chrome's T-Rex) are the speaker's claims — use them as direction, not audited numbers.

This checklist is the working companion to `reports/the polish research pass.md`; it extends the solid-product checklist in `plans/aswattha-coherence.md` §5 (the coherence pass) with what that plan does not cover: **materials (two-layer rule), the desktop contract, accessibility states, interaction patterns, writing, and the industry exemplars.** Items already specified in the coherence pass are marked `[→ the coherence pass]` — verify them there rather than re-specifying.

**How to use it.** Run the review in five lenses, in order: Accessibility → Desktop conventions → Visual design & craft → Interaction → Content & writing. Tag every finding **Critical / High / Medium / Low** and state numbers, not adjectives ("12 px `--faint` #6b7086 on #0d0d16 = 3.95:1, below 4.5:1"). Cite the Apple source as `file › Heading` or the industry source by name, or mark it as judgment. A thread is done when every **P0 and P1** box below is measured true on the built app at 1440×900, 1180×760 and 1100×700 (window minimum), in both night and day, at content zoom 100% and 150%.

Baseline tool: `node handoffs/the polish research pass/apple-audit.mjs <apps/desktop/src>` prints the contrast table and the literal counts this checklist gates on. Re-run it after the change and paste the diff into the report.

---

## Ranked order (do P0 before P1 before P2 before P3)

| Rank | Meaning | Areas |
|---|---|---|
| **P0** | Trust and accessibility — a screen is not "done" until these hold | contrast in both themes; focus ring; type floor; no FOIT; no browser dialogs; hit targets; keyboard reachability; reduced motion/contrast/transparency; zoom at 150%; no horizontal overflow; nothing colour-only; opaque surfaces over text; **the state matrix (loading, empty, error, partial, offline, long text, slow network) and service recovery — Part 2G** |
| **P1** | Structure and the desktop contract | two-layer material rule; one primary action per view; shared components; tokens for type/radius/spacing/motion; sidebar ≤ 2 levels + hideable; readable tabs; context menus; complete command palette; undo + confirm coverage; designed empty/loading/error states; plain copy; quiet status bar; **commodity-ceiling distinctiveness and cohesion across screens — Part 2G** |
| **P2** | Craft | optical alignment; cursor conventions; 1px hairlines; concentric radii; icon grammar; hover/press states; motion scale; scroll edge; inline shortcut hints; shortcuts sheet; empty states that teach with an example; object row ↔ card forms |
| **P3** | Delight / juice | one signature motion moment (Canopy bloom); optional sound off by default; toast with undo; quiet confirmations; microcopy voice |

---

## Part 1 — The twelve laws (platform-agnostic; the first filter)

A screen that breaks a law has a bigger problem than any single item below.

| # | Law | The question | Source |
|---|---|---|---|
| 1 | **One job per screen** | What is this screen for, and does every element serve it? | Apple `design-principles.md › Principles` (Purpose, Simplicity); Linear "quality" / Figma "biased toward simplicity" |
| 2 | **Everything is reversible and escapable** | Can people undo it, back out of it, and recover from a mistake? | Apple `design-principles.md › Principles` (Agency); `undo-and-redo.md`; Superhuman "make the next action obvious" |
| 3 | **Familiar controls carry the work; identity lives in the content** | Do controls behave like every other desktop app, with Aswattha's character in type, colour, graph and voice? | Apple `design-principles.md › Principles` (Familiarity); `branding.md`; Arc (identity in type/colour); Obsidian design guidelines (OS conventions) |
| 4 | **Hierarchy is built from size, weight, space and colour** | Are there three clear levels on screen, and is the most important thing first? | Apple `layout.md › Visual Hierarchy`; `typography.md › Conveying Hierarchy`; Linear design refresh ("don't compete for attention you haven't earned") |
| 5 | **Legible before beautiful** | Is every word readable at its size, weight and contrast — and still readable at the largest scale? | Apple `typography.md › Ensuring Legibility`; `accessibility.md › Vision` |
| 6 | **Colour is semantic; contrast is a number** | Does one colour mean one thing, in both themes, and does every text pair clear 4.5:1? | Apple `color.md › Best Practices`; `dark-mode.md › Dark Mode Colors`; Vercel Geist ("high contrast, accessible color system") |
| 7 | **Material marks the functional layer, never the content** | Is glass on the chrome that floats over content, and is the content itself solid? | Apple `materials.md › Liquid Glass`; `hig/liquid-glass.md › The two layers` |
| 8 | **Every input works; nothing is hover-only or colour-only** | Can a keyboard-only person do everything? Is every state also said in words or shape? | Apple `accessibility.md › Mobility`, `› Speech`; `code-audit.md`; Superhuman palette rules; Raycast (shortcuts shown inline) |
| 9 | **Motion is purposeful, brief, cancellable, rare on frequent actions** | Does this animation explain something, and is it gone under reduced motion? | Apple `motion.md › Best Practices`; `accessibility.md › Cognitive`; "Juice it or lose it" (spend feedback deliberately) |
| 10 | **Feedback lives in the interface, not in dialogs** | Is status next to the thing it describes, and are alerts kept for the critical and actionable? | Apple `feedback.md › Best Practices`; `alerts.md › Best Practices`; `loading.md › Best Practices`; Superhuman 100ms rule; NN/g response-time limits |
| 11 | **Words are interface** | Does every label say what happens, and does every error say how to fix it? | Apple `writing.md › Best Practices`; `inclusion.md › Welcoming Language`; Linear Method ("aim for clarity — don't invent terms"); Stripe ("microcopy carries the trust") |
| 12 | **Craft is measurable and is a daily choice** | Alignment, optical centring, 1px, rhythm, restraint — is it finished, and was it fixed in this cycle? | Apple `design-principles.md › Principles` (Craft, Delight); Linear "Why is quality so rare?"; Stripe "Craft and beauty"; Rams (thorough down to the last detail; less, but better) |

**Craft lens (after the five lenses):** Does it have a point of view? Is it a template? Does the typography carry personality? Does structure encode information? Is boldness spent in one place? What can be removed without loss? (apple-design-skill/SKILL.md › Lens 3 craft lens; Superhuman: "If I had to remove just one thing, what would it be?"; Rams: "as little design as possible".)

---

## Part 2 — The checklist

Each item is a pass criterion. `[→ the coherence pass]` marks an item already specified in `plans/aswattha-coherence.md`; `[P0–P3]` is its rank.

### A. Foundations

**A1. Typography**
- [ ] `[P0]` No content text below 12px; eyebrows/keycaps ≥ 11px; no 8, 9, 9.5, 10 or 10.5px text anywhere (`typography.md › Ensuring Legibility`: desktop default 13 pt, minimum 10 pt; the coherence pass floor is stricter — keep 12px meta / 11.5px eyebrow).
- [ ] `[P1]` Distinct font sizes in `styles/*.css` ≤ 12 (excluding poster 24–44px); every size goes through a `--fs-*` token (baseline: 21 literals, tokens used 3×).
- [ ] `[P1]` Four faces: Basteleur (wordmark/poster/blockquotes), Figtree (UI chrome + display headings), Source Serif 4 (reading/writing), JetBrains Mono (instruments). No Inter (`typography.md › Conveying Hierarchy`; Linear / Arc / Bear: one type voice carried through).
- [ ] `[P1]` No Light/Thin weight below 15px (`typography.md › Ensuring Legibility`).
- [ ] `[P1]` Every screen has one `<h1>` (page title), one section level, one meta level — no two headings of the same visual weight for different ranks (Linear design refresh: hierarchy through scale jumps).
- [ ] `[P0]` At content zoom 150%: no clipped labels, no overlapping controls, hierarchy intact (`accessibility.md › Vision`: support enlargement to 200%; Eden: scale jumps, not more labels).
- [ ] `[P0]` `font-display: swap` or `optional` on every `@font-face` with matched fallback metrics — no FOIT (`loading.md › Best Practices`: show something immediately). Baseline: 8 faces use `font-display: block`.

**A2. Colour and contrast**
- [ ] `[P0]` Every text token ≥ 4.5:1 on every surface it sits on, in night and day (`accessibility.md › Vision`; apple-design-skill uses 4.5:1 for all text, stricter than Apple's 3:1 for ≥ 18pt/bold).
- [ ] `[P0]` `--faint` ≥ 4.5:1 (baseline 3.95 night / 2.54 day on `--bg-1`) — the coherence pass proposes night `#7f8599` (5.26:1), day `#5F6E85` (4.73:1). `[→ the coherence pass]`
- [ ] `[P0]` Day `--dim` ≥ 4.5:1 (baseline 4.09 on `--bg-1`, 4.35 on `--bg-0`) — the coherence pass proposes `#52607A` (5.79:1). `[→ the coherence pass]`
- [ ] `[P0]` Semantic role colours used as **text** clear 4.5:1 in day too: baseline green 3.01, amber 3.23, sky 3.08, rose 4.09 on `--bg-1`. Fix: day role-text variants, or keep hues to dots, borders and ≥ 18px/bold text (`color.md › Best Practices`).
- [ ] `[P0]` Accent presets clear 4.5:1 as text in day: baseline sky `--accent` 3.08 / `--accent-hi` 4.41, amber `--accent` 3.23 on `--bg-1`. Night presets all pass (7.56–12.57:1).
- [ ] `[P1]` One colour, one meaning: accent presets sky/violet/amber currently equal the semantic roles `--sky`/`--violet`/`--amber` (definition/question/fleeting). Restrict presets to hues not used as roles, or keep roles fixed and pair every role hue with dot + word + shape (`color.md › Best Practices`).
- [ ] `[P1]` `--ghost` is never used as text (2.20 night / 1.55 day); baseline 5 rules use it for separators — keep it that way.
- [ ] `[P0]` Nothing conveys state by colour alone: sidebar `.ndot` (5px dot only), block kinds, tags — pair with word/shape/tooltip (`color.md › Best Practices`; `accessibility.md › Vision`).
- [ ] `[P1]` Accent reserved for focus, links, selection and status; primary buttons stay ink (already true) — brand colour off most controls (`hig/liquid-glass.md › Color on glass`; `branding.md`).
- [ ] `[P1]` Dark palette is dimmer surfaces + brighter foregrounds, not inversion (already true); day is warm paper, not cold grey (`dark-mode.md › Dark Mode Colors`; Rishi's law).
- [ ] `[P0]` `prefers-contrast: more` answered: stronger borders/fills, `--dim`/`--faint` lifted (web-build.md › Follow the system settings). Baseline: 0 rules.
- [ ] `[P1]` First run follows `prefers-color-scheme` (already true, `store.tsx:221`), and an Auto option follows system changes; the night/day toggle stays (Rishi's law overrides `dark-mode.md › Best Practices`).

**A3. Layout, space and alignment**
- [ ] `[P1]` Group related items with space, surface or a hairline — not boxes inside boxes (`layout.md › Best Practices`; Linear design refresh: "structure should be felt not seen" — soften borders, remove separators that do not clarify).
- [ ] `[P1]` Most important content top-leading; primary action top-right or in the footer; nothing critical in the bottom status bar (`windows.md › Best Practices`; Stripe dashboard: show what the user needs to act).
- [ ] `[P1]` Progressive disclosure over density: secondary actions in `⋯`/palette, not rows of chips at rest (`layout.md › Visual Hierarchy`; Superhuman: "remove just one thing").
- [ ] `[P1]` One radius family (6 tokens), one spacing scale (4px base — Obsidian design guidelines use a 4px grid), one elevation family (3 shadows) — baseline 22 radius literals, 30 z-index values, 27 `!important`. `[→ the coherence pass]`
- [ ] `[P2]` Concentric radii: child radius = parent radius − padding (apple-design-skill tokens.md; skill suggestion).
- [ ] `[P1]` Sidebar ≤ 2 levels of hierarchy, hideable (`Ctrl+\`), resizable, selection persistently highlighted, no critical actions at the bottom (`sidebars.md › Best Practices`; `split-views.md › Best Practices`).
- [ ] `[P0]` At 1100×700 (window minimum), 1180×760 and 1440×900: no horizontal overflow, no clipped labels, primary action and first content row above the fold.
- [ ] `[P2]` Divider hairlines are 1px and consistent (`split-views.md › Best Practices`).
- [ ] `[P2]` Icon + label pairs optically centred (measure glyph bounds, not box centres) — an earlier pass owns this; verify with zoomed crops (`icons.md › Best Practices`: optical alignment).
- [ ] `[P1]` Chrome recedes: sidebar/inactive text one notch dimmer than content, icons 14–16px, fewer separators, content is the figure (Linear design refresh; Arc figure-ground; Bear "stays out of your way").

**A4. Accessibility states**
- [ ] `[P0]` `:focus-visible` is a visible 2px outline with 2px offset on **every** interactive element, never changes border-radius, and is never overridden by glass box-shadows (baseline `base.css:26-32`: `outline: none`, `box-shadow`, `border-radius: 8px`; glass rule wins on `.note-card`, `.pulse`). `[→ the coherence pass]`
- [ ] `[P0]` Keyboard-only path exists for every action: Tab/Shift+Tab, Enter/Space, Esc closes overlays, arrow keys in lists, palette (Ctrl+K) reaches every command.
- [ ] `[P0]` Every icon-only control has `aria-label` and a tooltip (`buttons.md › Content`; `icons.md › Best Practices`; baseline 182 aria-labels / 185 titles — audit the gaps).
- [ ] `[P0]` Hit targets: ≥ 28×28 px default on desktop, never below 20×20; small visuals (`.icon-btn.sm` 24, `.bk-status-chip.sm` 18, `.bk-fmt` 18, 20px chips, 22px state chips when clickable) get invisible padding to 28×28 and ≥ 4px gaps (`accessibility.md › Mobility`; `code-audit.md`; `buttons.md › Best Practices`).
- [ ] `[P0]` Reduced motion: `prefers-reduced-motion` kills non-essential motion and replaces it with fades (`motion.md`; `accessibility.md › Cognitive`). Baseline: two duplicate blocks in `base.css:175-186` — consolidate to one; graph/Board already read the media query.
- [ ] `[P0]` Reduced transparency: Settings → Glass "off" removes every `backdrop-filter` (baseline `glass.css:189` does) and is reachable without docs; `prefers-reduced-transparency` is unavailable in WebKitGTK (hig/liquid-glass.md › Tauri and Electron).
- [ ] `[P0]` Content zoom 80–150% is the only zoom; webview stays at 100%; chrome is not selectable; content is (`zoomHotkeysEnabled: false`, `App.tsx` wheel handler, an earlier pass).
- [ ] `[P0]` No time-boxed auto-dismissing UI carrying information; toasts that carry an action stay long enough or persist until dismissed (`accessibility.md › Cognitive`).

**A5. Motion**
- [ ] `[P1]` Durations only from the motion scale (120 / 180 / 260 / 320ms + 600ms ring + shimmer); no 90/200/700/900ms one-offs (baseline: 90ms ×4, 200, 600, 700, 900, `.thinkbar::after` 900ms ring).
- [ ] `[P1]` Motion is brief, matches gesture direction, never the only carrier of meaning, and is rare on frequent interactions (`motion.md › Best Practices`).
- [ ] `[P1]` Animations are cancellable / never block the next action (`motion.md › Best Practices`).
- [ ] `[P1]` No hidden infinite loops when not visible: aurora and graph pause when hidden or reduced (`motion.md`; an earlier pass perf).
- [ ] `[P2]` One orchestrated moment (the Canopy bloom / graph), everything else quiet — craft lens "spend boldness in one place"; juice budget below.

**A6. Material — the two-layer rule (the biggest Apple translation)**
- [ ] `[P1]` **Functional layer may be glass:** titlebar, sidebar, statusbar, palette, tabs/overflow menu, popovers, context menus, modals (opaque over text), toasts, selection bubble, board tools, graph menu, drag ghosts.
- [ ] `[P1]` **Content layer is solid:** note cards, tend cards, explore cards, prompt cards, refuge, pulse, s-cards, source cards, zt-cards, the reader rail/mread, welcome form, embeds, board cards, segmented controls, chips. Baseline `glass.css:31-47` puts backdrop-filter on 47 selectors including all of these — move them to a solid `--panel-solid` / raised surface with the same rim + specular hairline but **no blur** (keeps the ZettelFlow look; fixes hierarchy, day-theme contrast and GPU cost).
- [ ] `[P0]` Modals, popovers and menus over text are opaque ≥ 0.97 (`--panel-solid`), never translucent (`hig/liquid-glass.md › Review checklist` 1–2; the coherence pass G10). `[→ the coherence pass]`
- [ ] `[P1]` Glass is colourless; colour on glass only for the primary action background and status indicators, never a row of tinted controls (`hig/liquid-glass.md › Color on glass`).
- [ ] `[P1]` Few custom glass surfaces per screen; never glass on glass (`hig/liquid-glass.md › Review checklist` 2).
- [ ] `[P2]` Scroll edge: where a floating toolbar sits over scrolling content (selection bubble, board tools, `.askbar`), fade/blur content at the edge instead of a hard collision (`scroll-views.md › Scroll Edge Effects`; `hig/liquid-glass.md › Review checklist` 6).
- [ ] `[P0]` Glass never shrinks hit regions (`hig/liquid-glass.md › Review checklist` 7).

### B. Controls and components

- [ ] `[P1]` **Button:** one primary (ink) per view (dialogs: cancel + primary); style not size shows preference; press state (`:active` scale/opacity); label starts with a verb; destructive never primary, always paired with Cancel (`buttons.md › Best Practices`, `› Style`, `› Role`). Three variants, three sizes — no 19 variants per screen (the coherence pass §3.2). `[→ the coherence pass]`
- [ ] `[P1]` **IconButton:** 28–34px, `aria-label` + tooltip required, hover + focus-visible + active (`toolbars.md › Best Practices`; `icons.md › Best Practices`).
- [ ] `[P1]` **Segmented control:** 2–5 options, one selected, `aria-pressed`/`role=tab`, keyboard arrows; not for switching whole app sections (`segmented-controls.md › Best Practices`).
- [ ] `[P1]` **Text field:** persistent label or clear placeholder that says the format/scope; focus ring; validation next to the field; error says how to fix, framed positively (`text-fields.md › Best Practices`; `writing.md › Best Practices`).
- [ ] `[P1]` **Toggle / switch:** state obvious without colour (fill + position), labelled (`toggles.md › Best Practices`).
- [ ] `[P1]` **List row:** full-row button, persistent selection highlight, hover state, 28px+ height, truncation with ellipsis (`lists-and-tables.md › Best Practices`).
- [ ] `[P1]` **Card:** the whole card is one button; hover lift 180ms; one title, one line, one meta row; no glass (content layer).
- [ ] `[P0]` **Modal / sheet:** one at a time, titled by its task, obvious dismiss (Esc, close button, cancel), focus trapped and returned, warns before losing unsaved work, opaque (`modality.md › Best Practices`; `sheets.md › Best Practices`).
- [ ] `[P1]` **Popover:** one at a time, closes on outside click and saves work, anchored to its trigger, Esc closes, never for warnings (`popovers.md › Best Practices`).
- [ ] `[P0]` **Alert / confirm:** only for critical, actionable or unexpected irreversible loss; title says what happened; buttons are verbs ("Delete", "Remove"), Cancel always present and never default; never `window.confirm`/`alert`/`prompt` — baseline `SourceReader.tsx:214` uses `window.confirm` (`alerts.md › Best Practices`, `› Content`, `› Buttons`; `feedback.md › Best Practices`).
- [ ] `[P1]` **Toast:** quiet confirmation with optional Undo; one at a time; not for errors that need a fix (`feedback.md › Best Practices`).
- [ ] `[P1]` **Menu / context menu:** verb labels, grouped with separators, ≤ 1 submenu level, unavailable items dimmed in menus and hidden in context menus, every context-menu item also exists in the main UI/palette, no shortcuts shown in context menus, destructive item last (`menus.md › Labels`, `› Organization`; `context-menus.md › Best Practices`).
- [ ] `[P1]` **Tabs / title bar:** view title = the document's name (not the app name); navigation (back/forward) left; one prominent action trailing; icon-only items tooltipped; every toolbar action also in the menu/palette (`toolbars.md › Titles`, `› Actions`; `windows.md`).
- [ ] `[P1]` **Sidebar:** ≤ 2 levels, hideable, resizable, selection persistent, no critical actions at bottom (`sidebars.md › Best Practices`).
- [ ] `[P0]` **Empty / loading / error:** shared components — icon tile + title + one plain line + one action; skeleton matching layout for >150ms; error says what failed and offers Retry; never a bare "loading…" line (`loading.md › Best Practices`; `writing.md › Best Practices`; the coherence pass §3.2). `[→ the coherence pass]`

### C. Interaction patterns

- [ ] `[P1]` **Undo covers reversible actions, not just typing:** editor undo/redo (an earlier pass), plus note delete/rename/move, relation add/remove, tag add/remove, archive/restore; undo names the action ("Undo Delete Note"); after undo, scroll the restored thing into view (`undo-and-redo.md › Best Practices`).
- [ ] `[P1]` **Warn before unexpected, irreversible loss only** — not for expected actions like trashing a note (`feedback.md › Best Practices`; `alerts.md › Best Practices`).
- [ ] `[P1]` **Confirm success only when it matters**; quiet toasts for the rest (`feedback.md › Best Practices`).
- [ ] `[P0]` **Loading:** show something immediately, keep the rest of the app interactive, determinate when duration is known, keep indicators animated, no label on a bare spinner (`loading.md › Best Practices`; `progress-indicators.md › Best Practices`; NN/g: 0.1s / 1s / 10s).
- [ ] `[P0]` **No alert on launch**; show cached/placeholder data and a quiet label (`alerts.md › Best Practices`).
- [ ] `[P1]` **Onboarding teaches by doing**, is skippable, does not return, and never blocks on downloads or legalese (`onboarding.md › Best Practices`).
- [ ] `[P1]` **Settings:** great defaults, minimise count, don't ask what can be detected, task options inline where they apply, rare options under Ctrl+, / app menu; labels describe what ON does (`settings.md › Best Practices`; `writing.md › Best Practices`). `[→ the coherence pass]`
- [ ] `[P1]` **Search:** one primary place (Ctrl+K + sidebar search), placeholder states scope, recent/suggestions, Esc clears (`searching.md › Best Practices`).
- [ ] `[P1]` **Drag and drop:** drop feedback (insertion line/highlight), undo the drop, alternative menu actions exist (`drag-and-drop.md › Best Practices`).
- [ ] `[P1]` **Every action responds < 100ms**: paint the result first, persist second (optimistic UI); 100ms–1s keep the UI responsive; > 1s skeleton/placeholder; > 10s determinate progress with cancel (Superhuman 100ms rule; NN/g; Linear local-first; Eden states).

### D. Writing

- [ ] `[P1]` Every button label is a verb naming the outcome ("Save version", "Add source", "Publish", "Delete note"); the same action keeps its name through the flow ("Publish" → "Published") (`writing.md › Best Practices`; SKILL.md Lens 5).
- [ ] `[P1]` One capitalisation convention per element type, applied everywhere (sentence case for this app's voice) (`writing.md › Best Practices`; SKILL.md Lens 5).
- [ ] `[P0]` Errors: what went wrong + how to fix, in the interface's voice, no blame, no "we", no "oops"/"uh-oh" (`writing.md › Best Practices`; `inclusion.md › Welcoming Language`).
- [ ] `[P1]` Empty states invite the next action; no crucial info parked there (`writing.md › Best Practices`; NN/g empty states).
- [ ] `[P0]` No jargon or system vocabulary in UI copy: DNA, mirror, metabolised, fingerprint, clusters, chains, gloss, read-only, "the system's state" (`inclusion.md › Welcoming Language`; the coherence pass G6; Linear Method "aim for clarity — don't invent terms").
- [ ] `[P1]` No explanatory paragraph doing design's work; one line under a title at most; tooltips allowed (`writing.md › Best Practices`).
- [ ] `[P1]` Desktop words: "click" / "select" / "press", never "tap" (baseline 0 "tap" hits — keep it) (`writing.md › Best Practices › Device-specific language`).
- [ ] `[P1]` Pluralisation correct ("1 version", "1 note") (`writing.md › Best Practices`).
- [ ] `[P1]` Placeholders say format or scope ("Search titles, tags and body text", "name@example.com") (`text-fields.md › Best Practices`; `writing.md › Best Practices`).

### E. Desktop conventions (Tauri translation)

- [ ] `[P1]` **One command menu holds every command.** The palette (Ctrl+K) is Aswattha's menu bar: every titlebar, sidebar, tab, note and screen action must exist there with its shortcut (baseline missing: Close tab, Reopen closed tab, Split right, New folder, Rename, Delete note, Publish, Export/Import, Keyboard shortcuts, Quit). Add an app-menu button (⋯ or hamburger) in the title bar so the menu is visible without knowing Ctrl+K (`cross-platform.md › Conventions to check`; `toolbars.md` macOS; Superhuman palette rules #1–3: available everywhere, central, omnipotent, forgiving — fuzzy + synonyms).
- [ ] `[P1]` **Standard shortcuts are respected, custom ones are few:** Ctrl+Z / Ctrl+Shift+Z, Ctrl+C/V/X, Ctrl+A, Ctrl+F (find in note), Ctrl+S (save/version), Ctrl+W (close tab), Ctrl+Tab (cycle), Ctrl+, (settings), Ctrl+N (new), Esc (cancel/close), Alt+←/→ (back/forward), Ctrl+=/−/0 (content zoom). Check Ctrl+H doesn't shadow a system shortcut on any target platform (`keyboards.md › Best Practices`).
- [ ] `[P1]` **Right-click context menus** on tabs, sidebar rows, library cards, relation chips, history entries, board cards — relevant items only, all mirrored in the palette/main UI (`context-menus.md › Best Practices`). Baseline: only graph and Board (an earlier pass adds sidebar folder/rename).
- [ ] `[P0]` **Nothing essential behind hover alone:** `.bk-rail-del` and `.rz-grip` also appear on `:focus-visible`, `.brail-add`/`.brail-dot` on `:focus-within` (already true), and each action also exists in the context menu/palette (`pointing-devices.md`; `code-audit.md` hover row).
- [ ] `[P1]` **Window:** custom title bar drags the window, double-click maximises, window controls are labelled and tooltipped, min size 1100×700 holds, chrome never zooms or selects (`windows.md › Best Practices`; Rishi's law 5).
- [ ] `[P1]` **Status bar** carries only quiet context (saved state, counts); no critical action and no list of settings keys (`windows.md › Best Practices`; the coherence pass). `[→ the coherence pass]`
- [ ] `[P1]` **Tooltips** on every icon-only control and cryptic glyph; a shared tooltip (300ms) instead of the browser `title` delay; `title` kept as fallback (`toolbars.md`; the coherence pass §3.2). `[→ the coherence pass]`
- [ ] `[P0]` **No browser artefacts:** no native `confirm`/`alert`, no default webview context menu on chrome, no blue text-selection on chrome, no link focus rectangles, no browser scrollbars on chrome.
- [ ] `[P2]` **Cursor conventions:** arrow on buttons and interactive rows, pointing hand only on links, text cursor on text (`Obsidian design guidelines`: "pointer cursor is only used when hovering over links"; OS conventions).
- [ ] `[P2]` **Keyboard shortcuts sheet:** `?` or Ctrl+/ opens a grouped overlay listing every shortcut (Superhuman/Linear style), so shortcuts are learnable without docs; palette rows and tooltips show keys inline (Raycast: show shortcuts inline, not only in tooltips).

### F. Industry exemplars — 10 details worth copying (with evidence)

- [ ] `[P2]` **1. Raycast's action bar.** A slim footer in the palette and the editor selection bubble showing 3–5 context actions with their keys (`↑↓ move · ↵ run · esc close`; `B bold · I italic · H highlight`). *Evidence:* Raycast consolidated actions, toasts, navigation titles and shortcuts into an action bar "so users learn action shortcuts" (Raycast, "A fresh look and feel").
- [ ] `[P2]` **2. Superhuman-grade command palette.** Same key opens and closes, focus restored; every command; fuzzy matching + synonyms ("archive" → save version, "find" → search, "dark" → night); each command has an icon; shortcut shown. *Evidence:* Superhuman, "How to build a remarkable command palette" rules #1–4.
- [ ] `[P2]` **3. The 100ms render.** Paint the change first, persist second; never a spinner under 100ms; skeleton matching the layout 100ms–1s; progress + cancel > 10s. *Evidence:* Superhuman 100ms rule; NN/g response-time limits.
- [ ] `[P2]` **4. Chrome that steps back.** Sidebar one notch dimmer, inactive text muted, smaller icons, fewer separators, softer 1px borders; content is the figure. *Evidence:* Linear, "A calmer interface for a product in motion" ("don't compete for attention you haven't earned"; "structure should be felt not seen"); Arc figure-ground.
- [ ] `[P2]` **5. Objects pop out.** The same item is a quiet row in a list and a full card in focus. *Evidence:* Things 3 "tasks as objects" (MacStories); AFFiNE block handle. *Aswattha:* note row ↔ note card; block row ↔ block card (an earlier pass); relation chip ↔ relation card.
- [ ] `[P2]` **6. The primary input is the biggest thing.** The Think bar / quick capture and the palette input are the largest, highest-contrast controls on their screens; focus ring blooms on arrival. *Evidence:* Raycast made the search bar bigger "because almost every interaction goes through it".
- [ ] `[P2]` **7. Empty states that teach with an example.** A filled sample + one action + one line. *Evidence:* Eden "a wall of examples, never a blank page" (the coherence pass §1); NN/g "use empty states to communicate system status and provide learning cues"; Stripe designs empty states with the same care as populated ones. *Aswattha:* empty Library shows one example source card and "Add a source"; empty Board shows a ghost card and "Add card"; empty Think shows an example thought; no-results offers "Search everything".
- [ ] `[P2]` **8. Cursor and icon grammar.** Arrow on buttons, hand only on links; one icon family with fixed stroke/caps/corner rules (24px canvas, 2px stroke, round caps, 2px radius — Obsidian/Lucide), optically centred with text. *Evidence:* Obsidian 1.0 design guidelines; Apple `icons.md › Best Practices`.
- [ ] `[P3]` **9. Contextual creation (the desktop Magic Plus).** One primary creation control that adapts to where you are — new note / new thought / new source / new folder — plus "New note here" on right-click. *Evidence:* Things 3 Magic Plus (MacStories); Linear "make the next action obvious".
- [ ] `[P2]` **10. The standing polish loop.** Every implementation thread walks the product like a user at 1440/1180/1100, night/day, zoom 100/150, logs friction, and pastes the `apple-audit.mjs` before/after diff in its report; defects fixed in the same cycle. *Evidence:* Stripe "friction logging / walking the store" (Craft and beauty, 2024); Linear "zero bugs policy — issues fixed within 7 days" and "does this improve quality?" (Why is quality so rare?, 2025).

**Juice budget (P3):** spend juice in one place — the Canopy/graph (node pull, bloom, settle) and commit feedback (a quiet pulse or toast), never on chrome buttons; no screen shake; sound optional and off by default, one soft sound for capture/commit, never the only feedback ("Juice it or lose it": sound is the most cost-effective juice, shake is powerful — use with care; Material sound guidance: silence is part of the design). No confetti.

### G. Premium-app psychology — clearing the commodity ceiling (Tim Gabe, "The Psychology of Premium Apps", 15 Oct 2026)

**The thesis (observed from the transcript, condensed).** "The brain has no premium detector, but it keeps score quietly of every piece of evidence that a product is good." AI has raised the floor: anyone can get "the AI look" in a day, so good-looking screens no longer clear what the video calls **the commodity ceiling** — the line every product has to clear to feel premium. Packaging studies (cited in the video, 2010 and 2021) found that looks get you *picked*, but evidence of a good product gets you called *premium*. "Pretty and premium were never the same." What a tool learns, every competitor gets the same day, so it becomes the new floor; what stays yours is thinking through every state for your users. The evidence lives in three places: **the unglamorous parts AI leaves out** (showing what the system is doing, letting you undo, helping you recover when an error happens — the video cites a mid-2026 study of five AI building tools where about a quarter of the design reasoning never reached the interface, a gap the researchers called **design theater**), **cohesive experiences** across all screens (a 2009 York study moved a nav bar from left to right and time on the page more than doubled — users said it didn't slow them much), and **service recovery** (the service-recovery paradox: a well-handled failure can leave people as happy as, or happier than, no failure at all — like Chrome's offline T-Rex). "Walk your core flow and make sure your user always knows what just happened, that they can take it back, and that they know what to do next." "Open your product and break it on purpose… then design those states as carefully as your success screens." "What gets you past the commodity ceiling is what it's like to live in it."

**G1. Commodity ceiling — not the AI default `[P1]`**

- [ ] `[P1]` **Named point of view, logo removed.** Show a screenshot of each core screen (Home, Note, Library, Reader, Explore/Canopy, Think, Settings) with the wordmark hidden: a viewer can still say it is Aswattha — Basteleur, the Canopy, block-kind forms, the Charm data colours, true-black night / warm paper day. Not interchangeable with any AI-built notes app.
- [ ] `[P1]` **No AI-default look.** Zero hits for the slop list: purple/blue gradient hero, generic glassmorphic card grid, 01/02/03 filler markers, emoji icons, Inter, placeholder "feature tour" copy, lorem ipsum, stock empty-state clip art (an earlier pass's list).
- [ ] `[P1]` **The edge shows in small decisions.** Every core flow (Think → Note → Reader → Library → History → Publish) contains at least one inference or automation the user does not manage (state, tags, block kind, relations, reading state, title/author on import); no generic "Get started" / "Continue" / "Learn more" as a screen's primary action where a real verb exists.
- [ ] `[P1]` **Real content, not a demo tour.** First run and the demo vault show real work (a real note, a real source, a real thought), never a tour of the app's own syntax or a "later milestones" line (the coherence pass G12; Eden's "wall of examples").
- [ ] `[P1]` **No stock component-library defaults.** Every button, modal, field, chip, tab, toggle and tooltip comes from the shared `src/ui/` primitives + tokens — no unstyled or default-library control on any screen (the coherence pass §3.2).

**G2. Unglamorous UI gaps — the states AI leaves out `[P0/P1]`**

*Pass condition for the whole group: a state matrix exists for Home, Library, Note, Source reader, Reader, History, Lexicon, Board, Explore, Think, Palette and Settings, with all eight states designed and reachable — populated, loading, empty, error, partial, offline, long text, slow network — and each state has a screenshot or Playwright test.*

- [ ] `[P0]` **Every action leaves evidence within 100ms.** A click/keystroke either changes the screen (optimistic paint), shows an in-progress state, or shows a toast — never "I tapped and nothing happened" (design theater: "Did the tap work? Can I go back?").
- [ ] `[P0]` **State matrix complete.** Every list/screen has a designed populated, loading, empty, error, partial, offline, long-text and slow-network state — reachable by a documented test switch (Playwright route/network emulation or a dev toggle), not just in code comments.
- [ ] `[P0]` **Loading is designed, never bare text.** Skeleton/placeholder matching the final layout for 100ms–1s in familiar lists (Library, History, Lexicon, Palette, Board); a spinner only for short unknown waits; no bare "loading…" / "Opening…" line; the rest of the app stays interactive; no spinner with a "Loading" label.
- [ ] `[P0]` **Empty teaches.** Icon/tile + title + one plain line + one primary action; never "No records" / "Nothing here" while still loading (NN/g); teaches with a filled example where possible (exemplar 7); empty Library/Board/Think/History/Palette all use the same component.
- [ ] `[P0]` **Error is local, specific and actionable.** Shown next to the thing that failed (not a global alert); says what happened + what to do next + a Retry/recovery control; no raw `String(e)`, Rust debug output or stack trace in UI copy; one error component everywhere.
- [ ] `[P0]` **No "expecting anything instead of nothing".** Every rejected or failed action (too short, too small, empty, wrong type, duplicate, unsupported file) shows what was captured/attempted and what to do next — never a bare rejection or an empty result screen (the Undertone mic-test example).
- [ ] `[P0]` **No design theater.** Every control's result is visible or undoable; no fake progress, no decorative animation standing in for real state, no "Done" toast when the change is not visible in the UI.
- [ ] `[P1]` **Partial renders.** If one sub-resource fails (search index, graph rebuild, one source, one cover, one note in a list), the rest of the screen renders with a quiet inline notice for the missing part; no whole-screen block because one thing failed.
- [ ] `[P1]` **Offline works.** With the network off, the app opens and every local flow works; sync/publish surfaces say "Offline — changes saved locally" (not an error, not a blank page); reconnect resumes and shows "Synced".
- [ ] `[P1]` **Long text survives.** Titles, note names, tags, source titles, file paths and relation labels truncate with ellipsis or wrap to a fixed line count; no overflow, no mid-glyph clip, no horizontal scrollbar at 1100×700 or at zoom 150%; full text available on hover/detail.
- [ ] `[P1]` **Slow network is legible.** Every network-dependent action (sync, publish, metadata fetch, AI) shows progress after 1s, stays cancellable, times out with a recoverable message, and never freezes the UI; queued work is visible.

**G3. Cohesive experiences — one product across 80 screens `[P1]`**

- [ ] `[P1]` **One pattern per state across screens.** Limit/quota, empty, loading, error, offline, saved, synced each have exactly one component and one wording pattern — e.g. a quota uses the same badge + line + exact reset date + action everywhere (Undertone's two "sessions used" screens collapsed into one pattern: "2 of 2 sessions used", "You've used both sessions this month", the date they refresh).
- [ ] `[P1]` **Same word for the same thing everywhere.** Glossary grep over UI copy: note, source, thought, board, vault, version, publish, sync — no synonym for the same object on different screens (Linear Method: "aim for clarity — don't invent terms").
- [ ] `[P1]` **Same control, same behaviour everywhere.** Esc closes overlays, Ctrl+K toggles the palette, Ctrl+Z undoes, back/forward works, Tab order follows layout, close/confirm patterns match, hover/press/focus states match, one icon per action (no two icons for close/delete/settings).
- [ ] `[P1]` **Same visual grammar everywhere.** One page header (eyebrow + h1 + one-line sub + actions), one section head, one card, one button hierarchy, one radius/type/spacing scale (the coherence pass §3.2) — zero bespoke duplicates left.
- [ ] `[P1]` **Navigation never moves or hides between screens.** Sidebar, title bar and status bar keep the same position, height, controls and labels on every surface (the 2009 York nav-shift study cited in the video: moving a nav bar from left to right more than doubled time on the page and slowed later pages, while most users said it didn't slow them much).
- [ ] `[P1]` **The one-hour walkthrough.** Use Aswattha for an hour like a real user across Welcome → Home → Think → Note → Reader → Library → History → Settings → Publish → Palette and log every spot where it "stops feeling like the same product" (jarring layout jump, different spacing, different wording, different state treatment); zero unexplained stops in the core flow.
- [ ] `[P1]` **Connective tissue.** Every screen shows where it came from (tab, breadcrumb or back), one visible next action, and the same object keeps its title, icon, state chip and colour role across every screen.
- [ ] `[P1]` **Same structure at 1440 / 1180 / 1100.** Only density adapts — never the order of content, the primary action, or the mental model.

**G4. Service recovery — the worst-case moment `[P0/P1]`**

- [ ] `[P0]` **Every failure has a recovery path.** Retry, Undo, Go back, or a human next step (help/support, "copy details", "open the file"); no dead-end error with only "OK".
- [ ] `[P0]` **Risky actions can be taken back.** Undo toast with a named action ("Undo Delete Note") or a confirm with Cancel as default; after undo, the restored thing is scrolled into view.
- [ ] `[P0]` **Graceful failure copy.** What happened + why (if known) + what to do next, in plain words, with the object named ("Couldn't open ‘Lecture 3.pdf’ — the file was moved. Find it…"); no blame, no "we", no "oops", no raw exception, never "Something went wrong" alone.
- [ ] `[P0]` **Work survives failure.** A failed save/sync/publish/import preserves the draft, input and selection; retry continues from where it stopped; the form is never reset and nothing typed is lost.
- [ ] `[P1]` **Retry is idempotent.** Retrying a failed save/sync/publish/import never duplicates a note, version, book, source or highlight — it updates in place or says "already imported".
- [ ] `[P1]` **Timeouts are bounded and explained.** Every network/IPC call has a timeout; after it, the message names what timed out and offers Retry; the app stays usable.
- [ ] `[P1]` **Unexpected failures are caught.** An error boundary keeps the rest of the app alive, logs the detail, and shows a calm recovery card ("Reload the note", "Restore from history", "Copy details").
- [ ] `[P1]` **Recovery is verified by breaking it on purpose.** A test pass turns off the network mid-sync, removes a source file mid-read, renames the vault folder, fails publish, empties every list, opens a 0-byte note and a 10k-word note — every one lands on a designed state, never a blank screen or raw error.
- [ ] `[P1]` **Recovery ends quietly.** "Back online — synced", "Saved", "Restored" — and the normal state returns with no lingering error banner.
- [ ] `[P1]` **The three scariest moments are first-class screens.** Unsaved note lost, vault won't open, sync conflict / publish failed: each has a dedicated, calm, actionable screen — the "they caught me" moment the service-recovery paradox is about.

---

## Part 3 — Screen-by-screen five-second tests (zero-documentation comprehension)

Open each screen fresh. In five seconds, without reading docs, a layperson must be able to say: **what is this, what is the one thing to do here, and where do I go next?** Then check the one job and the one primary action.

| Screen | One job | The five-second test | Primary action |
|---|---|---|---|
| Welcome | Open or create a vault | Two plain choices, no milestone copy, product shown not described | Open folder / Create |
| Home | Resume or start thinking | One card to resume, one place to think, four plain entry points | Keep writing / Think |
| Note | Write and connect | Prose, not sigils; kinds read as forms; state/tags inferred with `auto`; neighbours visible | Continue writing |
| Library | Find a source | Covers + plain words; kind by icon tile not letter; one "Add" | Open / Add source |
| Source reader | Read and annotate | The real format (PDF/EPUB pages), annotations in the margin, no `.md` dump | Highlight / Add note |
| Reader | Choose a way through | Five visually distinct modes with live miniatures, no letter chips | Open the chosen mode |
| Lexicon | Meet your words | Words, where they came from, how they link; no jargon | Review / Open word |
| History | See and restore versions | Timeline of versions, readable prose, one "Restore" | Restore / Save version |
| Settings | Change a few things | ≤ 8 entries in 4 plain groups, labels say what ON does, At a glance cards actionable | Toggle / Open |
| Think | Catch a thought | One input, one verb ("Turn into note"), rest in `⋯` | Turn into note |
| Board | Arrange ideas | Empty board invites a drop/frame; tools labelled | Add card / Frame |
| Explore (Canopy) | See the whole | The tree/graph is the hero; controls legible; no fps/debug chrome at rest | Click a node |
| Practice | Recall and grade | One question, one grading row, progress visible | Reveal / Grade |
| Cultivate | Advance a thread | Inferred chips, one accept | Accept / Write |
| Flow wizard | Shape a note | Free text, inferred kind, live preview, no type `<select>` | Confirm & create |
| Publish | Share a note | Preview is prose, options inferred, one Publish | Publish |
| Palette | Run any command | Every command present, keys shown, scroll follows selection | Enter |

---

## Part 4 — Measured baseline (main `05e252b`, 2026-12-31) and targets

Run `node handoffs/the polish research pass/apple-audit.mjs <apps/desktop/src>` to reproduce.

**Contrast (WCAG 2.x), night / day on `--bg-1` (#0d0d16 / #E9EEF7):**

| Token | Night | Day | Target |
|---|---|---|---|
| `--ink` | 16.98 | 16.08 | ✓ |
| `--ink-2` | 12.20 | 12.57 | ✓ |
| `--dim` | 7.42 | **4.09** | ≥ 4.5 both → the coherence pass day `#52607A` (5.79) |
| `--faint` | **3.95** | **2.54** | ≥ 4.5 both → the coherence pass night `#7f8599` (5.26), day `#5F6E85` (4.73) |
| `--ghost` | 2.20 | 1.55 | decoration only, never text |
| `--accent` | 6.03 | 4.86 | ✓ (indigo) |
| `--accent-hi` | 9.31 | 6.28 | ✓ |
| `--green` | 11.47 | **3.01** | day text variant ≥ 4.5 |
| `--amber` | 12.57 | **3.23** | day text variant ≥ 4.5 |
| `--sky` | 10.27 | **3.08** | day text variant ≥ 4.5 |
| `--rose` | 8.03 | **4.09** | day text variant ≥ 4.5 |
| `--violet` | 7.56 | 4.58 | ✓ |

**Accent presets on `--bg-1`:** night sky 10.27 / violet 7.56 / amber 12.57 — pass. Day sky 3.08 (hi 4.41), violet 4.58 (hi 6.57), amber 3.23 (hi 4.97) — sky and amber fail for text.

**Literal counts (16 CSS files, 110 TS/TSX files):**

| Metric | Now (05e252b) | Target |
|---|---|---|
| Font-size literals | 21 distinct (8–28px); 737 `font:` shorthand px sizes; 436 declarations ≤ 11px, 160 ≤ 10px | ≤ 12 distinct, no content text < 12px, `--fs-*` tokens used everywhere |
| `var(--fs-*)` used in CSS | 3 | all type roles |
| Border-radius literals | 22 distinct | 6 tokens + 50%/inherit |
| z-index values | 30 distinct | ≤ 8 named layers |
| `!important` | 27 | 0 outside reduced/glass overrides |
| `color: var(--faint)` rules | 255 | 0 below 4.5:1 (fix token, not rules) |
| Glass selectors in main `:is()` | 47 (incl. content cards, reading panes, forms) | functional layer only (~15–18) |
| `@font-face` / `font-display: block` | 8 / 8 | 8 / 0 (swap or optional) |
| `prefers-reduced-motion` blocks | 2 (duplicate) | 1 |
| `prefers-contrast` rules | 0 | ≥ 1 block |
| `:focus-visible` rules / `outline: none` focus rules | 14 / 3 | outline-based, no shape mutation |
| `window.confirm/alert/prompt` | 1 (`SourceReader.tsx:214`) | 0 |
| Transition duration one-offs | 90, 200, 600, 700, 900ms (+ `.thinkbar` 900ms ring) | only 120/180/260/320/600ms |
| Content zoom | webview locked, app-level 80–150% ✓ | verify 150% layouts |
| Window minimum | 1100×700 | verify all screens |

**Measured hit sizes on main:** `.icon-btn` 28×28 (meets desktop default), `.icon-btn.sm` 24×24, `.note-row`/`.folder-row` 28 high, `.chip` 29 high, `.state-chip` 22 high, `.bk-status-chip.sm` 18 high, `.bk-fmt` 18 high, `.kbd` 19 high (non-interactive). Anything clickable below 28 gets invisible hit padding.

---

## Part 5 — What not to copy

### From Apple

| Apple thing | Why not here | Translation |
|---|---|---|
| SF Symbols, SF Pro / New York | No SF font files; SF Symbols are Apple-only | One bundled icon set with a consistent stroke weight matched to text (Aswattha's own icons); Basteleur + Figtree + Source Serif 4 + JetBrains Mono |
| iOS tab bar / bottom navigation | Desktop app | Title-bar pinned tabs + sidebar + palette |
| macOS menu bar / Dock menu | Tauri on Linux/WebKitGTK with custom decorations (`decorations: false`); no native menu in Rust | In-app command menu: palette (Ctrl+K) + visible app-menu button; native Tauri menu where the platform supports it |
| Dynamic Type API | Web view has no Dynamic Type | App-level content zoom 80–150% on content surfaces only; verify at 150% |
| Native sheets, popovers, alerts | CSS-drawn in the webview | In-app Modal, Popover, Confirm components with the same rules (one at a time, Esc, focus trap, opaque over text) |
| Apple system colours (`label`, `systemGroupedBackground`) | Not Apple platforms | Semantic CSS custom properties (`--ink`, `--bg-1`, `--panel-solid`, `--dim`, `--faint`, `--accent`) |
| "Don't offer an app-specific appearance setting" | Rishi's design law: night default (Onyx / Ink), warm paper day | Keep the night/day toggle; add Auto following `prefers-color-scheme` on first run; test both themes |
| Liquid Glass native API / `window-vibrancy` | Linux AppImage on WebKitGTK; glass is CSS | CSS `backdrop-filter` on the functional layer only; Settings → Glass off = reduced-transparency path (`prefers-reduced-transparency` unavailable in WebKitGTK) |
| Apple Pay, haptics, iPhone Duo, widgets, Live Activities, visionOS, watchOS, tvOS, App Clips | Not applicable | Ignore |
| Apple's title-style button capitalisation | This app's voice is sentence case | Sentence case consistently; verb-first labels |
| "Tap" | Desktop | "Click", "select", "press" |
| "Never use color in the content layer" taken literally | Aswattha is a thinking tool with data colour (block kinds, Canopy regions, marks) | Colour in content is data, always paired with form/shape/word; chrome stays quiet |

### From the industry exemplars

| Thing | Why not here | Translation |
|---|---|---|
| Linear's information density | Fine for issue lists; a thinking tool needs air, prose and larger text | Keep Linear's calm chrome, not its table density |
| Raycast's transient launcher model | Aswattha is a persistent workspace; a palette-only app hides its own navigation (Arc's auto-hide and the "loved is not the same as needed" lesson) | Palette complements visible navigation; never the only way to reach a surface |
| Things 3's Magic Plus drag | Touch gesture; floating button drags are clumsy with a mouse | Contextual "+" / "New note here" / right-click |
| Superhuman's keyboard-only intensity | Power-user tool; a layperson must stay mouse-discoverable | Every shortcut has a visible command; nothing keyboard-only |
| Notion's blank-page flexibility | "Flexible software lets everyone invent their own workflows, which eventually creates chaos" (Linear Method) | Opinionated defaults + inference; one-tap overrides (Rishi's law 1) |
| Figma's expert-tool complexity | Aswattha is zero-documentation for a layperson | Depth on demand; shallow entry (Obsidian's "shallow waters, infinite depth") |
| Obsidian's infinite settings/plugins | Knobs for everything make the app feel unfinished | Settings ≤ 8 entries; great defaults |
| Juice overuse (confetti, screen shake, sound on every action) | Game-feel polish can erode immersion; "Don't Juice It or Lose It" pushback; sound needs quiet hours | One juicy moment (Canopy), optional sound off by default, no shake on chrome |
| Dark-pattern engagement (streak guilt, fake urgency, infinite feeds) | an earlier pass's domain | Healthy habit design only |

---

## Part 6 — Review procedure (for the thread that audits or implements)

1. **Build and serve** the app headless (`vite preview`, Playwright chromium-1260 at 1440×900, 1180×760, 1100×700; night and day; zoom 100% and 150%). Never pop windows on Rishi's desktop.
2. **Measure, don't estimate:** computed styles, contrast from hex values (blend alpha over the real background), hit-rect sizes via `getBoundingClientRect`, tab-stop ring screenshots, console errors.
3. **Run the five lenses in order** and tag every finding Critical / High / Medium / Low. Accessibility failures are Critical. Convention breaks that confuse are High. Suboptimal patterns and inconsistencies are Medium. Polish and edge cases are Low.
4. **Write each finding** as What / Why (source `file › Heading` or "judgment") / Fix (exact token, selector, value).
5. **Sequence the work:** P0 → P1 → P2 → P3 (accessibility → conventions → craft → delight).
6. **Re-run `apple-audit.mjs` and the checklist** after the change; paste before/after numbers in the report. Green CI is not evidence of polish; the numbers and the zoomed crops are.


---

## Corrections and the evidence floor (from the studies deep dive)

- **Service recovery is satisfaction-only.** de Matos, Henrique & Rossi 2007: the recovery paradox is positive on **satisfaction**, nonsignificant on repurchase, word-of-mouth and corporate image; it holds under specific conditions (McCollough et al. 2000). Design recovery for the person's satisfaction — never as a growth hack.
- **The user-test protocol is 5–10 people per round**, silently, on the real task. "Five users find 85%" is an average with high variance (Faulkner 2003: some 5-user groups ~55%); Hwang & Salvendy 2010: 10±2 for 80%.
- **Design theater is real**: Imteyaz et al. 2026 — >25% of AI design rationales never reach the interface (34% for functional requirements). Verify every state in the running app (Playwright asserts text preserved on error and Undo restores).
- **The HIG is convention, not evidence**: keep the accessibility floor (contrast, hit sizes, legibility, reduced motion, focus, labels, loading/feedback, undo, plain writing, consistency); drop Apple chrome and the folklore (golden ratio, three-tap rule, 7±2 as a menu limit).
- **Unverified claims to ignore**: York 2009 navigation study; the 60%/79% payment case; "270 million Dino plays" as evidence; packaging studies 2010/2021.
