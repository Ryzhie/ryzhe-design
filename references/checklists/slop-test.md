# Aswattha Slop Test — release checklist (binary)

**Run before every release.** Rationale, measurements and sources: `plans/aswattha-slop-test.md`. Script: `handoffs/the slop-test pass/slop-test.mjs`. Evidence from the 2026-12-31 baseline (`73ab8f1`, v0.2.0+an earlier pass): `handoffs/the slop-test pass/{metrics,summary}.json`, `renders/the slop-test pass/slop-test-scorecard.html`.

```
python3 -m http.server 4196 --bind 127.0.0.1 --directory apps/desktop/dist
NODE_PATH=$(npm root -g) node handoffs/the slop-test pass/slop-test.mjs http://127.0.0.1:4196/ out/
```

**Gate:** Layer 0 = 0 FAIL · Layer 1 ≤ 2 HIT · Layer 2 ≥ 20/24 · Layer 3 = no Critical (A) failure. Anything else: do not ship.

---

## Layer 0 — Floors (binary, blocking; measured by the script)

| # | Floor | Threshold | 2026-12-31 baseline |
| --- | --- | --- | --- |
| 0.1 | Text contrast | Every text node ≥ 4.5:1 (3:1 large ≥24px or ≥18.66px bold), both themes, composited backgrounds | **FAIL** — 230 nodes; night 3.78:1, day 2.71:1 |
| 0.2 | Content floor | ≤5% of text nodes ≤10.5px; nothing below 11.5px | **FAIL** — up to 33% ≤10.5px; 7.5–9.5px CSS sizes |
| 0.3 | Focus ring | Every keyboard stop shows a ring (own outline/box-shadow or ancestor ring) | **FAIL** — 2 of 34 stops (Think textarea, resize handle) |
| 0.4 | Focus shape | Focus never changes radius/size/position | **FAIL** — pill 999px → 8px on focus |
| 0.5 | Accessible names | Every icon-only control has a name (aria-label/title/sr-only) | PASS — 0 unlabelled |
| 0.6 | Hit targets | No control under 24×24; default 28×28; min 20×20 | **FAIL** — 7–40 per screen under 24×24 |
| 0.7 | Reduced motion | `prefers-reduced-motion: reduce` stops all looping animation | PASS — 0 running |

Manual floors (not in the script; check on the build):
- [ ] 0.8 Keyboard-only path reaches every command and flow; no focus trap; Esc closes every overlay.
- [ ] 0.9 State is never colour-only (word + colour + shape); colour-blind check on chips/dots.
- [ ] 0.10 Reduced transparency → opaque surfaces; increased contrast → stronger fills/rims.
- [ ] 0.11 No dark patterns: no fake urgency, no confirmshaming, no roach motel, no hidden costs, no notification spam.
- [ ] 0.12 No browser artefacts: chrome not selectable, no webview zoom of the shell, no drag ghosts (an earlier pass).

---

## Layer 1 — Machine tells (19 checks; 0–2 Clean · 3–5 Light slop · 6+ Heavy slop)

- [ ] 1. **Default font dominates** — ≤50% of text in a banned/default face (Inter, Inter Display). *Baseline HIT: 70–85%.*
- [ ] 2. **Near-identical sizes** — no ≥2 pairs within 1px; ≤8 distinct sizes per screen. *HIT: 10–14 sizes, 9 pairs.*
- [ ] 3. **Off-scale sizes** — every rendered size is on the declared scale. *HIT: 45–82 nodes off-scale.*
- [ ] 4. **Low-contrast grey** — 0 failing nodes. *HIT: 230.*
- [ ] 5. **Tiny uppercase tracked labels** — <3 per screen (none under 13px with tracking ≥0.3px). *HIT: 32 History, 14 Lexicon.*
- [ ] 6. **Coloured glow shadows** — 0 in chrome. *HIT: 35–52 glowing elements.*
- [ ] 7. **Colour wash blobs behind content** — 0. *HIT: 5 per screen.*
- [ ] 8. **Hue gradients / gradient text** — 0. *ok: 0.*
- [ ] 9. **Pill everything** — ≤35% of rounded elements are pills. *HIT: 56% Library, 48% Reader, 44% History.*
- [ ] 10. **A new grey per element** — ≤5 neutral text shades per screen. *ok: 5.*
- [ ] 11. **Off-grid spacing** — ≤25% of padding/margin/gap values off the 4px grid. *HIT: 40–70%.*
- [ ] 12. **Cards inside cards** — <2 pairs (excluding code blocks). *HIT: 7 in History.*
- [ ] 13. **Icon sizes** — ≤4 distinct sizes per screen (≤32px SVGs). *HIT: 6–7 (9–18px).*
- [ ] 14. **Button soup** — ≤8 surfaced control variants per screen. *HIT: 6–20 (Note 20).*
- [ ] 15. **Decorative looping motion** — 0 non-live infinite animations. *HIT: 4 aurora drifts.*
- [ ] 16. **Greeting headline / exclamation copy** — no "Good morning/Welcome back/Hello" H1; 0 UI "!". *HIT: "Good afternoon."*
- [ ] 17. **Hype words / AI-speak** — 0 (supercharge, seamless, unlock, magic, AI-powered, 10x…). *ok: 0.*
- [ ] 18. **Un-explained jargon** — 0 from the list (DNA, metabolised, mirror coverage, sigil, zettel…). *HIT: fleeting, cultivate, canopy, DNA, mirror coverage.*
- [ ] 19. **Centered everything** — ≤40% of text nodes centred. *ok: 38%.*

