# Palette sheets

Generated from the token file, never by eye.

- `dark.svg` — the twelve dark slots (nine neutrals, accent, accent-hover, data).
- `paper.svg` — the same twelve slots on paper.
- `page-hues.svg` — the seven page hues, dark and paper side by side.

Regenerate after any token change:

```sh
node tools/generate-palette.mjs path/to/src/app/globals.css
```

The generator parses the theme blocks and the page-hue blocks straight out of the
CSS, so the sheets cannot drift from what ships. Values are also tabulated in
`references/colour.md`.
