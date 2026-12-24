# Motion

One object, one material, and only one thing at a time is alive.

The motion language borrows the quality of `mannan.io` — confidence, scroll-linked
continuity, the sense that a page is one continuous object — and none of its
effects. Nothing here is a dot matrix, a spring-displaced letter, or Courier
uppercase.

## The scroll model

Native scroll. No smoothing library, no virtual scroller, no pinned scene, no
scroll-jacking. The page always moves exactly as far as the wheel says it did.

- **One listener, one rAF, one write.** `passive: true`, dirty-flag throttled.
  Scroll-derived values are written as custom properties on `<html>` and consumed
  as `transform` / `opacity`. No per-section scroll listeners, no scroll maths in
  components. Clean flag → no frame scheduled.
- **The field is fixed, the page is not.** The dithered field sits behind the hero
  and dissolves as the page rises over it. Nothing is pinned; the visitor never
  loses control of scroll.
- **No parallax except the field's 6%.**
- **The scrollbar stays visible.** It is the honest instrument for how much
  document is left.

## Easing tokens (from globals.css)

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | anything entering or answering a press |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | movement between two on-screen states |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | overlays, sheets |
| `--ease-rule` | `cubic-bezier(0.33, 0, 0.2, 1)` | ruled-line draw |
| `--dur-press` | `140ms` | press feedback |
| `--dur-hover` | `180ms` | hover, colour, underline |
| `--dur-enter` | `420ms` | one entrance per view |
| `--dur-plate` | `560ms` | the plate curtain |
| `--dur-route` | `300ms` | route transition |

**Never `ease-in`.** It delays the first frame, which is the frame being watched.

## Durations by interaction class

- Pointer feedback: under 300ms (press 140, hover 180).
- One entrance per view, never per section: 420ms.
- The plate curtain: 560ms, once per document.
- Theme cross-fade: 240ms through `document.startViewTransition` where available,
  instant attribute swap otherwise; skipped under reduced motion.

## What enters

**The page arrives once, not section by section.** The plate curtain lifts and the
document is simply there. A section that announces itself with its own entrance is
a section that reads as a card.

- **Reveals fail open.** Never `initial={{ opacity: 0 }}` with whileInView.
  Content is visible by default; an observer only adds the entrance. A failed
  hydration must never leave a blank page. `[data-reveal="out"]` is overridden to
  visible under `prefers-reduced-motion`.
- **Nothing appears from `scale(0)`.** Entrances start at 0.97 with opacity.
- **Every pressable answers** with `scale(0.97)` on `:active`; disabled entirely
  under reduced motion.
- **Headings:** `WordStagger` splits the title into words at build time, each in a
  `<span>` with `--word-index`, one keyframe staggered by 55ms, capped at 20 words
  so a long title never holds its own words invisible.

## Reduced motion — the fallback for everything

`prefers-reduced-motion: reduce` removes **travel but keeps information**. It
never disables a component that carries meaning. Scroll-behaviour becomes auto;
animations and transitions collapse to 0.01ms; the plate curtain is removed; the
reveal's "out" state renders visible; press transforms are off.

**The one ratified exception — the settle.** An opacity-only settle of at most
200ms is allowed under reduced motion where a state change needs a visible
answer: no movement of any kind, CSS only, and the 0-rAF gate untouched — idle
still means zero rAF frames and zero running CSS animations. Travel stays
removed; only the fade survives, and the strict 0.01ms collapse remains the
default for everything else. Ratified by THE DICTATOR, 00:53 London,
24 December 2026 (council `pick.md` §A1); this is law, not a proposal.

## Idle

**Idle means zero rAF frames and zero running CSS animations.**

- No `setInterval`-driven visuals, no ambient loops, no permanent grain animation.
- **Authorised exception:** a canvas whose animation *is* the content (the cube;
  the dithered field and the halftone plates) may run while it is in view, and
  **must stop when it is not.** One shared beat hands motion to one object at a
  time, so a visitor notices one thing alive, never two.
- A component that is off screen leaves the beat entirely.

## Performance contract

- No layout shift from an entrance: animate `transform` and `opacity`, never
  geometry.
- WebGL is guarded: both dither and halftone check for a context before starting.
- The dithered hero's source image is the largest asset on the site; one request
  per visit at each breakpoint (the plate fetched twice is a known trap — see
  `lessons.md`).

## What not to borrow

Dot-matrix type, spring-displaced letters, Courier uppercase, scripted solves
that depend on CSS 3D behaving across browsers, mouse-trailing particles,
per-section entrances, scroll-jacking, pinning.
