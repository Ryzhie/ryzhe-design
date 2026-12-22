# Versioning

**Updates are new versions, not replacements. An old version is always reachable
by its tag.**

That is the rule, in Rishi's words when he asked for this repo: *"it should get
updates, not as replacements for what you have written, make the new updates as
releases so that we can still access the old stuff."*

So the brand is never silently rewritten. When the identity moves — a new
reference, a corrected token, a changed rule — the change lands as a **new
release**, and every earlier release stays exactly as it was under its own tag.
Anyone can check out `v1.0.0` and get the brand as it stood on day one.

## How a future update is made

1. **Add the change** on the default branch: the new reference file, the corrected
   value, the new or amended rule. Update `references/references.md` when a source
   is added.
2. **Bump the version** in `CHANGELOG.md` and in the git tag:

   | Bump | When |
   | --- | --- |
   | **patch** `v1.0.x` | corrections — a typo, a wrong number, a broken link, a value that drifted from the live site |
   | **minor** `v1.x.0` | a new reference, a new rule, a new component or asset that does not change an existing rule |
   | **major** `vX.0.0` | a change to an existing rule that would invalidate work built against the old one |

3. **Tag it** `vX.Y.Z` and **create a GitHub release** with notes that summarise
   what is in it:

   ```sh
   git tag -a v1.1.0 -m "v1.1.0"
   git push origin v1.1.0
   gh release create v1.1.0 --notes "…"
   ```

4. **Never rewrite a tag.** If a release is wrong, publish a new patch that
   corrects it; do not move or force-push a tag others may have pinned.

## Keep-a-Changelog

`CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/): newest
release first, grouped under Added / Changed / Fixed / Removed, each version dated.
It is the human-readable companion to the tags.

## What a version is not

A version is not a branch of the site. The site (`Ryzhie/PORTFOLIO`) moves on its
own; this repo records the brand as a series of immutable checkpoints. A release
that no longer matches the live site is corrected by a new release, not by editing
the old one.
