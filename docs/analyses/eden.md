# Eden (eden.so) — the premium craft reference

**Source:** https://eden.so/ (homepage and feature pages fetched 2026-12-31; computed styles via Playwright); App Store id 6779744977, v1.0.26, 4.9★ from 169 ratings; walkthrough (Noah Vincent, 2026-09-10); Dan Koe LinkedIn post (2026-03-11).
**Type:** product teardown (observed) · **Evidence grade:** B for the craft patterns (observed); D for any numbers
**Analysed:** 2026-12-31 · images: `docs/images/eden/eden-home.webp`, `docs/images/eden/eden-boards.webp`

## What it is

Eden is Dan Koe's creator app — "AI Canvas & Drive" — rebuilt in 2026: creator research → boards → design → publish → store. It is a different product from Aswattha, but it feels like a solid product, and the transferable principles are the point of the study.

## What Eden gets right (with evidence)

1. **A wall of examples, never a blank page.** Every surface opens populated: Discover cards with real posts and stats, Library with 1,284 saved items, Boards with examples ("A wall of examples, not a blank page"). The free plan is a boards-only home with a cap, not an empty shell. *Take:* demo/first-run content must look like real work — a real demo vault; pre-fill Home, Library, Reader with recognisable content.
2. **Hierarchy through scale jumps, not more labels.** Boards page: H1 60.8 px serif → H2 49.6 px serif → body 16 px sans; App Store shots: a 40–44 px serif title, one line of 14 px sans, then the product. *Take:* Aswattha's H1 is fine; the problem was everything below it at 10–12.5 px and the same weight. Fix the scale; remove the 8–10.5 px strata.
3. **The sidebar is a short, labelled map — three layers, never a folder maze.** Workspace nav: New, Library, Discover, Custom AI, Publish, Chats; boards pinned (2–3), folders one level deep, sections as chips inside a board (`All` + Hooks/Research/Drafts). *Take:* tree + compact pulse row; one contextual rail on the note.
4. **Every state is designed, not defaulted.** Saved-to-library confirmation (green check, "Saved to your Library"), scheduled confirmation ("Scheduled for tomorrow at 6:15 AM"), platform status pills ("Posted to 6 platforms"), progress dots in multi-step flows, step counters ("Step 4 of 9 · Interests") with "Most answers are taps". *Take:* skeletons (the `shimmer` keyframe existed but was unused), real empty states, designed confirmations.
5. **Motion is small and consistent.** 150 ms `cubic-bezier(.4,0,.2,1)` for colour/background on buttons, rows, chips; 300 ms `cubic-bezier(0,0,.2,1)` for nav transform; entrances are 6–8 px translate + opacity; a slow pulse for live dots and a caret blink; nothing bounces; nothing runs 700–900 ms except a deliberate caret/shimmer. *Take:* standardise the durations (Aswattha had 90/200/600/700/900 ms one-offs and 178 transition rules with gaps) and apply them to every interactive element.
6. **Colour is semantic and sparse.** Near-monochrome with one warm tan multiplier badge (`24×`), one orange brand accent, green for success, amber for failure. *Take:* the indigo accent + semantic hues are right; the problem was the 12-hue Charm wheel leaking into chrome (coloured dots with no legend, 6 colours of letter chips in Reader) and 57% of text ≤11.5 px in `--faint`.
7. **The product is shown, not described.** The homepage is a live product surface (Discover feed, Library, Boards), not feature bullets; App Store screenshots are annotated product screens. *Take:* a Welcome screen with a 3-tile "Write → Link → See" strip with live mini-visuals so a layman sees what the app is in five seconds.

## What not to take from Eden

It is a SaaS content machine with AI credits, store fees and platform scheduling; Aswattha is a local-first thinking tool. Don't import gamified stats, upsell modals, credit counters or multi-platform publishing. Take the **craft**: example-filled surfaces, plain words, one visual language, designed states, short labelled navigation, one obvious action per screen.

## What it changed in Aswattha

The coherence pass's two governing rules (zero-documentation comprehension, zero logistics), the shared system (one type scale, one radius scale, one spacing scale, one easing), the states, the first-run win, and Home opening on the focused thinkbar.

## Counter-examples

| Don't | Do |
| --- | --- |
| An empty Home with a menu of options | A populated first run with real demo content and one focused capture field |
| Everything below the H1 at 10–12.5 px, same weight | Scale jumps: display 40 → title 28 → heading 20 → body 16 |
| A folder maze in the sidebar | A short labelled map: tree + compact pulse row; one contextual rail on the note |
| A text-only "loading…" | A skeleton in the final layout; a designed confirmation |
| 90/200/600/700/900 ms one-off transitions | Four duration tokens applied to every interactive element |
| 12-hue dots in chrome with no legend | Neutral chrome; data hues only where they mean something |
| A Welcome screen with no picture of the product | A 3-tile "Write → Link → See" strip with live mini-visuals |
