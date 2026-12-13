# Modern Engineering Workspace
> Category: Developer Tools
> Surface: Web application

*From a failing check to the exact change that needs attention.*

A compact visual system for engineering tools with neutral surfaces, tabular data, restrained elevation and clear selection states. The forest lives in the signal, not the canvas. The included DevPilot workbench demonstrates these components in context. Follow the active product specification for content and behavior.

## Visual identity

Use a split chevron in the reference mark, a fine forest green selection line and a continuous metric strip. Keep the canvas flat. Reserve elevation for temporary layers. Avoid decorative gradients, blurred chrome and repeated card grids. Substitute the active product mark when applying this style elsewhere.

## Color palette and interaction

Keep the neutrals neutral and spend the forest only on signal. A tinted canvas is not brand, it is a permanent wash that leaves the accent nothing to stand for, and it turns every status hue into a near miss against the surface. Pair a near-black canvas with leaf-green actions in the dark theme. Use a near-white canvas with evergreen actions in daylight. Keep success badges a cooler jade with an explicit state label. Reserve sky blue for running jobs, amber for review and red for blocked work.

### Forest
- **Background** #0B0D0C — application canvas, neutral near-black
- **Surface** #141715 — queue, sidebar and inspector
- **Raised surface** #1D211E — selected segment and table headings
- **Border** #2C312D — controls and region edges
- **Text** #EDEFED — titles and record names
- **Muted text** #9AA19B — identifiers and time
- **Primary accent** #93CB94 — current destination and main action
- **Success** #5DD5AA — checks passed
- **Warning** #F2BD64 — awaiting review
- **Danger** #FF858E — blocked work
- **Information** #86C6E2 — running jobs
- **Neutral** #B1BCB3 — waiting jobs

### Daylight
- **Light background** #F7F8F7 — application canvas, neutral near-white
- **Light surface** #FFFFFF — work regions
- **Light text** #151816 — primary content
- **Light accent** #23633A — action fill and focus
- **Light success** #006849 — checks passed
- **Light warning** #895000 — awaiting review
- **Light danger** #BE273E — blocked work
- **Light information** #15617E — running jobs

Load tokens.css globally. Forest is the default. Set data-theme="light" on html for white surfaces. Persist a user's choice across routes. Use bg for the canvas, surface for work regions, surface-warm for grouped controls, border-soft for rows and border for boundaries. Use fg for tasks, fg-2 for labels and muted for supporting text.
Reserve accent for the primary action, current location and focus. Pair accent-on with accent, accent-hover and accent-active. Use success for completed checks, warn for attention, danger for failure or destructive actions, info for running work and neutral for queued work. Pair each foreground with its soft background and a written label. Never encode meaning solely in hue.

## Typography and rhythm

- **Display** "Inter" 600 — page headings and readings
- **Body** "Inter" 400, 500, 600 — UI copy and labels
- **Mono** "JetBrains Mono" 400 — identifiers and paths

Use Inter with Segoe UI and Microsoft YaHei UI fallbacks. Set page titles at 24/36 semibold, panel headings at 16/22 semibold, prose at 14/21, rows at 13/20 and metadata at 12/18. Reserve 26 and 30 for key readings. Use tabular numerals and right align measurements. Use mono for short IDs, hashes, commands and paths. Preserve full values on focus and copy.
Use 4px increments. Separate icon and text by 8, cells by 12, panel contents by 16 and major regions by 24. Use radii 4 for labels, 6 for controls and 10 for panels. Reserve circles for avatars or status dots.

## Layout and navigation

- **Radius** 4px badges, 6px controls, 10px panels
- **Border weight** 1px dividers and 2px selection markers
- **Spacing** 4px base with 8, 12, 16, 20, 24, 32 and 48px steps