---

## Layer 2 — Human tells (12 questions, 0/1/2; ≥20/24 to ship)

- [ ] 2.1 **Point of view** — you can name the one thing this screen would be remembered by. *Baseline 2/2.*
- [ ] 2.2 **Signature element** — one small detail only this product has, used consistently. *1/2.*
- [ ] 2.3 **Swap test** — swap the product name for another note app's; the screen should NOT fit. *1/2.*
- [ ] 2.4 **One bright element, quiet chrome** — richness in one or two content moments; chrome neutral. *0/2.*
- [ ] 2.5 **Hierarchy in five seconds** — where am I and what is the one thing to do, without reading? *1/2.*
- [ ] 2.6 **One primary action per view** — one or two prominent controls; the rest secondary or behind `⋯`. *1/2.*
- [ ] 2.7 **Zero-documentation comprehension** — a layman understands by looking; no paragraph does design's job. *0/2.*
- [ ] 2.8 **State visible, not colour-only** — word + colour + shape, same meaning everywhere. *1/2.*
- [ ] 2.9 **Copy says what happens** — verbs, no hype, no jargon, no greeting headline. *1/2.*
- [ ] 2.10 **Real content** — real prose, real covers, plausible data; no editor-syntax demos or placeholders. *1/2.*
- [ ] 2.11 **Craft** — 1px, optical alignment, wording, motion finished; measured with zoomed crops. *1/2.*
- [ ] 2.12 **Template check on the look** — palette, type and layout chosen from the product's world, not habit. *0/2.*

**Baseline: 10/24 → template risk.**

