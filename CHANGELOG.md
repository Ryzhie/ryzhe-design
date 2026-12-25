# Changelog

All notable changes to the RYZHE design system are recorded here. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
uses [Semantic Versioning](https://semver.org/). An old version is always reachable
by its tag; see `docs/versioning.md`.

## [1.2.0] — 2026-12-25

The release that puts the design conversation into the repository: the picture
mood board and the design record. A minor bump: new reference material and a
new document; no existing rule is invalidated.

### Added

- `references/design-record.md` — what was decided and why: Rishi's own design
  statements and corrections in his words (22–24 Dec), the law (direction-v3,
  A1–A14) summarised ruling by ruling with its reason, and where each record
  lives (`council/design/*.md`, threads PROT-2, PROT-172, PROT-182).
- `brand/references/moodboard.html` and `brand/references/moodboard.png` — the
  picture-version mood board: 72 reference pictures on one sheet (8 hardware,
  42 moodboard, 22 language), each with a short label — what it is, what he
  said, what we took, what we rejected.
- `brand/references/hardware/` — the eight hardware photographs, given clean
  names (22 Dec).
- `brand/references/moodboard/` — the 42-picture moodboard batch (23 Dec).
- `brand/references/language/` — the CRT, ILIAD, dossier, LED, toy console,
  translucent keyboard, seven interface plates, gradient clouds, type studies,
  the hand-drawn layout sketch (22–24 Dec).

### Changed

- `references/references.md` — the reference catalogue now carries a row for
  every committed picture (file, what it is, what he said, what we took, what we
  rejected); the "eight hardware photographs are not committed" note is
  superseded by the committed files.
- `SKILL.md`, `README.md` — index the design record and the reference board.

## [1.1.0] — 2026-12-24

The release that folds the council's six v1.1.0 amendments into the library, so
the bible matches the site as built at main `3d23f90` of `Ryzhie/PORTFOLIO` —
all five MARGINALIA seam PRs merged 06:16:39Z. A minor bump: new rules and new
slots; no existing rule is invalidated.

### Added

- `references/tokens.md` and `references/colour.md` — **the seven
  `--plate-ink-*` slots** (PR Ryzhie/PORTFOLIO#19; ratified
  `plate-ink-ruling.md`, 03:45). One per route, per theme, declared beside the
  hues and selected in the same `[data-page]` rule, read only through
  `--page-ink-plate`. The defect they fix, measured live: the hue ink failed on
  its own 10%-tinted plate at 3.81–4.20:1, in both themes, while every
  token-level pairing was green. Values (dark/paper): home `#75A7FD`/`#1D4080`,
  about `#BC9974`/`#604A32`, projects `#6EA9B5`/`#2F545C`, explorations
  `#88A887`/`#40533F`, gallery `#C39492`/`#654745`, journey `#97A0AE`/`#474F59`,
  socials `#929FD0`/`#36436A`. On the plate the new inks measure 6.31–7.85:1 as
  ratified at PR #19's head; the gate at main `3d23f90` prints 6.38–7.74:1.
- `references/colour.md` — the plate-pairing gate: `check:contrast` now measures
  every plate ink against its own plate, fails a missing or unresolvable value,
  and prints the raw hue beside the ratio.
- `references/brand.md` — **the ring's contract** (council `pick.md` §A3): the
  ring marks a value the record can defend — a measurement, a count, or an
  official graded result. The site carries one letter grade today (Additional
  Mathematics, "A", from the same results slip as the numeric 9–1 grades) and it
  earns the ring like any measured number. The library did not yet describe the
  marks, so the rule is recorded in `brand.md` (evidence first), where the
  marks live; the ring's shape is untouched — one open loop, no fourth mark.
- `references/motion.md` — **the reduced-motion settle** (council `pick.md`
  §A1, ratified by THE DICTATOR, 00:53): an opacity-only settle of at most
  200ms is allowed under `prefers-reduced-motion: reduce` — no movement, CSS
  only, the 0-rAF gate untouched. Recorded as ratified law, not a proposal.
- `references/decisions.md` — **decision 0008** (council `pick.md` §A2): the
  paper-mass alternate `#5B4CA8`, measured against the locked `#4A3D8F` —
  viable, but weaker on every paper surface (worst pair 5.32 vs 6.87) — so the
  recommendation stands to keep the locked accent. Recorded as
  measured-alternate-not-adopted; no build change.
- `references/tokens.md` and `references/colour.md` — the MARGINALIA annotation
  ink `--annot` (`#A8A39B` dark / `#55524A` paper) recorded beside the twelve
  slots, with its row in the measured matrix (PR Ryzhie/PORTFOLIO#17).

### Changed

- **Route reality** (verified against main `3d23f90`). Writing lives at
  `/gallery/writing`, served from `vault/writing`; the current nav is one spine
  of five — About, Explorations, Gallery, Journey, Projects — with the complete
  map (including the card route `/socials`) in the footer. Every bible reference
  to the old route inventory (writing, library and hobbies as top-level routes;
  `/profile`) is corrected: `brand.md`, `components.md`, `tokens.md`,
  `colour.md`, `material.md`, `decisions.md`, `references.md`, `SKILL.md`,
  `README.md`.
- `references/tokens.md` and `references/colour.md` — the page-hue table
  re-extracted from the site as built: seven routes. The home is re-hued cobalt
  `#4C8DFF`/`#1E4FA8` (Rishi's ruling, 23 December 2026; the global accent does
  not move), the gallery holds the rose the writing page held, journey the
  slate the profile page held, socials the blue the card route held.
- `references/brand.md` and `SKILL.md` — the identity's structural expression
  updated to the as-built shell (the mark, the `/rise/` key and the footer line
  carry the alias; the hero reads RISHI). The two-layer distinction stands,
  clarified rather than removed (voice law, 01:35).
- `SKILL.md` — the closed set's counts (rules 1 and 5) now read seven page hues
  and seven plate inks; rules 9 and 10 carry the ratified settle and the
  plate-ink gate; `README.md` states the current version.

### Fixed

- **Stale ground truth.** "The shelf is empty on purpose." is gone: the vault
  holds real entries — 1984, Crime and Punishment and A Series of Unfortunate
  Events among ten books — shelved beside the writing in the gallery (PR
  Ryzhie/PORTFOLIO#28). `references/voice.md`'s register example now quotes the
  live honest slot, per book: "Review not on file."

[1.1.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v1.1.0

## [1.0.0] — 2026-12-22

The brand as shipped on 22 December 2026: the first complete capture of RYZHE as a
usable design skill.

### Added

- `SKILL.md` — the skill: when to use it, and the twelve rules that must never
  break.
- `references/brand.md` — the two-layer identity (RYZHE / Rishi Patel), the
  positioning, the tagline, evidence-first.
- `references/voice.md` — the voice rule, the antithesis ban, the stranger test,
  banned register, punctuation, live examples.
- `references/tokens.md` — the token values copied verbatim from
  `src/app/globals.css`, the budgets, the checker's blind spots, the measured
  contrast matrix.
- `references/type.md` — the two faces, the five sizes and two clamps, display vs
  text.
- `references/colour.md` — the twelve slots, the nine page hues with dark/paper
  values, every measured ratio, the page-colour API.
- `references/material.md` — the seven `.hw-*` primitives, the metal tokens, recess
  vs elevation, the rules that keep it from becoming a synthesiser.
- `references/motion.md` — the scroll model, easing and duration tokens, entrances
  that fail open, reduced motion, idle, performance contract.
- `references/components.md` — the component inventory by area.
- `references/anti-patterns.md` — the chrome ban, copy tells, visual tells,
  engineering tells.
- `references/decisions.md` — ADRs 0001–0004 plus per-page colour, the squircle
  radius and the metal.
- `references/lessons.md` — measured findings worth never repeating.
- `references/references.md` — the catalogue of every source: what we took,
  rejected, and why.
- `brand/mark/` — the signature mark SVG, the supplied source artwork, favicon and
  app-icon rasters, usage rules.
- `brand/palette/` — dark, paper and page-hue swatch sheets generated from the
  tokens, plus the generator in `tools/`.
- `docs/versioning.md` — the release rule and how to make a future update.

[1.0.0]: https://github.com/Ryzhie/ryzhe-design/releases/tag/v1.0.0