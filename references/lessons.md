# Lessons

Measured findings worth never repeating. Each one cost a thread a whole
investigation, or shipped a defect that a cheaper check had already missed.

## A gate that reads tokens passes real defects

Measure the rendered thing: the painted box, the hit area including
pseudo-elements, the composited pixel, the request log, the served HTML. `ALL 00`
(a filter sentinel leaking into a count), a zero-width hue surface, and a plate
fetched twice all shipped through token-level checks. Compute `cursor`, contrast
and hit-area with `elementFromPoint` + `getComputedStyle`, not by grepping CSS.

## The cursor had two causes

Tailwind v4's Preflight dropped `button { cursor: pointer }` — **and** the shell
reticle wrote `html, html * { cursor: none !important }` at runtime once it
painted, which outranks every stylesheet declaration. The only surviving signal
was the reticle's lock selector, naming exactly two elements. The fix was one
vocabulary feeding both the reticle's lock and plain CSS for every frame the
reticle is absent, plus `npm run check:cursor` walking 12 routes at 1440/360 and
reading `getComputedStyle`. Keep that gate: a cursor policy that hides the cursor
makes every declaration under it unobservable, and `check:mobile` passed hit areas
and contrast through a site with no hand on any button.

## `view()` is pinned inside `overflow: hidden`

A scroll-linked value inside a clipping container is not what it looks like. Read
it at four scroll positions or do not believe it.

## The halftone has no luminance

Every pixel is one colour; the picture is in the alpha. Reading alpha as coverage
is what gave a face its brow, nose and mouth. The alpha channel is a signal, not
packaging — flattening it erased the silhouette's edge.

## An ink wash is not theme-neutral

A dark wash lifts on near-black and stains paper. Any canvas or gradient derived
from `--text-ink` carries an inverting light direction. Per-theme values, always.

## A plate fetched twice

Chrome keys its HTTP cache per request mode, so `crossOrigin` on the poster
halved the hero requests. LCP cost was never the file's size. Verify the request
log, not the byte count.

## Audio: unlock inside the gesture

Unlocking on `pointerup` means the tap that starts the engine can never be
answered. iOS also mutes Web Audio via the ambient session unless
`navigator.audioSession.type = "playback"`. And do not scrape a sound site's
assets: KeebSound forbids it; the cue pack was synthesised from noise and
resonance instead.

## The blank frame belongs to the document, not the stylesheet

On Fast 3G the HTML landed at 1.2s after the CSS at 359ms, so an overlay written
in the stylesheet cannot cover it; two declarations inline in the head can. And a
CSS animation whose last frame is `visibility: hidden` with `fill-mode: both`
fails closed without JS — proven by a JS-off check. Reveals must fail open.

## Never `git stash` in a shared checkout

The stash is shared across every worktree. To compare two states, build the base
in a second worktree or use `git show <ref>:<path>`. A popped entry is recoverable
with `git fsck --unreachable` then `git stash store <sha>`.

## A route only the footer links is a route the author forgets he has

`/links` was live and linked only from the footer, and a whole thread searched for
it. Discovery is part of shipping.

## A report that carries a closed item as open costs a whole investigation

State what is settled as settled. A stale "needs" line sends the next thread
looking for a problem that no longer exists.

## Gate route lists go stale when routes are deleted

A gate asserting a removed feature is a false-alarm generator. Fix the list, not
the code.

## Local tooling gotchas (device `pzyche`)

- `next dev` does not hydrate here. Judge everything against
  `npm run build && npm start`.
- `check:mobile` needs a server: `BASE=http://127.0.0.1:<port> npm run check:mobile`.
- The machine's image preview is unreliable for some PNGs; judge by per-region
  pixel measurement.
- Tooling for real font work: `fonttools`, `pyftsubset`, `woff2_compress`,
  Pillow.
