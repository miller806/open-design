# Crew Signal

## Read Order

1. Start from the product's own requirements and information architecture.
2. Read `DESIGN.md` for surface roles, typography, color boundaries, and overlay rules.
3. Load `tokens.css` at the document root (`data-theme="light"` by default, `data-theme="dark"` for Night).
4. Inspect `components.html` for interactive component states and `preview/` for color, spacing, and typography scales.
5. Embed `defs` from `assets/crew-marks.svg` only if the product uses silhouette identity marks.

## Design Highlights

- **Crisp white Day, graphite Night, identical skeleton.** Day keeps `--bg` pure white (`#ffffff`) with quiet 1–2% cool separation on `--rail` (`#f8f9fb`) and `--surface` (`#fafbfc`). Night steps smoothly through `#0c0c0d` → `#121213` → `#19191a` → `#232324`. Lists, directories, and inspectors keep the exact same open-row geometry in both themes.
- **Single-layer overlays.** Drawers and dialogs share `--veil` for backdrops; when a dialog opens over a drawer, the lower backdrop turns transparent so the canvas never darkens twice.
- **Clear visual semantics.** Identity hues (`--crew-1`..`--crew-12`) stay on small marks, classification dots stay subtle, and feedback colors (`--success`, `--warn`, `--danger`, `--info`) are paired with text or icons.
- **Compact, readable type.** UI stays grounded at `13px` (`--text-sm`) for rows/cards, `12px` (`--text-xs`) for metadata, `16px` (`--text-xl`) for view titles, and `20px` (`--text-2xl`) for key metrics, with tabular numerals everywhere numbers align or update.

## Do

- Apply Crew Signal's tokens and primitives strictly to the views and workflows the project defines.
- Keep `tokens.css` as the single source of truth for surface fills, hover states, record strokes, and overlay scrims (`--veil`).
- Verify contrast, CJK wrapping, focus rings, single-layer scrims, and narrow-screen reflow in both Day and Night.
- Hide redundant identity marks when a column or page is already scoped to a single entity, and keep identity marks visible when paired with progress rings.

## Avoid

- Copying sample labels, navigation structures, or domain widgets from `components.html` into unrelated products.
- Switching layout geometry (e.g., flat rows in Day vs. boxed cards in Night) on theme toggle.
- Hardcoding backdrop opacities or panel fills outside `tokens.css`.
- Relying on unlabeled decorative icons for utility actions or placing a parent entity's progress bar directly next to an item-level metric.
