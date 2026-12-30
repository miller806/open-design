# Crew Signal
> Category: Productivity & SaaS
> Surface: Web application

Crew Signal pairs a crisp white Day canvas and graphite Night surfaces with small, vivid identity marks. It suits dense workspaces where the eye needs to follow records across lists, boards, drawers, and dialogs. Apply this visual language to the views the project calls for; every pattern below is optional.

## Visual character

Keep the reading surface continuous. Align titles, secondary text, numerals, and controls on a small number of shared axes. Use space, typography, and subtle surface shifts before adding heavy dividers. Let a single high-contrast primary action and restrained semantic signals carry emphasis. Avoid gradients behind text, nested card walls, and permanently glowing outlines.

## Day and Night

Use the semantic tokens in `tokens.css`. Day is the default at `:root` and can be set explicitly with `data-theme="light"`. Use `data-theme="dark"` on the document root for Night.

**Theme-invariant geometry.** Switching between Day and Night changes surface and ink tokens only — it must never alter layout geometry, spacing, or container structure (for example, turning open list rows into boxed cards in one theme).

| Role | Token | Day | Night |
| --- | --- | --- | --- |
| Primary canvas | `--bg` | `#ffffff` | `#121213` |
| Navigation rail / sidebar | `--rail` | `#f8f9fb` | `#0c0c0d` |
| Secondary surface | `--surface` | `#fafbfc` | `#19191a` |
| Card / elevated panel | `--surface-warm` | `#ffffff` | `#232324` |
| Column well | `--lane` | `#ffffff` | `#19191a` |
| Primary ink | `--fg` | `#161618` | `#f6f6f7` |
| Secondary ink | `--fg-2` | `#424246` | `#c4c4c9` |
| Muted ink | `--muted` | `#67676d` | `#a3a3aa` |
| Interactive hover | `--hover` | 4.5% `--fg` | 6% `--fg` |
| Recessed control fill | `--muted-control` | 3% `--fg` on `--bg` | 5% `--fg` on `--bg` |
| Active navigation fill | `--nav-active` | 8% `--accent` on `--rail` | 10% `--fg` |
| Record hairline | `--record-stroke` | 10% `--fg` | 8% white |
| Modal / drawer scrim | `--veil` | 18% `--fg` | 48% `#060709` |
| Accent | `--accent` | `#514ccf` | `#978aff` |
| Success / Warn / Danger | `--success` / `--warn` / `--danger` | `#08765a` / `#895600` / `#b8293d` | `#48d6a2` / `#f4bf55` / `#ff7e88` |

In Day, the primary reading canvas stays pure white (`#ffffff`), while `--rail` (`#f8f9fb`) and `--surface` (`#fafbfc`) introduce a quiet 1–2% cool material separation so navigation and summary regions stay anchored without heavy gray blocks. Apply the same token set to every route, empty state, inspector, dialog, and compact surface.

## Three uses of color

- **Identity.** Assign a stable hue from `--crew-1` through `--crew-12` to a persistent entity (project, team, workspace, or source). Keep identity colors on small marks and indicators, never on body copy. Pair hues with distinct silhouettes or text labels when identities outnumber palette slots.
- **Classification.** Use a small dot or keyline with a plain-language label. `--tag-teal` and `--tag-rose` extend classification hues without colliding with status feedback.
- **Feedback.** Use `--info`, `--success`, `--warn`, and `--danger` strictly for semantic status, always paired with text or an icon. Reserve `--accent` for focus, selection, links, and active progress.

## Typography and density

Use `--font-body` and `--font-display` for UI text (Inter / Segoe UI with PingFang SC / Noto Sans SC / Microsoft YaHei UI for CJK). Use `--font-mono` for identifiers, keys, and timestamps, and enable tabular numerals (`font-variant-numeric: tabular-nums`) on aligned or live counts.

