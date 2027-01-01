# Note-app teardowns — Obsidian, AFFiNE, Anytype

**Sources:** Obsidian v1.16.2 (live app + docs + release notes + State of Obsidian 2026 survey, 3,785 respondents; 12,485 plugins / 1,228 themes, 178.0 M downloads, top 10 = 27%, top 100 = 67%, 60% under 1,000); AFFiNE v0.27.5 (2026-12-26; BlockSuite vendored, Rust `backend_runtime`, `y-octo` + SQLite `nbstore`, MCP endpoint); Anytype v0.58.0 (2026-12-17; Channels/Queries/Properties; the `any` HTTP API + MCP).
**Type:** product teardowns (observed) · **Evidence grade:** A for observed facts; C for survey sentiment
**Analysed:** 2026-12-31

## What each one owns

**Anytype owns the knowledge model; AFFiNE owns the surface; Obsidian owns the vault habit.** Anytype's typed objects + properties + views + queries + collections + inline queries + widgets is the most complete object model either product has, and the one Aswattha should adopt — on top of Zettelkasten, which neither product has. AFFiNE's edgeless model (one block tree, two renderers; surface elements + `xywh` + fractional index; frames vs groups) is the one Aswattha's board/canvas should adopt. Obsidian's moat is the plain-Markdown vault + the 12k-plugin habit + iteration speed — 97% of 3,785 survey respondents satisfied; nine in ten name local files and offline use; 94% run community plugins; backlinks, search and properties are the three most-used core features.

**Neither product has what Aswattha already has:** a typed Zettelkasten graph (AFFiNE has no graph; Anytype's is a whole-space d3 view, not typed edges), versioned writing, a plain-Markdown vault, or a publish API. Aswattha's "better" is not more features — it is **typed objects + views + queries + edgeless + version history + local API/MCP on one Rust core over Markdown**.

## Obsidian — what to take, what to beat

- **Take:** plain-Markdown vault + wikilinks + frontmatter + `.obsidian` import; backlinks by id; search operators; daily notes as a view; the graph as the backbone; the trust story (local files, offline).
- **Beat:** the editor's three-mode confusion (Live Preview / Source / Reading); the decorative graph; plugin sandbox insecurity (the May 2026 plugin-RAT incident); paid Sync/Publish as the only path; plugin sprawl (60% under 1,000 downloads); config sync magnets (`workspace.json`); search relevance; Canvas scaling.
- **Recurring complaints to fix:** speed on large vaults; sync correctness (users report duplicated/dropped lines and endless conflict files); search relevance; the graph being decorative; the editor triad; plugin security.

## AFFiNE — what to take, what to reject

- **Take:** the edgeless model (one block tree, two renderers; surface elements + `xywh` + fractional index; frames vs groups); the per-client MCP key model (`aff_mcp_v1_`), `doc_search`/`read_document`.
- **Reject:** self-host needing Postgres + Redis + blob storage; a documented 1 GB memory peak merging one 10k-modification document; server-side plaintext AI/embeddings and cloud-only AI default; the source-available licence for reuse (ideas only, no code).

## Anytype — what to take, what to reject

- **Take:** the typed object model (objects + properties + views + queries + collections + inline queries + widgets); the agent surface (per-app keys, last-used, disconnect; windowed SSE queries; markdown GET/PUT/PATCH/append; version history); the `any` HTTP API shape.
- **Reject:** the Go `heart` + Electron + TS client + four node types + a consensus node for ACL changes; the no-recovery key model; per-channel type isolation; the Any Source Available licence (ideas only, no code).

## The 2026 table stakes for the agent surface

Both AFFiNE and Anytype ship an MCP endpoint and a local API; Aswattha's CLI + local HTTP API + MCP should ship that shape — plus authentication (both AFFiNE's local API and `any`'s loopback lack it) and a capability-sandboxed extension model (the answer to Obsidian's plugin incident).

## What it changed in Aswattha

The vault format compatibility; backlinks by id; search operators and typed property filters; daily notes as a view; the edgeless model for the board; typed objects/properties/views/queries on the Zettelkasten; the CLI/HTTP/MCP surface; the trust story (local-first, free sync, open Rust).

## Counter-examples

| Don't | Do |
| --- | --- |
| Three editor modes the person must understand | One obvious default mode with block-level history and first-class marks |
| A decorative graph with no typed edges | A typed Zettelkasten graph: relations, backlinks, same-source siblings, the local graph |
| A plugin model with full Node access | A capability-sandboxed extension model |
| Paid Sync/Publish as the only path | Local-first, free sync, a publish API with diffs and revisions |
| Postgres + Redis + blob storage for a local app | One Rust core + SQLite + Loro per-note docs + optional relay |
| A cloud-only AI default with plaintext embeddings | Local-only inference from the person's own vault; opt-in |
| Per-channel type isolation / no recovery key | A unified typed model; recovery built in |