### Posture rules
- Keep scope, queue and selection on one reading axis.
- Align the first task with the top of the contextual rail.
- Let the title column absorb extra desktop width.
- Move secondary detail below the queue before compressing primary text.
- Compose the page header as one row: the view title on the leading edge and the workspace-wide search on the trailing edge. Keep the search that crosses views in the header and the search that narrows one list in that list's control row. Global controls such as theme, account and preview scope belong to the rail, never to the band.
- Keep one control row under the header for counted tabs, the list's own search, and filters. Do not give the result count or the active conditions a row of their own: they belong in the list footer beside the page range, and the list starts directly under the control row.
- Let a list region span the workspace edge to edge. Do not wrap it in a bordered, rounded panel: the toolbar, the rows and the footer are one surface separated by hairline rules. Reserve frames and inset cards for detached content such as modals and drawers.
- Separate the rail from the workspace with background, spacing and the selection marker, not with a dividing line.
- Spend space before drawing structure. Reclaim the gutter and the frame wrapper before shrinking type, padding or a column.

Use a 52px header band and a 208px sidebar that collapses to a 56px rail. Run the rail the full height of the viewport with the brand at its top, and start the header band at the rail's right edge instead of spanning underneath it, so the left column reads as one continuous strip and the corner is not split between two surfaces. Prefer the rail for list and detail work, where the records need the width.
Use one header band and one line in it: the view title on the leading edge and the workspace-wide search on the trailing edge, so no second application bar and no supertitle repeats what the title already says. The band holds the search that crosses views and jumps to a record. A search that narrows one list belongs to that list's control row, next to its tabs, never in the band: a field that filters what the reader is looking at has to sit with it. A line above the title is allowed only when it names something the title does not, such as the workspace or the organisation the view belongs to, and that identity belongs at the rail top under the brand mark rather than above the title. Put provenance markers such as demo data in the list footer beside the scope, not in the band. Align the title to the same left inset as the content below it, which is the rail width plus the content inset, so it never hangs over the rail column, and paint the band with the canvas colour so only its bottom hairline borders it rather than a lighter strip. Let the band span the whole workspace from the rail's edge to the window's edge, and open panels below it rather than beside it, so a control parked on the trailing edge does not move when a panel opens: a control the reader is aiming at must not shift because an unrelated region appeared. Bind the title to the active view, share the band across views, and keep it the document's single h1. Carry the open views as a tab strip in the same line, immediately after the title: 26px tabs, the active one on a selected fill with a 2px accent underline, a close affordance that appears on hover and focus, and a strip that scrolls horizontally instead of wrapping, so the band keeps its height as destinations accumulate. Global controls such as theme, account and preview scope belong to the rail, not to the band, so the band only ever carries the view and its own search.
In the rail, put the brand mark at the top as a 32px rounded square holding the glyph at 16 to 18px, so it reads as a mark rather than a loose arrow. Collapsed, a destination is an icon only: no label under it, its meaning carried by the title and the accessible name, in a 48px row. Expanded, the label appears beside the icon in a 208px sidebar rather than under it. Because one row must work in both states, give it an 18px icon, a single label element that hides when collapsed, and a count as a 16px pill at 9px type, inset to the icon's top right corner and never crossing the row's edge. Keep icons aligned to a common column. Use a 2px accent marker on the active destination and a quiet background on hover.
Pin the utility group to the bottom with a 10px inset and no divider above it, and draw its icons and labels in the muted colour so the primary destinations stay dominant; raise them to the normal text colour only on hover or when active. Carry global controls there as ordinary rows in the same rhythm, never as a cluster of shrunken side-by-side buttons, and give a control whose label would be its own value, such as the preview scope, the current value as the label.
Expand and collapse are an explicit click, never an automatic response to hovering or focusing the rail. Put the control on the rail's right boundary at mid height as a 28 by 28 target holding a 16px chevron, drawn as the chevron alone: no fill and no border until it is hovered, the muted colour at about 60% strength, then a hover fill at 6px radius with the normal text colour. It keeps the same size in both states and never overhangs the workspace, because a bordered light box at this size reads as an input rather than a control, and a handle that changes size as the rail expands looks broken. The chevron points right when collapsed and left when expanded, with the accessible name swapping to match. Do not turn this into a drag handle: the rail has two meaningful widths and nothing useful between them, so a splitter would only invite hunting for widths that clip the labels. Dragging belongs to a surface with a genuinely continuous range, such as the detail panel's 360 to 440. Expanding pushes the workspace aside instead of covering it, because covering a list the reader is working in is worse than the width it saves. Put keyboard hints in a small outlined keycap.
At 1440 keep 24px gutters for the header band and for detached content, and let a list region stay flush with the workspace edges using a 16px text inset. Give the list a fluid queue and a 310px activity column with a 16px gap. At 1920 expand the activity column to 336px and reveal additional operational columns. At 1250px and below move activity below the queue. Below 900 collapse navigation, wrap filters and scroll the table locally. Preserve row height at every width.