**Five-second tests (use on every screenshot):**
1. Where am I? (one plain title, no paragraph needed)
2. What is the one thing to do here? (one primary action, largest + highest contrast)
3. What are the things on screen? (recognisable icons + plain names; no letter codes, sigils, raw ids)
4. What state is each thing in? (word + colour + shape, same meaning everywhere)
5. What happens if I click? (affordance visible; hover/focus/pressed; no dead ends)
6. Do I need a manual? (delete every sentence doing design's job)

---

## Layer 3 — Platform-agnostic HIG checklist (Apple principles → Tauri desktop; binary)

### A. Accessibility floor — Critical (any unchecked = do not ship)
- [ ] A1 All text ≥4.5:1 (aim 7:1 small text in dark); both themes; increased-contrast tokens exist.
- [ ] A2 No text below 11.5px; content/meta ≥12px.
- [ ] A3 Text scales with the setting (`rem` + app content zoom); largest size survives with hierarchy.
- [ ] A4 Every control has a visible focus indicator; focus does not change shape/size/position.
- [ ] A5 Keyboard-only reaches every flow; reading-order tab order; no trap.
- [ ] A6 Controls ≥28×28 default, ≥20×20 min; hit area ≥24×24.
- [ ] A7 Every icon-only control has an accessible name.
- [ ] A8 State never colour-only.
- [ ] A9 `prefers-reduced-motion` stops non-essential animation/loops.
- [ ] A10 Reduced transparency → opaque fallback; increased contrast → stronger fills/rims.
- [ ] A11 No auto-dismissing time-boxed UI; no flashing >3/s.
- [ ] A12 Errors next to the field, describe the fix, never blame.
- [ ] A13 No dark patterns.

### B. Hierarchy and layout
- [ ] B1 One plain title + one obvious primary action (≤2 prominent buttons).
- [ ] B2 Hierarchy from size + colour + space, not weight alone or more labels.
- [ ] B3 Reading order top→bottom, start→end; important things near top/leading edge.
- [ ] B4 Grouping by space: inside-group gap < between-group gap; aligned columns.
- [ ] B5 Progressive disclosure; nothing essential behind hover alone or an unmarked `⋯`.
- [ ] B6 Layout adapts by width/container, not device; same functions at every size (1024–1920).
- [ ] B7 No dead empty band; first screen composed as a whole.
- [ ] B8 Nothing critical at the bottom of the window; nothing under the title bar.
- [ ] B9 Prose column ≤720px; page padding 24–32px.

### C. Type
- [ ] C1 One display, one text/UI, one mono (code/figures only).
- [ ] C2 Declared scale of ~7 roles; every size on it; no near-duplicate sizes.
- [ ] C3 Weights 400–600; no 700–900 headings.
- [ ] C4 No uppercase tracked labels under 13px; sentence case.
- [ ] C5 No negative tracking on small text.
- [ ] C6 Body 1.5–1.7 line-height; long-form 1.6–1.75; headings 1.05–1.25.
- [ ] C7 `tabular-nums`, one number format; mono for code/figures.
- [ ] C8 No italic emphasis, no gradient text, no text baked in images.
- [ ] C9 Prose uses the content face (Source Serif 4), not the UI face (Figtree).

### D. Colour and contrast
- [ ] D1 One neutral ramp tinted to the product's world; three text roles; surfaces never read as a colour.
- [ ] D2 One accent, used rarely, ≥4.5:1 with text on it.
- [ ] D3 Semantic colours carry meaning only, toned to the palette.
- [ ] D4 One colour = one meaning; works in light, dark, increased contrast.
- [ ] D5 No hue gradients, gradient text, coloured glows, washes/blobs, neon borders.
- [ ] D6 Borders are quiet hairlines (6–10% text colour); dark depth from surface steps + hairlines.
- [ ] D7 Light theme warm paper (not cold blue-white); dark theme true/near black (not blue-black default).
- [ ] D8 No new grey per element; no five lavenders.

### E. Materials and depth
- [ ] E1 Two layers only: content opaque; glass only on functional chrome.
- [ ] E2 Glass restrained: title bar/sidebar/popovers only, never cards or body text.
- [ ] E3 Regular vs clear variant correct; clear only over media; dimming ~35% when bright.
- [ ] E4 Glass never shrinks hit regions; text on glass ≥4.5:1 at rest.
- [ ] E5 Scroll edge fade/blur where content meets a bar (no solid painted bar).
- [ ] E6 Reduced transparency → opaque; increased contrast → stronger rims; reduced motion → no morph.
- [ ] E7 Prefer native window material; `prefers-reduced-transparency` is not exposed on WebKitGTK/Linux — read natively or offer a setting.

### F. Motion
- [ ] F1 Motion explains change; none for its own sake.
- [ ] F2 One easing curve; 3–4 durations (feedback 120–180ms, popovers 160–220ms, entrances 300–500ms, stagger 40–60ms).
- [ ] F3 No loops on non-live things; no shimmer headings; no breathing glows.
- [ ] F4 No `transition: all`; no `hover:scale`; press ≤0.985; rise 6–12px.
- [ ] F5 Transform/opacity/colour only; never width/height/top/left or large blurs.
- [ ] F6 Interruptible, cancellable, never blocks the next action.
- [ ] F7 Reduced motion: loops/zoom/parallax/blur off; fades replace movement.

### G. Controls, states, feedback
- [ ] G1 Three button variants (primary, secondary, icon) + seg + chip; one radius per size class.
- [ ] G2 Radius by size: tag 4–6, control 8–10, card 12–16, panel 14–20; nested = outer − padding; pills earned.
- [ ] G3 Hover/focus/pressed/disabled/loading states in palette; disabled explained or dimmed, not hidden.
- [ ] G4 Destructive/irreversible warns with Cancel; everything else undo.
- [ ] G5 Feedback inline near the thing; alerts only critical + actionable.
- [ ] G6 Loading: something appears immediately, app stays usable, determinate when possible.
- [ ] G7 Empty states say what goes here + next action.
- [ ] G8 Errors say what went wrong + how to fix; no "oops".
- [ ] G9 Forms pull from what the app knows, choices over typing, validate dynamically, never ask twice.
- [ ] G10 Action keeps its name through the flow ("Publish" → "Published").
- [ ] G11 No dead ends: back/forward, Esc, breadcrumb or close on every screen.

### H. Desktop / Tauri conventions
- [ ] H1 Native menu bar (or tray) exposes every command; standard shortcuts; few custom ones.
- [ ] H2 Right-click context menus where expected; never suppress the native menu without a replacement.
- [ ] H3 Standard window controls; resizable; layout survives 1024–1920.
- [ ] H4 Nothing essential depends on hover alone.
- [ ] H5 Content selectable; chrome not; no browser artefacts (an earlier pass).
- [ ] H6 Settings under app menu/gear, plain groups, sensible defaults.
- [ ] H7 Shortcuts shown as keycaps; every shortcut has a visible control.
- [ ] H8 Tabs/windows preserve state; reopen restores the last place.
- [ ] H9 Native text editing behaviour (IME, undo, spellcheck) not broken by custom widgets.

### I. Writing and copy
- [ ] I1 Labels are verbs that say what happens.
- [ ] I2 Sentence case consistently.
- [ ] I3 No hype, no exclamation, no greeting headline; title names the context.
- [ ] I4 No jargon in chrome; plain names + show the concept.
- [ ] I5 Errors specific, near the problem, no blame, no interjections, say the fix.
- [ ] I6 Empty states invite the next action; not documentation.
- [ ] I7 Settings labels describe the ON state; description only if needed.
- [ ] I8 One number format, tabular; no invented precision or unverifiable claims.
- [ ] I9 Placeholders show format; no trailing periods on labels/buttons.

### J. Icons
- [ ] J1 One icon set, one stroke (1.5), 16/18px in UI (14/20 with purpose).
- [ ] J2 Icons match text weight, take the text role colour, never own colours.
- [ ] J3 Same icon box width; labels align.
- [ ] J4 Optical alignment; asymmetric icons padded in the asset.
- [ ] J5 Every icon labelled or named; useless icons removed.

### K. Craft and point of view
- [ ] K1 One-sentence thesis for the screen; what it will be remembered by.
- [ ] K2 One signature element, used consistently; boldness in one place; rest quiet.
- [ ] K3 Swap test fails (couldn't be another product's screen).
- [ ] K4 Structure encodes information (labels, dividers, numbers say something true).
- [ ] K5 Remove one accessory — something can go without loss.
- [ ] K6 No template tells (cream+terracotta serif, near-black+acid green, broadsheet hairline, 01/02/03 non-sequence, big number over small label).
- [ ] K7 Optical alignment + 1px checked with measurements and zoomed crops; lockup centred.
- [ ] K8 Logo = wordmark + flat mark; no gradient tile, glossy orb or sparkle.
- [ ] K9 Real content: real prose, real covers, plausible data; no lorem/`[X]`/placeholder avatars.
- [ ] K10 Seed/demo content is product design — it is the first thing a new person reads.

### L. Loading, onboarding, first run
- [ ] L1 Start instantly; restore state; no splash delay, legal walls or setup questions the app can answer.
- [ ] L2 Defer non-essential setup; sensible defaults; one-tap create/open.
- [ ] L3 Teach through use; onboarding optional, skippable, never repeated.
- [ ] L4 Permissions requested in context with an honest reason.
- [ ] L5 First run shows the product working (real note, real graph), not a feature tour.
- [ ] L6 No splash as branding.

---

## Release record

| Date | Build / commit | Floors fail | Tells hit | Human /24 | HIG Critical | Verdict | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-31 | `73ab8f1` (dist 14:04, v0.2.0+an earlier pass) | 5 / 7 | 15 / 19 | 10 / 24 | A2, A4, A6, A8 (F1–F4, F17; colour-only sidebar dots) | **FLOOR FAIL** | baseline audit (this thread) |
| | | | | | | | |
| | | | | | | | |
