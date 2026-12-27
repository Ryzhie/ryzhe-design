#!/usr/bin/env node
/**
 * generate-palette — draws the palette sheets from the token file, never by eye.
 *
 * Usage: node tools/generate-palette.mjs path/to/globals.css
 *
 * It reads the dark and paper theme blocks and the page-hue blocks straight out
 * of the CSS and writes deterministic SVG swatches into brand/palette/. Re-run
 * it whenever the tokens move; the sheets are generated output, not source.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const cssPath = process.argv[2];
if (!cssPath) {
  console.error("usage: node tools/generate-palette.mjs <globals.css>");
  process.exit(1);
}
const css = readFileSync(cssPath, "utf8");

const blockFromAt = (open) => {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error(`unbalanced block at ${open}`);
};

const blockFrom = (marker) => {
  const start = css.indexOf(marker);
  if (start < 0) throw new Error(`marker not found: ${marker}`);
  return blockFromAt(css.indexOf("{", start));
};

/* The hue blocks may carry comments between the opener and the first
   declaration, so anchor on the variable and walk back to its block's brace. */
/* --hue-home appears once per theme block, dark first; anchor each on its own
   occurrence so comments between the opener and the declaration are fine. */
const hueBlock = (occurrence) => {
  let at = -1;
  for (let i = 0; i <= occurrence; i++) at = css.indexOf("--hue-home", at + 1);
  if (at < 0) throw new Error("--hue-home occurrence not found");
  return blockFromAt(css.lastIndexOf("{", at));
};

const vars = (body) => {
  const out = [];
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) {
    out.push(["--" + m[1], m[2].trim()]);
  }
  return out;
};

const dark = Object.fromEntries(vars(blockFrom("/* ── RYZHE · instrument dark")));
const paper = Object.fromEntries(vars(blockFrom("/* ── Archive paper")));
const darkHues = Object.fromEntries(vars(hueBlock(0)));
const paperHues = Object.fromEntries(vars(hueBlock(1)));

const NEUTRALS = [
  "--bg-canvas",
  "--bg-surface",
  "--bg-elevated",
  "--bg-hover",
  "--border-rule",
  "--border-strong",
  "--text-ink",
  "--text-secondary",
  "--text-muted",
  "--color-signal",
  "--color-signal-hover",
  "--accent-data",
];

const ROUTES = [
  ["/", "home", "cobalt"],
  ["/about", "about", "ochre"],
  ["/projects", "projects", "cyan"],
  ["/explorations", "explorations", "violet"],
  ["/gallery", "gallery", "rose"],
  ["/journey", "journey", "slate"],
  ["/socials", "socials", "blue"],
];

const SW = 190;
const SH = 84;
const PAD = 28;
const GAP = 14;
const LABEL = 11;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function isHex(v) {
  return /^#[0-9a-fA-F]{3,8}$/.test(v.trim());
}

function sheet(title, rows, background) {
  const width = PAD * 2 + SW * 2 + GAP;
  const height = PAD * 2 + 44 + rows.length * (SH + GAP + LABEL);
  const parts = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="ui-monospace, 'JetBrains Mono', monospace">`
  );
  parts.push(`<rect width="${width}" height="${height}" fill="${background}"/>`);
  parts.push(
    `<text x="${PAD}" y="${PAD + 10}" font-size="16" fill="${
      background === "#07070A" ? "#F2F1ED" : "#12120F"
    }">${esc(title)}</text>`
  );
  rows.forEach((row, i) => {
    row.forEach((cell, col) => {
      const [label, value] = cell;
      const x = PAD + col * (SW + GAP);
      const y = PAD + 44 + i * (SH + GAP + LABEL);
      const fill = isHex(value) ? value : "transparent";
      parts.push(
        `<rect x="${x}" y="${y}" width="${SW}" height="${SH}" rx="6" fill="${fill}" stroke="${
          background === "#07070A" ? "#3D3D4A" : "#B4B2A6"
        }"/>`
      );
      const fg = background === "#07070A" ? "#C9C8C1" : "#46453F";
      parts.push(
        `<text x="${x}" y="${y + SH + LABEL + 2}" font-size="${LABEL}" fill="${fg}">${esc(
          label
        )}  ${esc(value)}</text>`
      );
    });
  });
  parts.push("</svg>");
  return parts.join("\n") + "\n";
}

const resolve = (value, map) => {
  const m = /^var\(\s*(--[a-z0-9-]+)\s*\)$/.exec(value ?? "");
  return m ? map[m[1]] ?? value : value;
};

function pairRows(names, map) {
  const rows = [];
  for (let i = 0; i < names.length; i += 2) {
    const row = [];
    for (let j = i; j < Math.min(i + 2, names.length); j++) {
      const n = names[j];
      row.push([n.replace("--", ""), resolve(map[n], map)]);
    }
    rows.push(row);
  }
  return rows;
}

mkdirSync(join(process.cwd(), "brand/palette"), { recursive: true });
writeFileSync(
  join(process.cwd(), "brand/palette/dark.svg"),
  sheet("RYZHE — dark neutrals and accents", pairRows(NEUTRALS, dark), "#07070A")
);
writeFileSync(
  join(process.cwd(), "brand/palette/paper.svg"),
  sheet("RYZHE — paper neutrals and accents", pairRows(NEUTRALS, paper), "#F6F5F1")
);

const hueRows = ROUTES.map(([route, key, name]) => [
  [`${route}  ${name}`, resolve(darkHues[`--hue-${key}`], dark) ?? "(unset)"],
  [`${route}  ${name}  paper`, resolve(paperHues[`--hue-${key}`], paper) ?? "(unset)"],
]);
writeFileSync(
  join(process.cwd(), "brand/palette/page-hues.svg"),
  sheet("RYZHE — seven page hues, dark and paper", hueRows, "#07070A")
);

console.log("wrote brand/palette/{dark,paper,page-hues}.svg");
