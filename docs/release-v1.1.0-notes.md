# v1.1.0 — the council's six amendments, folded into the library

RYZHE design v1.1.0 is a **minor** release: new rules and new slots, no existing
rule invalidated (`docs/versioning.md`). It folds the design council's six
v1.1.0 amendments into the reference library so the bible matches the site as
built at main `3d23f90` of `Ryzhie/PORTFOLIO` — the ratified MARGINALIA grammar
site-wide, all five seam PRs (#17, #26, #27, #28, #29) merged at 06:16:39Z on
24 December 2026.

## What changed vs v1.0.0

**Added**

1. **The seven `--plate-ink-*` slots** (amendment 6). One per route, per theme,
   declared beside the hues and selected in the same `[data-page]` rule, read
   only through `--page-ink-plate`. The defect they fix, measured live on the
   site: the hue ink read 3.81–4.20:1 on its own 10%-tinted plate, in both
   themes, while every token-level pairing was green. Values (dark/paper):
   home `#75A7FD`/`#1D4080`, about `#BC9974`/`#604A32`, projects
   `#6EA9B5`/`#2F545C`, explorations `#88A887`/`#40533F`, gallery
   `#C39492`/`#654745`, journey `#97A0AE`/`#474F59`, socials `#929FD0`/`#36436A`.
   On the plate the new inks measure 6.31–7.85:1 as ratified at PR #19's head
   (6.38–7.74:1 as the gate prints at main `3d23f90`). The contrast gate now
   measures every plate ink against its own plate with the raw hue printed
   beside it.
2. **The ring's contract widened** (amendment 2): the ring marks "a value the
   record can defend" — a measurement, a count, or an official graded result.
   The site carries one letter grade today (Additional Mathematics, "A"), and it
   earns the ring like any measured number. The library did not yet describe
   the marks, so the rule is recorded in `references/brand.md` (evidence
   first) and the changelog says so.
3. **The reduced-motion settle** (amendment 1): an opacity-only settle of at
   most 200ms is allowed under `prefers-reduced-motion: reduce` — no movement,
   CSS only, the 0-rAF gate untouched. Recorded as ratified law in
   `references/motion.md`.
4. **Decision 0008** (amendment 5): the paper-mass alternate `#5B4CA8`, measured
   against the locked `#4A3D8F` — viable, but weaker on every paper surface —
   recorded in `references/decisions.md` as **measured-alternate-not-adopted**;
   the recommendation stands to keep the locked accent.
5. The MARGINALIA annotation ink `--annot` (`#A8A39B` dark / `#55524A` paper)
   recorded beside the twelve slots (landed with the foundations, PR #17).

**Changed**

6. **Route reality** (amendment 4): writing lives at `/gallery/writing` (served
   from `vault/writing`); the nav is one spine of five — About, Explorations,
   Gallery, Journey, Projects — with the complete map (including `/socials`) in
   the footer. Every bible reference to the old route inventory (writing,
   library and hobbies as top-level routes; `/profile`) is corrected across the
   repo; the page-hue tables are re-extracted to the seven-route map as built
   (home re-hued cobalt, the accent untouched).

**Fixed**

7. **Stale ground truth** (amendment 3): "The shelf is empty on purpose." is
   gone. The vault holds real entries — 1984; Crime and Punishment; A Series of
   Unfortunate Events, among ten — shelved beside the writing in the gallery;
   the honest slot is per book: "Review not on file."

## Provenance, amendment by amendment

| Amendment | Decided by | Landed on the site by |
| --- | --- | --- |
| 1 — reduced-motion settle | council `pick.md` §A1 (logged 00:55); ratified by THE DICTATOR, 00:53 | **Ambiguous — see note below.** No landed PR ships an opacity-only settle; the related landed work is PR #29 (the strict fallback hardened: `transition-property: none` under reduce; the needle rests) |
| 2 — ring contract | council `pick.md` §A3 (00:55) | the mark itself: PR #17 (MARGINALIA `Annotated`, underline/ring); ring applications: PR #26 (the 15.876 measurement) and PR #27 (the register's printed counts) |
| 3 — shelf ground truth | DICTATOR, 01:47 | the vault entries predate the seams on main (commit 86bcc93, "the reading list lands — ten books"); the shelf's home beside the writing: PR #28 |
| 4 — route reality | the release brief; verified against main `3d23f90` | PR #26 (explorations sheets), PR #27 (journey record routes), PR #28 (gallery + writing folio) |
| 5 — paper-mass record | council `pick.md` §A2 (00:55) | deliberately none — a ratification record, not a build change |
| 6 — plate-ink slots | `plate-ink-ruling.md` (ratified 03:45) | PR #19 (the defect, the values, the gate) |

**Note on amendment 1.** The release brief records the settle as ratified at
00:53 and shipped site-wide. The council's own record (`pick.md` §A1, logged
00:55) marks it PROPOSED pending ratification, and `route-language.md` states
the 160ms settle "exists only as the labeled proposed amendment, never in build
code". This release therefore records the rule as ratified law in the library
(`motion.md`), and states plainly: no opacity-only settle was found in the
landed build code at main `3d23f90` — the strict 0.01ms fallback ships, hardened
by PR #29. If a build PR was meant to carry the settle, this mapping is the one
to correct.

## At merge, the release is one command

```sh
git tag -a v1.1.0 -m "v1.1.0" && git push origin v1.1.0 && gh release create v1.1.0 --notes-file docs/release-v1.1.0-notes.md
```

Merge of the release PR is PROT-28's alone; this repository does not tag or
publish from the PR side.