## Controls and selection
Use 32px controls with 12px horizontal padding and 16px icons. Allow 28px compact actions and 44px touch targets. One filled primary per region. Outline secondary actions, leave tertiary actions transparent and tint destructive actions danger with explicit verbs. When a destructive action shares a region with the primary action, outline it in danger rather than filling it, so the region keeps exactly one filled control. Hover uses hover, press uses selected, keyboard focus uses focus-ring. A composite field draws exactly one focus frame: the wrapper owns it through focus-within, as an outline at 2px offset outside its own border rather than a box-shadow that stacks a second ring inside it, and the inner input carries no border, no background, no outline and no ring of its own. Never let the global focus ring land on an input nested inside a field's chrome. Disable unavailable controls natively and explain the prerequisite. Keep labels stable during pending work.
Label inputs externally. Place search shortcuts at the trailing edge. Show validation below the field with aria-describedby and aria-invalid. Use a native select for short sets. For longer sets use a filterable listbox with arrow navigation, Enter and Escape. Tabs change sections with a 2px underline. Segments filter one dataset using a selected fill and aria-pressed.

## Operational tables
Use semantic headers, sticky 32px heading rows, 40px compact records or 46px rows with avatars and 12px cell padding. Give the title column flexible width. Place short IDs and secondary metadata on a second line in 66px worklist rows. Sort with a header button and aria-sort. Align page ranges and boundary controls along a shared footer baseline. Use subdued disabled text at page boundaries. Compact status labels use 12px type and a 4px radius.

## Panels and overlays
Group related metrics inside a single divided panel. Dock the inspector against the right edge below the global header, extending through the available viewport height. Use a 1px vertical rule, a flat surface and a width of clamp(360px, 26vw, 440px). Keep the selected row marker visible. Stack a compact ID and close control, a wrapping title, then status and urgency. Give the scrollable body 20px horizontal padding and split sections with fine rules. Align field labels in a 30% column and pair timestamps with events. Keep actions in a separate footer that stays reachable while the body scrolls. Release the entire width on close. At narrow widths present the same content in an overlay drawer. Use a 440px modal for consequential confirmation, naming the object and effect. Trap focus in modal layers, focus the safe action and restore the trigger on close. Tooltips appear on hover and focus after 400ms, dismiss on Escape and never contain essential instructions. Announce completion via a polite live region. Keep actionable failures inline until resolved.
Give the workspace one command palette rather than a record search. The band's search is its trigger: clicking it or pressing the shortcut opens a centred 640px overlay over a dimmed backdrop. Each row carries its label on the leading edge and the kind it belongs to on the trailing edge, so a destination, an action, a scope switch and a record are told apart before they are read. Put one line of key hints in a footer, trap focus in the overlay, and let Escape close it from the input.

## Feedback and motion
For empty queues explain the scope and offer to clear filters. For loading reserve the final row geometry and mark the region busy. Keep existing data visible during refresh. For errors preserve input, explain impact and offer retry. Confirm success with the affected identifier. Use 120ms for hover and 180ms for panels. Respect reduced motion and ensure keyboard focus stays visible in both themes.

## Voice and terminology
- **Traits** precise, calm, concise, accountable
- **Tone** State the change first. Follow with its consequence and a concrete recovery action.
- **Use** Review changes, Retry job, View logs, Merge blocked
- **Avoid** Oops, Something went wrong, Click here, Awesome