| Element | Token | Treatment |
| --- | --- | --- |
| Metadata & captions | `--text-xs` | 12px, regular, 1.45 leading |
| Cards, rows, group titles, controls | `--text-sm` | 13px, medium title or semibold group label |
| Long-form reading body | `--text-base` | 14px, regular, 1.45 leading |
| Emphasized title / modal header | `--text-lg` | 15px, semibold |
| Workspace & panel headings | `--text-xl` | 16px, semibold |
| Key metric figure | `--text-2xl` | 20px, semibold |

Reserve `--text-3xl` and `--text-4xl` for isolated display numbers. Keep everyday headings at the workspace scale (`16px`) and never scale font sizes proportionally to viewport width.

## Layout, lists, and cards

Use the 4px spacing scale (`--space-1` through `--space-12`) with responsive container gutters (`--container-gutter-*`). Choose region count and widths from actual content; collapse secondary regions before shrinking text.

- **Navigation frame.** A narrow icon rail on `--rail` can pair with a collapsible module sidebar on `--rail` separated by `--border-soft`. Use 18px rail icons with clear labels or tooltips, and switch to a temporary overlay drawer on narrow screens. Never disguise utility actions behind unlabeled decorative icons.
- **Open lists and directories.** In both Day and Night, keep list groups flat on `--bg` and separate rows with 1px `--border-soft` rules (`--muted-control` on hover/focus). Align leading controls, primary titles, metadata, and trailing actions on consistent axes.
- **Board columns and cards.** Keep Day board columns open on white separated by gutters and 1px `--border-soft` rules; in Night use quiet `--lane` wells. Give cards `--surface-warm`, `1px solid var(--record-stroke)`, `--elev-card`, and `--radius-sm`–`--radius-md`. Omit redundant identity badges on cards when the enclosing column or page already represents a single identity. Never place a parent entity's progress bar next to an item-level duration or metric where proximity implies item progress.
- **Variable-height cards.** For mixed media/text collections, use a responsive multi-column card grid with `13px` titles, `12px` excerpts/metadata, and uncropped media in detail views.

## Drawers, dialogs, and overlays

Mount every overlay under the same document theme. Use `--surface-warm` for panel surfaces, `1px solid var(--border)` for outer edges, `--border-soft` for header/footer rules, and `--elev-raised` for depth.

Use `--veil` for modal and drawer backdrops (with optional subtle `2px` blur). **Single-layer scrim:** when a dialog opens over an active drawer or narrow navigation overlay, make the lower backdrop transparent and restore it when the upper dialog closes so the background never dims twice. At phone widths, convert side drawers into bottom sheets.

## Controls, labels, and identity marks

- **Buttons & fields.** Primary actions invert local contrast (`--fg` fill, `--bg` text). Secondary controls use `--surface-warm` and `--border`. Disabled primary actions must drop to a legible muted outline (`--muted-control` fill, `--muted` text, `--border` edge) rather than low-contrast muddy blocks. Keep persistent labels on inputs and separate selection state from `--focus-ring`.
- **Optional text labels.** Render user tags compactly (`11px` on cards, `12px` in lists) with a subtle `#` prefix and `--hover` neutral fill, reserving `--accent` tint strictly for active filter state.
- **Identity marks & progress.** The optional `assets/crew-marks.svg` library supplies twelve softly rounded silhouettes using `currentColor` and `--crew-ink`. When pairing a progress ring with an identity mark, keep the mark visible inside or alongside the ring so progress never erases identity recognition.

## Motion and accessibility

Use `--motion-fast` (120ms) for hover/emphasis, `--motion-enter` (200ms) / `--motion-exit` (140ms) for layers, and `--ease-standard` for spatial movement. Optional item handoff animations (`--motion-handoff`) should lift only the moving element while keeping neighboring geometry calm. Under `prefers-reduced-motion: reduce`, remove travel, tilt, and theme reveal transitions and show the settled state immediately.

Verify normal text at 4.5:1 and large text/UI controls at 3:1 against their actual surface in both Day and Night. Preserve native semantics, accessible names on icon controls, visible focus indicators, comfortable touch targets, and 200% zoom reflow.
