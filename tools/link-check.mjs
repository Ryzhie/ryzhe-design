#!/usr/bin/env node
// Verifies every relative Markdown link, image path and repo-relative path
// mentioned in backticks resolves to a file in this repository.
// Usage: node tools/link-check.mjs
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules']);
const mdFiles = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (name.endsWith('.md')) mdFiles.push(p);
  }
}
walk(ROOT);

const problems = [];
let checked = 0;
const exists = (p) => fs.existsSync(p);

for (const file of mdFiles) {
  const rel = path.relative(ROOT, file);
  const text = fs.readFileSync(file, 'utf8');
  const dir = path.dirname(file);

  // 1. Markdown links and images: [text](target) / ![alt](target)
  const linkRe = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = linkRe.exec(text))) {
    let target = m[1];
    if (/^(https?:|mailto:|tel:|#|data:)/i.test(target)) continue;
    target = target.split('#')[0];
    if (!target) continue;
    checked++;
    const resolved = path.resolve(dir, decodeURIComponent(target));
    if (!exists(resolved)) problems.push(`${rel}: missing link target -> ${target}`);
  }

  // 2. Repo-relative paths in backticks: `references/x.md`, `docs/images/...`, `tools/...`
  const codeRe = /`([^`\n]+)`/g;
  while ((m = codeRe.exec(text))) {
    const raw = m[1].trim();
    if (raw.includes('*') || raw.includes(' ') || raw.endsWith('/') || raw.includes('<') || raw.includes('{')) continue;
    if (/^references\/(cross-platform|web-build|code-audit|liquid-glass)\.md$/.test(raw)) continue; // apple-design-skill clone files
    if (raw.startsWith('references/hig/')) continue; // apple-design-skill clone pages
    const target = raw.split('#')[0];
    if (!/^(references|docs|tools|brand|skills)\//.test(target)) continue;
    if (!/\.(md|webp|png|svg|jpg|html|mjs|json|txt)$/.test(target)) continue;
    checked++;
    const resolved = path.resolve(ROOT, target);
    if (!exists(resolved)) problems.push(`${rel}: missing repo path -> ${target}`);
  }
}

// 3. Every image under docs/images should be referenced somewhere
const imageFiles = [];
(function walkImages(dir) {
  if (!exists(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walkImages(p);
    else imageFiles.push(path.relative(ROOT, p));
  }
})(path.join(ROOT, 'docs', 'images'));
const allText = mdFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const unreferenced = imageFiles.filter((img) => !allText.includes(path.basename(img)) && !allText.includes(img));

console.log(`files: ${mdFiles.length}  links/paths checked: ${checked}  images: ${imageFiles.length}`);
if (unreferenced.length) console.log(`images not mentioned in any markdown (ok if intentional): ${unreferenced.length}`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(' - ' + p);
  process.exit(1);
}
console.log('OK — every relative link, image path and repo-relative path resolves.');
