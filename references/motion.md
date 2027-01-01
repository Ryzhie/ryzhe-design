# Motion

One easing, four durations, one beat per surface. Motion **explains** change — where a thing came from, where it went, that a press landed — and nothing else moves.

---

# Part 1 — Aswattha

## The tokens (from `tokens.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--ease` | `cubic-bezier(.22, 1, .36, 1)` | the one easing: enters, presses, menus, cards, undo, toasts, the Canopy |
| `--ease-move` | `cubic-bezier(.45, 0, .15, 1)` | movement between two on-screen positions (a row reordering, a panel sliding) |
| `--t-1` | 120 ms | hover, colour, press-down, focus-ring fade, chip state |
| `--t-2` | 180 ms | the default: menus, popovers, tooltips-in, toasts, small reveals |
| `--t-3` | 240 ms | panels, drawers, sidebar collapse, tab underline, theme cross-fade |
| `--t-4` | 400 ms | the largest transitions: modal, first-run, the view change |

**Nothing else.** No 90 ms, 200 ms, 600 ms, 700 ms or 900 ms one-offs. The pre-rev-2 build had **178 transition rules with gaps** (SourceReader: 32 of 50 buttons had `transition-duration: 0s`; History: 10 of 42) and one-off durations in 5 values; the fix is the four tokens applied to every interactive element.

**The working window is 150–300 ms.** Material's guidance is 200–300 ms; the JCR 2026 study of animation speed finds a **convex** relationship — moderate-speed animations minimise perceived waiting time compared with faster or slower ones. `--t-2`/`--t-3` sit in that window; `--t-4` is only for the few big transitions.

**Never `ease-in` alone.** It delays the first frame — the frame the eye is watching. Ease-out for anything answering a press; `--ease-move` for travel between states.

## The rules

