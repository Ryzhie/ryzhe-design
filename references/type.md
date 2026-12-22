# Type

## Face

Two faces, both self-hosted.

- **Bricolage Grotesque** — `--font-display` and `--font-sans`. Everything
  readable: display, body, interface.
- **JetBrains Mono** — `--font-mono`. Real data only: grades, times, dates, keys,
  addresses, measurements. Never a decorative label (see the chrome ban).

Weights: normal, medium, semibold, bold. Letter-spacing: `tighter`, `tight`,
`normal`, `wide`; display tracking is owned by `.display`.

## Scale — five sizes, two clamps

| Utility | Size | Line height | Job |
| --- | --- | --- | --- |
| `text-caption` | 12px | 1.4 | metadata, dates, status words, fine print |
| `text-small` | 14px | 1.55 | dense body, interface text, list summaries |
| `text-body` | 16px | 1.65 | article and narrative body |
| `text-title` | 20px | 1.3 | row titles, project and entry names |
| `text-heading` | 26px | 1.15 | section headings (`h2`) |
| `text-display` | `clamp(2.5rem, 5vw, 3.75rem)` | 1.02 | route `h1` |
| `text-mega` | `clamp(3.5rem, 13vw, 7.5rem)` | 0.92 | the home wordmark, once |

Nothing is smaller than 12px. There is no caption-of-a-caption; if a label cannot
survive at 12px it is not worth printing.

**Leading belongs to the size token.** A size and its leading are one decision,
which is why `leading-*` is a build failure rather than a style question. Split
them and you get 14px text with three rhythms on one page.

## Display vs text

- `text-mega` is used once: the home wordmark.
- `text-display` is the route `h1`. `.display` sets `font-family`,
  `font-weight: 500`, `letter-spacing: -0.035em` and `text-wrap: balance`.
- `text-heading` and below are text sizes with their own line heights.
- Body prose sits at `text-body`, `line-height` from the token (1.65), measure
  `62ch`. A lede that runs long on a phone takes `.lede` (line-height 1.45).
- Prose uses `text-wrap: pretty` (`p, li, figcaption`) so a paragraph never closes
  on one or two stranded words. It moves a line break, never the measure.

## Rules the checker enforces

- No `text-sm`, `text-3xl`, `text-[13px]`, or any sixth size.
- No `font-size` declaration outside the token file.
- No `leading-*` utility.
- `tracking-[…]` outside the four values fails.
- `font-serif` fails: two faces, and a serif is not one of them.
- `max-w-[…]` outside the four measures fails.

## The display face is unfinished work

The typeface is still Bricolage Grotesque; a display face of Rishi's own is
queued, not shipped. Treat the current face as the interim truth, not as the
finished brand. Do not invent a "final" typeface in any artefact.