### Messaging pillars
- Name the affected branch or environment. “Staging deploy failed” is enough for a heading.
- Keep uncertain outcomes explicit. “Build status unavailable” must remain distinct from “Build failed”.
- In Chinese, use short verbs such as 查看日志 and 重试任务. Preserve branch names and identifiers verbatim.

## Imagery and iconography
- **Style** Technical line drawing on a 24-unit grid with rounded joins
- **Subjects** Commit graphs, build stages, deployment timelines, test outcomes
- **Treatment** Use 16px strokes-based icons beside text. Use the split chevron only as a brand mark. Use a visible text label or accessible name for each action.
- **Avoid** Stock photos, glowing orbs, decorative circuit boards, unlabeled color legends

## Boards and settings surfaces

Use a recessed canvas for lanes and a 10px gutter. Pair each lane title with a labeled count. Cards use a 1px border, a short identifier, a wrapping title and a quiet metadata row. Highlight selection with a contrasting outline and selected fill. Keep compact controls legible at narrow widths.
A wide settings dialog may use an 840px frame with a 194px category rail, a scrollable body and an anchored footer. Use an inset selected fill for the active category. Align labels and controls in two columns. On narrow screens allow horizontal category scrolling and wrap footer content.

## Summary strip and list toolbar

Use one shared surface for the summary, controls and list, flush with the workspace edges rather than inset as a card with a border and radius. Align tabular values above subdued labels in equal cells with 1px separators. Keep values at 26px semibold. Give selected cells a light accent wash and a 2px underline with a visible inset keyboard outline. Reserve danger for actionable exceptions. Use compact text buttons with a border and selected fill for fast filters. Show every active filter and search term as a removable chip naming its dimension and value, announce the removal by name, and return focus to the control the chip replaced. Align the search field and choices on one baseline. When the row must wrap, wrap whole groups and never leave a single control alone on a second line; keep labels legible. Prefer not to wrap at all: hold the row's height and its control positions when a side panel opens, and collapse the least-used controls into an overflow menu rather than reflowing the row, because controls that move under the cursor cost more than the filters they hide.
Keep the toolbar to at most five things on one line: the scope segment, the counted tabs, the list's own search, one filter entry and one sort. Filter dimensions live behind that entry, each named by a caption inside the panel, and the entry reports how many conditions are applied; applied conditions surface as removable chips beside the page range. The row's composition must not depend on available width — degrade by opening the panel, never by quietly moving a control in or out of the row, because a row that rearranges itself teaches the reader not to trust where anything is.
Never let a control truncate its own label. A closed select shows its dimension while unfiltered and the chosen value once filtered, which keeps it short without clipping; a counted tab never compresses or breaks its label across lines. When the row still does not fit, let the counted tabs scroll horizontally before squeezing any control below the width its own label needs. Keep the result count and those chips in the list footer beside the page range, never on a row of their own.

## Engineering data visualization

Draw sparklines with a 2px stroke and no ornamental glow. Place the value and unit on the same baseline. Use tabular figures and a short text equivalent for trends. Keep a visible gap for missing observations. Pair segmented progress with an exact count. Use restrained separators for stage lists and keep elapsed times aligned.

## Dense records and source excerpts

Use a two-line identification cell. Pair the primary title with a smaller stable ID and location. Keep the risk label, lifecycle state, owner and deadline readable at the same time. Use a sticky header inside the scroll region. When the inspector opens, hide lower-priority metadata first and expose the same values in detail.

Show a short monospace excerpt inside the inspector with a separate line-number gutter and an inset marker plus subdued highlight on the referenced line. Wrap preview text within the rail. Give the expanded reader a wide code column, a narrower context column and one column at compact widths. Never break a code line mid-token: keep original spacing, scroll horizontally inside the block, and pin the line-number gutter while it scrolls. Use a visible close action and a stable record title.

## Visual checks

Check both themes at 1440 and 1920, long mixed-language labels, focus visibility, overlay edges and alignment across table and board densities. Ensure status text remains readable without color. Use the component fixture as a visual reference. Its role list, sample records, shortcuts and page structure belong to the example project. The fixture is fixed for this style: when a product prototype evolves on its own, the fixture stays as it is until the style changes.
