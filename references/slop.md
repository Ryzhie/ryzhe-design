# The AI-slop taxonomy and the Slop Test

What slop is, why it happens, the four failure modes, the tells by family, the 19 machine checks, the 12 human checks, and the worst design principles ranked. The binary release gate lives in `checklists/slop-test.md`.

## What slop is

**Slop is output that was generated and never looked at.** In UI it has a look you can spot across the room — and, more usefully for a team, it has *causes*: an agent with no design direction still has to pick a colour, a size, a radius and a spacing for every element, so it picks the likeliest value in its training data, one element at a time.

### The three mechanisms

1. **Defaults, not choices.** With no direction, the agent picks the most frequent value: Tailwind's indigo-500, Inter, the largest shadow, a 24 px card radius, a three-card row. *"The tell is not that Inter is bad, it is that Inter unchosen signals nobody made a typography decision."*
2. **Per-element decisions without a system.** Each element gets its own grey, its own size, its own radius, its own padding, because nothing said they must come from a list. That is how one page ends up with seven greys, five near-sizes and off-scale spacing — one fault seen three ways.
3. **Template recall.** Layouts come from the most common tutorials: centred hero, pill badge, three rounded feature cards, stat row, icon-title-paragraph grid.

**The cure is not "better taste". It is:** a short list of allowed values (a token system with a declared scale), a direction derived from the product (the design laws, the Canopy, block forms), and a check that measures the result against the list (this test).

### The four failure modes (so the test does not mistake one for another)

| Mode | What it is | Test |
| --- | --- | --- |
| **Slop** | Generated and never looked at: purple/indigo gradients, glows, emoji, tiny uppercase labels, uneven spacing, low-contrast grey | machine tells + floors |
| **Template** | Clean but interchangeable: swap the product name and the screen still fits any app | human tells: swap test, template check |
| **Trend-swap / over-design** | Replacing removed decoration with new decoration — glass, grain, noise, neon, bento grids | human tells: one bright element, quiet chrome |
| **Flattened personality** | Removing everything distinctive to pass a checklist; the app becomes beige | the protected list: the Canopy, block forms, Basteleur, the voice, the one-easing motion |

### The Aswattha baseline (measured on the rendered app at v0.2.0, 15 screen passes at 1440×900)

| Layer | Result |
| --- | --- |
| **Layer 0 — accessibility floors (7)** | **FLOOR FAIL — 5 of 7 fail**: contrast (230 failing text nodes; night worst 3.78:1, day worst 2.71:1), tiny text (up to 33% of nodes ≤10.5 px), focus (2 of 34 tab stops had no ring; a pill mutated from 999 px to 8 px on focus), hit targets (7–40 controls under 24×24 per screen) |
| **Layer 1 — machine tells (19)** | **15 hit** → Heavy slop on the tell count |
| **Layer 2 — human tells (12)** | **10 / 24** → template risk (the brand existed on Explore; the chrome was interchangeable) |

**The paradox that made the fix clear.** The strongest thing in Aswattha — the Canopy — is the *one place* additive glow belongs (a data moment, the "one bright element"). The weakness was that the same glow/wash language leaked into chrome: an indigo/sky/violet aurora behind every screen, a glowing coloured dot on every sidebar note, glowing chips and status dots. The fix was to delete the wash, flatten the chrome and keep the glow in the Canopy.

**The single biggest fix** was to stop rendering 70–85% of the interface in **Inter**. The crew's design law already banned it, yet `tokens.css` set `--font-sans: "Inter"` and 70–85% of visible text on every screen was Inter. It was the loudest "unchosen default" tell.

**The top 10 things Aswattha stopped doing**

1. Inter for 70–85% of text → Figtree + Source Serif 4.
2. The indigo/sky/violet aurora wash behind every screen → flat neutral canvas + grain.
3. Glowing dots in chrome (35–52 glowing elements per screen) → flat dots; glow only in the Canopy.
4. 8–10.5 px uppercase tracked micro-labels (32 on History) → ≥11.5 px, no decorative uppercase.
5. 10–14 type sizes per screen, 45–82 off-scale nodes → the 8-token scale.
6. Text failing 4.5:1 (230 nodes; `--faint` in both themes) → measured inks; Onyx faint 5.66:1, day faint 5.47:1.
7. Breaking the focus ring and mutating control shapes on focus → one ring rule, shape never changes.
8. Controls under 24×24 (up to 40 per screen) → 24 px minimum, 28×28 icon buttons.
9. Paragraphs and raw syntax doing design's job (DNA/mirror, Relations line, History footer, `** == {amber:} ![[ ]]`, `v1 ? ~`, `#000199`, "1 versions") → plain words, no raw syntax, no letter codes.
10. The cold blue-white day theme (`#F1F5FB`, hue 216°) instead of warm paper, with pills that disappear → warm paper `#f5f1e8` / `#f8f5ee` / `#fffdf8`.

