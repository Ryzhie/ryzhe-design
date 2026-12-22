# The mark

Rishi's hand-drawn signature monogram, traced from the supplied artwork to stroked
centre-lines. It is the site's mark and its signature.

## Files

| File | What it is |
| --- | --- |
| `ryzhe-mark.svg` | the mark: one path for the gesture plus two accent dashes |
| `signature-source-artwork.jpg` | the supplied source artwork; regenerate the SVG from this, never by editing numbers |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | favicon / PWA rasters |
| `icon.png`, `apple-icon.png`, `favicon.ico` | app icons |

## Geometry

- `viewBox="0 0 416 337"`. Give it a **height, never a width** — the aspect ratio
  is the drawing's.
- **One pen stroke, so one path.** The pen never lifted during the gesture;
  crossings are lines passing through lines, turns are cusps in the same line.
  Do not break the line at a crossing or a branch, and do not close it up.
- **Two separate accent dashes.** The pen *did* lift for those, so they stay
  separate paths and are deliberate.
- **Stroke is `currentColor`**, `stroke-width` around 2.9 at display weight, round
  caps and joins, `fill: none`. The mark inverts with the page; there is no
  dark-theme and paper-theme copy.

## Usage rules

1. **Never redraw or tidy it.** The wobble in the curves is the hand that made the
   mark. Regenerate from `signature-source-artwork.jpg` if the trace must change.
2. **Never fill it, never recolour it, never add a second colour.** It takes the
   ink of whatever holds it (ink in the header, muted ink in the footer).
3. **Never set it in type or replace it with a wordmark in a display face.** A
   GTA-register alphabet was considered and rejected for this reason.
4. **Keep clear space** equal to the stroke weight around it; do not crop the
   drawn extents.
5. **One mark per view.** It is a signature, not a pattern.
6. **It is not a logo lockup.** Do not add "RYZHE" beside it; the wordmark and the
   mark are two expressions of the same signature and are not combined.
