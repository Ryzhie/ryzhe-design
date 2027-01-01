# ZettelFlow 3.8.5 — the graph look teardown

**Source:** the ZettelFlow Obsidian plugin's own source (`styles.css` 536 KB, 3,738 rules, 69 keyframes; `main.js` 3.3 MB minified) — a local teardown of the design language.
**Type:** source-code teardown (observed) · **Evidence grade:** B for the look (observed); D for any claim of effect
**Analysed:** 2026-12-31 · look: `docs/images/rev3/explore.webp`

## Key finding

ZettelFlow has no hard-coded brand palette: its CSS is built on Obsidian's theme tokens through `color-mix()`. What makes it look gorgeous is not a colour list — it is **three rendering tricks**:

1. **A WebGL2 additive particle graph** (with a Canvas2D fallback that reproduces the same look): nodes are soft glow sprites drawn with `globalCompositeOperation = "lighter"`; edges are instanced quads with a moving light pulse; the whole scene sits on a real perspective camera (yaw 0.6, pitch −0.32, dist 820) with exponential ease-over time and depth sorting.
2. **A dark-first "space" backdrop**: floating coloured nebulae (radial gradients at 22% alpha, additive) plus drifting points that sway on sine waves, with fresh points ringed by a breathing halo.
3. **Physical-feeling CSS motion**: a single house easing **`cubic-bezier(.22,1,.36,1)`** used 73×, hover lifts of 1–4 px, accent-coloured focus halos, glass `backdrop-filter` chips, and a few tasteful 3D moments (page-turn `perspective() rotateY(±96deg)`).

## What we take into Aswattha

- **The Canopy look**: dark-first field, additive glow **only in the graph**, soft glow sprites for nodes, thin edges with a travelling light pulse on the hovered path, the same exponential ease-over, depth sorting.
- **One easing**: `cubic-bezier(.22,1,.36,1)` is Aswattha's `--ease`; the 73× reuse is the discipline we copied.
- **Glass on the functional chrome** around the graph, never on the graph itself.
- **The graph is the backbone** (Design Law 3): every screen routes back to the Canopy; the local graph at the note's side uses the same visual language.
- **One bright element**: the Canopy is the one place additive glow belongs; the rest of the chrome is flat and quiet.

## What we reject

- Glow or wash anywhere outside the graph (the pre-rev-2 build leaked the glow into 35–52 chrome elements per screen).
- The nebulae as a background behind content (Aswattha's canvas is a flat neutral base + grain).
- Copying the plugin's code or assets (ideas only; the look is re-implemented).

## Counter-examples

| Don't | Do |
| --- | --- |
| Aurora washes behind every screen | Flat neutral canvas + grain; glow only inside the Canopy |
| Glowing dots in the sidebar tree | Flat dots; glow only in the graph |
| A different easing on every component | `--ease: cubic-bezier(.22,1,.36,1)` everywhere |
| Glass on the graph canvas or the note body | The graph is its own dark field; glass only on the chrome around it |
| A decorative graph that is not connected to the rest of the app | The Canopy as the backbone: every screen routes back; the note shows its local graph |