**What the rev-2/rev-3 passes achieved:** 0 contrast failures across 12 night + day passes; 0 Inter; 0 off-scale type sizes; 0% off-grid spacing; 0 near-duplicate sizes; 0 glowing elements in chrome; 0 aurora washes; 0 missing focus rings; variants 3–8 per screen (from up to 20).

## Tells by family (with the mechanism behind each)

| Family | Tells | Mechanism |
| --- | --- | --- |
| **Type** | default face dominates; near-identical sizes; off-scale sizes; tiny uppercase tracked labels; thin weights at small sizes | defaults + no scale |
| **Colour** | low-contrast grey; a new grey per element; gradient text; hue gradients; colour-only state; purple-washed black; cold blue-white light | per-element decisions |
| **Surface** | pill everything; cards inside cards; glass on content; glow on chrome; wash blobs behind content; coloured drop shadows | trend recall + no layer rule |
| **Space** | off-grid spacing; one padding per element; centred everything; uneven section rhythm | no grid |
| **Motion** | decorative looping motion; long one-off durations; staggered reveals on every row; non-interruptible transitions | "delight = animation" |
| **Copy** | greeting headline; exclamation marks; hype words; unexplained jargon; letter chips; raw syntax; "No data." | template + no voice |
| **Controls** | button soup; icon-only without label; dead-end states; hidden affordances; hover-only actions | no hierarchy |
| **Craft** | 1 px misalignments; icons of six sizes; focus ring missing; targets under 24 px | never looked at |

## The 19 machine tells (0–2 Clean · 3–5 Light slop · 6+ Heavy slop)

1. **Default font dominates** — ≤50% of text in a banned/default face (Inter, Inter Display).
2. **Near-identical sizes** — no ≥2 pairs within 1 px; ≤8 distinct sizes per screen.
3. **Off-scale sizes** — every rendered size is on the declared scale.
4. **Low-contrast grey** — 0 failing nodes.
5. **Tiny uppercase tracked labels** — <3 per screen (none under 13 px with tracking ≥0.3 px).
6. **Coloured glow shadows** — 0 in chrome.
7. **Colour wash blobs behind content** — 0.
8. **Hue gradients / gradient text** — 0.
9. **Pill everything** — ≤35% of rounded elements are pills.
10. **A new grey per element** — ≤5 neutral text shades per screen.
11. **Off-grid spacing** — ≤25% of padding/margin/gap values off the 4 px grid.
12. **Cards inside cards** — <2 pairs (excluding code blocks).
13. **Icon sizes** — ≤4 distinct sizes per screen (≤32 px SVGs).
14. **Button soup** — ≤8 surfaced control variants per screen.
15. **Decorative looping motion** — 0 non-live infinite animations.
16. **Greeting headline / exclamation copy** — no "Good morning/Welcome back/Hello" H1; 0 UI "!".
17. **Hype words / AI-speak** — 0 (supercharge, seamless, unlock, magic, AI-powered, 10x…).
18. **Un-explained jargon** — 0 from the list (DNA, metabolised, mirror coverage, sigil, zettel, fleeting, cultivate, canopy…).
19. **Centered everything** — ≤40% of text nodes centred.

## The 12 human tells (0/1/2 each; ≥20/24 to ship)

1. **Point of view** — you can name the one thing this screen would be remembered by.
2. **Signature element** — one small detail only this product has, used consistently.
3. **Swap test** — swap the product name for another note app's; the screen should NOT fit.
4. **One bright element, quiet chrome** — richness in one or two content moments; chrome neutral.
5. **Hierarchy in five seconds** — where am I and what is the one thing to do, without reading?
6. **One primary action per view** — one or two prominent controls; the rest secondary or behind `⋯`.
7. **Zero-documentation comprehension** — a layman understands by looking; no paragraph does design's job.
8. **State visible, not colour-only** — word + colour + shape, same meaning everywhere.
9. **Copy says what happens** — verbs, no hype, no jargon, no greeting headline.
10. **Real content** — real prose, real covers, plausible data; no editor-syntax demos or placeholders.
11. **Craft** — 1 px, optical alignment, wording, motion finished; measured with zoomed crops.
12. **Template check on the look** — palette, type and layout chosen from the product's world, not habit.

