---
name: live-workspace-ux
en_name: Live Workspace UX
zh_name: 动态工作台交互设计
description: Design or review interactive workspaces where queues, status, ownership, or priorities change while someone works. Focus on mental model clarity, view selection, metric reconciliation, and state continuity across views and overlays.
en_description: Design workspaces for changing queues, progress, and handoffs. Keep mental models, counts, selections, and actions consistent across views and updates.
zh_description: 为状态持续变化的工作台设计信息架构与交互流：厘清模块边界、按决策选最小视图、对齐跨视图统计口径，并在切换、筛选与弹层操作中保持上下文连续。
triggers:
  - "live workspace"
  - "real-time workbench"
  - "workspace handoff"
  - "workspace ux"
  - "agent workbench"
  - "动态工作台"
  - "实时工作台"
  - "协作工作台"
  - "个人工作台"
  - "智能体工作台"
  - "任务交接设计"
od:
  mode: utility
  surface: web
  platform: desktop
  category: creative-direction
  scenario: operations
  design_system:
    requires: false
  craft:
    requires:
      - accessibility-baseline
      - state-coverage
      - animation-discipline
      - laws-of-ux
  example_prompt: "Use my project brief to design a workspace. Show what needs my attention, keep counts consistent across views, and let me resume cleanly after opening details."
  example_prompt_i18n:
    zh-CN: "按我的项目需求设计工作台，让我一眼看到该处理的事项和最新变化，各视图口径一致，查看详情后能回到刚才的位置。"
---

# Live Workspace UX

Use this skill to design, implement, or audit a workspace where records, status, or priorities change while someone is working. Ground every decision in the project's own requirements (`PRODUCT.md` or user brief), never in sample data or reference screens.

## 1. Establish a clear mental model before adding views

- **Separate domains from views.** Top-level modules should represent genuinely distinct domains (e.g., execution vs. reference/ideas), not multiple views of the same queue. If an overview aggregates another module, make its cross-module role explicit rather than duplicating a single module's menu.
- **Keep one source of truth.** Every record has one canonical ID, one authoritative state, and one owner for totals. Never invent a second parallel status list for the same user intention; derive secondary badges and views from real underlying records.
- **Match controls to user intent, not data schema.** Avoid exposing every internal transition as equal-weight buttons at once. Separate read/inspect from edit when a detail surface carries rich content; keep one primary next action visible and tuck secondary or destructive transitions into an overflow menu.
- **Never disguise utility controls.** Every navigation icon and global button must communicate its actual action clearly (standard icon + accessible label/caption). Do not mask a picker as a mascot, settings as an avatar, or a theme toggle as a static clock.

## 2. Pick the smallest view that supports the decision

| User decision | Default view | Keep visible |
| --- | --- | --- |
| What should I do next? | Prioritized list or focused board | Why it matters now and the immediate next action |
| Compare records across attributes | Sortable table | Comparable units, identity, and active scope |
| Spot bottlenecks across stages | Board grouped by one exclusive field | Real group names, reconciled counts, and valid transitions |
| Track time-bound commitments | Schedule / calendar | Chronological order, overdue items, and gaps |
| Compare parallel collections | Dedicated horizontal columns or directory | Per-collection open count and clear drill-down |

Start with one primary view; add secondary views only for genuinely different decisions. When a supporting side rail is used, tailor it strictly to the current page's decision — never show a self-referential link to the current page or unrelated schedules on non-scheduled lists.

## 3. Reconcile metrics, labels, and visual encoding

- **Same name = same number.** If a label such as "Today" appears in a sidebar badge, a board column, a list header, and a compact window, all of them must use the exact same inclusion rule — or explicitly label the difference (e.g., remaining vs. completed/total).
- **Avoid visual proximity traps.** Never place a parent entity's progress bar directly beneath an item's duration or metric; users will read it as item progress. Keep identity marks visible when paired with progress indicators so progress never erases recognition.
- **Remove redundant noise in scoped contexts.** When a column or page already belongs to a single parent entity, omit repeating that parent's badge on every child card. Avoid repeating the same filter or scope label multiple times in one viewport.
- **Clarify label namespaces.** If `#tags` exist across multiple modules, either unify counts and navigation across the workspace or clearly distinguish scopes in the UI.

## 4. Keep container contracts and themes consistent

- **Define explicit container roles:**
  - **In-place filter** narrows the current view without navigating away and provides an obvious clear action.
  - **Drawer / inspector** shows contextual details while keeping the underlying list or board anchored.
  - **Modal dialog** is reserved for focused, short-lived tasks (quick capture, search, confirmation, lightweight pickers).
  - **Single-layer scrim:** opening a dialog from a drawer must suppress the lower backdrop so the canvas never dims twice.
- **Preserve geometry across themes and widths.** Switching Light/Dark themes must never change layout skeletons (such as turning open list rows into boxed cards). Collapse secondary regions and sidebars cleanly before shrinking typography; persist desktop fold preferences separately from temporary mobile drawers.
- **Maintain context through updates.** Preserve scroll position, active filters, unsaved drafts, and keyboard focus across data updates, undo, reload, and dialog dismissal.

## 5. Specialized workspace patterns (load on demand)

When the project brief explicitly calls for these capabilities, read the corresponding reference:
- **Multi-type capture & cross-record linking (e.g., ideas ↔ tasks/projects):** `references/mixed-capture.md`
- **Recurring schedules & timed focus sessions:** `references/recurring-and-timers.md`
- **Floating companion windows & simulated desktop previews:** `references/companion-window.md`

## 6. Verification checklist

Before claiming a workspace is complete:
1. **Reconcile counts** across sidebar badges, overview tiles, board columns, list views, and companion views after create, complete, move, filter, and undo.
2. **Walk every distinct surface** (dense, sparse, empty, error, nested dialog, narrow mobile, and both Light/Dark themes) checking for layout jumps, double backdrops, clipped content, and redundant controls.
3. **Verify keyboard & focus continuity** (`Esc` layered dismissal, focus return to trigger, IME composition safety, reduced motion).
4. **Keep prototype rules out of shared assets:** domain vocabulary and workflow specifics stay in the project's `PRODUCT.md`, while generic visual tokens stay in the design system.
