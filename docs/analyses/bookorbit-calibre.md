# BookOrbit and Calibre — the library model

**Sources:** BookOrbit (https://github.com/bookorbit/bookorbit, AGPLv3; Drizzle TS schema under `server/src/db/schema/`; KOReader partial-MD5 fingerprint; 12 metadata providers; 8 reading statuses with auto/manual source and 0.25 / 98 thresholds; 10-colour annotation palette); Calibre (https://github.com/kovidgoyal/calibre; `metadata.db` schema: `books`, `authors`, `books_authors_link`, `books_series_link`, `series`, `books_tags_link`, `tags`, `languages`, `publishers`, `ratings`, `identifiers`, `data`).
**Type:** source-code teardown (observed) · **Evidence grade:** B for observed facts
**Analysed:** 2026-12-31

## What we take

- **Calibre's on-disk shape**: one folder per book, format files, cover, OPF, `metadata.db` as the index — a vault you can hand to Calibre. The Library is on disk, not hidden in a proprietary store.
- **BookOrbit's reader-state semantics**: 8 statuses (`unread · want_to_read · reading · on_hold · rereading · read · skimmed · abandoned`) with a source of `auto` (derived from progress) or `manual` (protected from progress updates except `want_to_read`); progress 0–100% plus locators (cfi / page number / position seconds) and `lastReadAt`; thresholds `readingThreshold 0.25` and `markAsFinishedPercentComplete 98`; annotations with colour + star.
- **The KOReader partial-MD5 fingerprint** (1 KB blocks at offsets 0, 1 K, 4 K, 16 K …) for dedupe and sync matching.
- **EPUB/PDF import**, covers, status/progress/highlights; the files are readable without the app.
- **Metadata providers** (12 built-in in BookOrbit) — optional enrichment, never required.

## What we reject

- Proprietary storage that only the app can read.
- A library that hides the files from the person.
- Forcing a status: status is inferred from progress (`auto`) and only protected when the person sets it (`manual`).

## What it changed in Aswattha

The Library: on-disk `Library/` + `metadata.db` index; EPUB/PDF import; covers; status/progress/highlights; reading status inferred from progress with a one-tap override.

## Counter-examples

| Don't | Do |
| --- | --- |
| A library that stores books in a private database | On-disk `Library/` + `metadata.db`; files readable without the app |
| A status the person must set manually on every book | Infer from progress (auto); protect a manual choice; one-tap override |
| Losing the reading position | Locators (cfi / page / position) + `lastReadAt` |
| Duplicate imports | A content fingerprint (partial MD5) for dedupe |
| Requiring network metadata | Optional providers; the book works offline |