**Five-second tests (use on every screenshot):** Where am I? · What is the one thing to do here? · What are the things on screen? · What state is each thing in? · What happens if I click? · Do I need a manual?

## The worst design principles — ranked

These are the *seductive* principles that produce bad apps, stated the way a team actually says them, with why each fails and what replaces it.

| # | The tempting principle | Why it fails | The principle that works |
| --- | --- | --- | --- |
| 1 | **"If people don't get it, explain it."** (documentation-first) | Paragraphs don't teach; they excuse a screen that doesn't show what it does. A layman reads none of it. | **Zero-documentation comprehension.** If a paragraph is doing the design's job, rename, show, or remove. |
| 2 | **"More options = more power."** (over-configuration, form-first) | Every field, type picker and toggle is logistics the person has to manage; it pushes the actual work away. | **Zero logistics.** The app infers from content and edit history; shows the inference quietly; one tap to override; never asks twice. |
| 3 | **"Consistency = make everything look the same"** (or its twin: every screen its own design) | Sameness flattens hierarchy; divergence makes people relearn. Both are inconsistency. | **One system, a few roles.** |
| 4 | **"Minimalism = remove until it's bare."** | Removing affordances produces mystery-meat nav, unlabelled icons and hidden features. | **Simplicity is not minimalism** — keep important things close, let less important things fall away. Anything clickable has to look clickable. |
| 5 | **"Delight = animation."** | Looping glows, hover scale and long transitions distract, cost frames, and make people wait. | **Motion explains change; brief, cancellable, rare on frequent interactions.** One easing, a few durations, reduced motion honoured. |
| 6 | **"Glass, glow and gradients = premium."** | They read as the 2026 AI template; they hurt legibility and performance. | **Two layers.** Glass only on the functional layer; chrome quiet; richness in one or two content moments. |
| 7 | **"Darker/cleaner = modern."** | Near-black + indigo wash and cold blue-white light are the default palette; low-contrast grey "looks calm in a mockup and fails on a real screen". | **A neutral ramp tinted toward the product's world**, three text roles, one accent, 4.5:1 minimum. |
| 8 | **"Make the brand bigger."** | Repeated logos and brand-coloured controls compete with content; brand colour on everything stops meaning anything. | **Content over branding**; brand colour for primary actions and status only; identity in type, tone and moments. |
| 9 | **"Platform conventions are boring; we're building something new."** | People's muscle memory (menu bar, shortcuts, right-click, window controls, text selection, hover feedback) is free usability; breaking it costs trust. | **Familiarity**; desktop conventions: native menu bar with every command, standard shortcuts, context menus, resizable windows. |
| 10 | **"We'll add onboarding to teach it."** | Onboarding is a symptom of a screen that doesn't explain itself; people skip it. | **Teach through use**: context tips at the moment they're relevant, sensible defaults, defer setup. |
| 11 | **"More data on screen = more useful."** | Stat rows, sparklines and mini-charts become decoration; people can't find the one thing they came for. | **Progressive disclosure**; stat cards are numbers; one main chart, compact stats. |
| 12 | **"Accessibility is a polish pass."** | Contrast, focus, targets and labels are foundations; retrofitting them breaks layouts and colour. | **Accessibility from the start; failures are Critical.** Fix the colour, not the size. |

## What the test deliberately does NOT flag (protect the brand)

- The Canopy's additive glow, particle nodes and travelling pulses — a data moment, the one bright element.
- Basteleur for the wordmark, poster moments and blockquotes; Source Serif 4 for reading and writing.
- The squircle radius scale and the glass on functional chrome.
- The voice: "A specification is a promise with a diff attached." — real content and a point of view are not slop.
- JetBrains Mono on real instruments (counts, shortcuts, paths).
- The single easing and brief causal motion.

## How to run the Slop Test

1. Render the screens at 1440×900 and 1180×760 in Night (Onyx and Ink) and Day.
2. Run the script (`slop-test.mjs`-style: computed styles, contrast, focus stops, targets, type sizes, spacing) → Layer 0 floors + Layer 1 counts.
3. Score the 12 human tells from the screenshots, blind to the code.
4. Verdict: any floor fail = do not ship; ≥6 machine tells = heavy slop; human tells <20/24 = template risk.
5. Record the result in the release record at the bottom of `checklists/slop-test.md` with the commit, date and the before/after numbers.