1. **Origin from the trigger.** A menu opens from the button that opened it and animates down into the same direction it opens (down-right if it opens down-right; down-left if down-left). A popover scales 0.96 → 1 and fades from the trigger's edge. A card that becomes a note expands from the card. An animation from screen centre or from nowhere breaks the spatial model.
2. **Interruptible, always.** A second click, Esc, a scroll or a pointer-down reverses or completes the transition immediately; no animation locks the person out. `prefers-reduced-motion` removes travel but keeps the state change.
3. **Animate `transform` and `opacity` only** — never geometry (width/height/top/left), so there is no layout shift from an entrance.
4. **One beat per surface.** One thing alive at a time: a menu opening does not also pulse the graph; a toast does not also animate the status pill. The Canopy is the one place a continuous motion (pulses along edges, the gentle graph drift) is allowed — and only while visible.
5. **Know what not to animate** (Linear's rule; the most important one). No animation on:
   - keyboard-driven actions (a shortcut applies instantly — a fade on `Ctrl+K` open is fine only if <120 ms; the command itself is instant);
   - high-frequency surfaces (hover states on list rows beyond colour/opacity; typing; scroll);
   - functional immediacy (a checkbox, a toggle thumb may move 120 ms; a save never waits on an animation);
   - scrolling content (no scroll-triggered reveals on every row — content is simply there);
   - anything with no state change.
6. **Idle means zero frames.** No `requestAnimationFrame` loop, no `setInterval`-driven visuals, no permanent grain animation, no animated gradient, no CSS keyframe running off-screen. A canvas whose animation *is* the content (the Canopy) runs only while visible; when hidden or reduced-motion it stops.
7. **Press feedback is a physical answer.** Every pressable answers with `transform: scale(.97)` on `:active` over 120 ms `--ease` (disabled under reduced motion); the ink pill and buttons settle with the same micro-motion. It is the smallest possible "I heard you".
8. **Reduced motion — the fallback for everything.** `prefers-reduced-motion: reduce`: transitions collapse to 0.01 ms (state still changes), travel is removed, the Canopy pulses stop, rubber-band overscroll becomes a hard stop, press scale is off, confetti/milestone particles never play. A component that carries meaning is never disabled — only its travel.
9. **No hidden animation loops, no re-render storms** (Design Law 6). Measure before/after: a screen at rest has 0 rAF frames; a keystroke in the stream editor re-renders only the block being edited.

## Rubber-band overscroll and momentum (the physical layer)

Scrolling and dragging feel like a physical surface because of three things, not decoration:

- **1:1 tracking while the finger/pointer is down.** The content moves exactly as far as the input (touch-scroll transfer-function research: 1:1 mapping maximises perceived direct control; both iOS and Android keep it while in contact).
- **Momentum after release**, with a natural deceleration; a fling is not stopped mid-flight.
- **Rubber-band at the edges**: pulling past the top or bottom gives **40 px of travel at 0.3 resistance**, then springs back over **460 ms** with `--ease`; an elastic edge cues "this is the end" and can improve precision (UIST 2015 elastic-edge work). It is interruptible — grabbing during the spring-back takes over 1:1. Under reduced motion: a hard stop, no bounce.

Do not add fake physics that delays the person's action, snap-scroll mid-content, or a non-interruptible spring.

## Menus, tooltips and hover intent

- **Safe triangle / hover intent**: a submenu does not close when the pointer crosses the gap toward it; the triangular path toward the submenu keeps it open (Fitts's law + steering law explain why it works; practitioner-documented). The submenu opens toward where the pointer naturally goes.
- **First tooltip after ~700 ms; the next one instant.** Once the person is clearly exploring a toolbar, moving to the next icon shows its tooltip immediately; after a pause the delay returns. Tooltips also appear on keyboard focus. Content = the plain action name + shortcut; never essential information only in a tooltip.
- **Context menus** open in 180 ms from the trigger, clamp to the viewport, and close on Esc (restoring focus to the trigger), outside click, scroll or blur.

## Micro-feedback and the juice budget

**Feedback is information first.** The question is "what did the interface just tell me?" not "is this delightful?".

| Moment | What plays | Budget |
| --- | --- | --- |
| Hover on a row | background to `--raise` over 120 ms | colour only |
| Press | `scale(.97)`, 120 ms | no bounce, no sound |
| Menu open | scale/fade from trigger, 180 ms | one element |
| Note saved | the sync dot settles; no toast for autosave | a status, not a celebration |
| Note settles into the graph | its first neighbour edges draw in over 240 ms | the Canopy only |
| First link, first crystallised note, a word owned | one small, earned moment (a soft pulse of the Canopy branch, a quiet line of copy) | ≤ 600 ms, once per milestone, never repeating |
| Milestone (rare) | the Canopy branch grows; optional subtle sound (off by default) | once; reduced-motion safe |
| Error | the state changes to the error copy; a 2 px shake **never** | no shake, no red flash |
| Undo | the removed thing returns in place over 180 ms | restores position |

**The juice budget:** at most **one** celebratory animation per session, only for a genuine milestone; no confetti on routine saves; sound and haptics **off by default** and opt-in; nothing that repeats a milestone; nothing that fires on a keystroke. The habit research (see `checklists/habit-delight.md`) found feedback interventions backfire in **38%** of effects (Kluger & DeNisi 1996) — more feedback is not better.

## What the evidence says, and what it doesn't

- **Holds:** response-time limits (Doherty ≈ 400 ms; Nielsen 0.1 / 1 / 10 s) → local-first, <100 ms UI response, skeletons for >1 s; animation duration/perceived wait (JCR 2026 convex effect; Material 200–300 ms); animated transitions can aid comprehension of change (Heer & Robertson 2007; GraphDiaries 2013) — modest, not a licence for motion everywhere; 1:1 tracking and elastic edges (CHI 2013; UIST 2015); attention and interruption cost (Mark 2005/2008) → no motion that pulls the eye while writing.
- **Doesn't hold as stated:** "bounce reassures you the interface is alive" (plausible, untested); "smooth animations make apps addictive" (marketing); "animations are always better" (the video's own "know what not to animate" is the corrective).
- **HIG:** "brief and precise"; reduced-motion alternatives; avoid gratuitous animation — convention backed by WCAG 2.3.3 and vestibular accessibility. Not a licence to copy Apple's chrome.

## Counter-examples

| Don't | Do |
| --- | --- |
| A context menu fading in at screen centre | It scales/fades from the trigger, 180 ms, interruptible |
| Five easing curves and durations 90/200/600/900 ms | `--ease`, `--ease-move`; 120 / 180 / 240 / 400 ms |
| Every list item fades/slides in on scroll | Content is simply there; motion only for causal transitions |
| A toast + sound + confetti on every save | Quiet settle; celebration only for real milestones |
| A submenu that closes across a 2 px gap | Safe triangle + hover intent; opens toward the pointer |
| Instant tooltip on every hover (flicker) | First ~700 ms, then instant; keyboard focus shows it |
| `requestAnimationFrame` looping while hidden | Zero frames at rest; the Canopy pauses off-screen and under reduced motion |
| A spring that fights the pointer | 1:1 while down, momentum on release, rubber-band only at the edge |
| `prefers-reduced-motion` disabling the feature | Remove travel, keep the information and the state change |

---

# Part 2 — RYZHE brand (`ryzhe.me`)

One object, one material, and only one thing at a time is alive.

The motion language borrows the quality of `mannan.io` — confidence, scroll-linked continuity, the sense that a page is one continuous object — and none of its effects. Nothing here is a dot matrix, a spring-displaced letter, or Courier uppercase.

## The scroll model

Native scroll. No smoothing library, no virtual scroller, no pinned scene, no scroll-jacking. The page always moves exactly as far as the wheel says it did.

- **One listener, one rAF, one write.** `passive: true`, dirty-flag throttled. Scroll-derived values are written as custom properties on `<html>` and consumed as `transform` / `opacity`. No per-section scroll listeners, no scroll maths in components. Clean flag → no frame scheduled.
- **The field is fixed, the page is not.** The dithered field sits behind the hero and dissolves as the page rises over it. Nothing is pinned; the visitor never loses control of scroll.
- **No parallax except the field's 6%.**
- **The scrollbar stays visible.** It is the honest instrument for how much document is left.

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
- Theme cross-fade: 240ms through `document.startViewTransition` where available, instant attribute swap otherwise; skipped under reduced motion.

## What enters

**The page arrives once, not section by section.** The plate curtain lifts and the document is simply there. A section that announces itself with its own entrance is a section that reads as a card.

- **Reveals fail open.** Never `initial={{ opacity: 0 }}` with whileInView. Content is visible by default; an observer only adds the entrance. A failed hydration must never leave a blank page. `[data-reveal="out"]` is overridden to visible under `prefers-reduced-motion`.
- **Nothing appears from `scale(0)`.** Entrances start at 0.97 with opacity.
- **Every pressable answers** with `scale(0.97)` on `:active`; disabled entirely under reduced motion.
- **Headings:** `WordStagger` splits the title into words at build time, each in a `<span>` with `--word-index`, one keyframe staggered by 55ms, capped at 20 words so a long title never holds its own words invisible.

## Reduced motion — the fallback for everything

`prefers-reduced-motion: reduce` removes **travel but keeps information**. It never disables a component that carries meaning. Scroll-behaviour becomes auto; animations and transitions collapse to 0.01ms; the plate curtain is removed; the reveal's "out" state renders visible; press transforms are off.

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
- **Authorised exception:** a canvas whose animation *is* the content (the cube; the dithered field and the halftone plates) may run while it is in view, and **must stop when it is not.** One shared beat hands motion to one object at a time, so a visitor notices one thing alive, never two.
- A component that is off screen leaves the beat entirely.

## Performance contract

- No layout shift from an entrance: animate `transform` and `opacity`, never geometry.
- WebGL is guarded: both dither and halftone check for a context before starting.
- The dithered hero's source image is the largest asset on the site; one request per visit at each breakpoint (the plate fetched twice is a known trap — see `lessons.md`).

## What not to borrow

Dot-matrix type, spring-displaced letters, Courier uppercase, scripted solves that depend on CSS 3D behaving across browsers, mouse-trailing particles, per-section entrances, scroll-jacking, pinning.
