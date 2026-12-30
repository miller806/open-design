# Mixed Record Capture & Cross-Record Linking

Load this reference when a workspace combines non-actionable source material (such as ideas, notes, or clippings) with actionable work (tasks or projects).

## Core principles

- **Separate type, state, labels, and links.** Record *type* says what it is; *state* reflects lifecycle fact; *labels* organize topics; *links* connect source records to resulting work.
- **State must reflect facts.** Derived states (such as "Adopted" or "Linked to Someday") must be computed automatically from real linked records — never exposed as an unrestricted manual dropdown that can contradict reality.
- **One stored record per intention.** If a source links to a deferred backlog item (e.g., "Someday / Maybe"), reuse the existing backlog record and review path instead of inventing a duplicate staging list. Exclude unlinked source material from action counts, project progress, and effort metrics.

## Capture & detail ergonomics

- **Unified quick capture.** Keep one quick-entry surface with a lightweight type switch that preserves draft text and tags on toggle. Show clearly where the item will be saved.
- **Read-first detail view.** For rich records (multi-line notes, images, links, backlinks), default to a clean read-only detail view with an explicit Edit action rather than dumping users directly into a dense form. Keep primary conversion actions reachable above tall media, and collapse rare conversions (type change, archive) into an overflow menu.
- **Distinguish correction from derivation.** Converting a miscategorized record moves or archives the original cleanly with undo; deriving one or more actionable outcomes preserves the original source and provides bidirectional links.

## Media, links, and storage safety

- Render all user text as plain text. Validate URL schemes (`http`/`https` without embedded credentials) and render local host/path previews without unsolicited network fetches.
- Bound client-side image storage (validate MIME type, file size, pixel dimensions, and compressed output budget), keep drafts intact on quota errors, and ensure full-text/image captions are never clipped inside scrollable dialogs.
