---
name: enterprise-workspace-ux
en_name: Enterprise Workspace UX
zh_name: 企业工作台交互设计
description: |
  Enterprise Workspace UX · 企业工作台交互设计。为企业应用规划导航、角色待办、数据视图和连续操作，检查现有页面的交互与数据一致性。适用于新建、改版与评审。
triggers:
  - "Enterprise Workspace UX"
  - "企业工作台"
  - "待办队列"
  - "工作台交互"
  - "数据视图设计"
od:
  mode: utility
  design_system:
    requires: false
  surface: web
  platform: desktop
  category: creative-direction
  craft:
    requires:
      - accessibility-baseline
      - state-coverage
---

# Enterprise Workspace UX

Use this workflow for the requested page or review. Keep the user's output format and language. For implementation tasks, deliver working controls and verify them. For reviews, report the specific user consequence, evidence and smallest improvement.

## 1. Establish the work

Read the project instructions and the project-root PRODUCT.md when available. The specification is an input, never an output: read it, do not edit it, and do not copy its business rules into what you build. Never restate design dimensions or appearance rules there, because those belong to the active design system. When the specification is silent, self-contradictory, or out of step with the request, implement the request and report the discrepancy rather than rewriting the specification to match your implementation. The same holds for the project readme and for any document that states requirements rather than results. Confirm the current actor, authorized scope, most frequent decision, next permitted action and what counts as success. Use actual domain definitions for deadlines, states, actions and permissions. Mark unknowns and label simulated records. If an unknown changes a consequential action, leave that action unavailable until resolved. Use the active design system for appearance and component states. Treat its sample data and navigation as examples.

## 2. Organize destinations by task

Keep one primary destination per independent work area. Put related subsets of the same records in counted tabs. Put fields such as owner, date and tag in filters. Offer saved views for recurring combinations. Reserve a dedicated page for multi-step tasks or resources that need a durable link. Keep personal preferences in the account menu and administration in a separately authorized area. Reuse the existing shell on incremental edits.

Let each open destination keep its own state. Switching away and back must restore that view's query, filters, selected record, page and scroll rather than rebuilding it, because sending someone back to a clean list destroys work they had already done. Give the open views a tab strip so the reader can see what is open and return in one click. Closing a tab returns to the tab it was opened from, never to an empty shell, and the strip never empties completely.

Give the workspace a command entry point instead of a search box that only finds records. Resolve destination, action, scope switch and record in one ranked list, label every row with the kind it belongs to, and make Enter actually perform it: navigate, run, switch the scope, or open the record. Keep it keyboard first — up and down to move, Enter to run, Escape to close, one line of key hints at the foot — and show useful defaults before the reader types, ordered destinations, then actions, then scope switches, then records, capped at a screenful. A palette that lists an item it cannot perform is worse than one that lists fewer.

## 3. Choose the representation

| User decision | Default view | Required context |
| --- | --- | --- |
| What needs my attention now? | Prioritized worklist and inspector | Reason, deadline, next action |
| Which records differ? | Sortable table | Comparable units, aligned numbers, stable IDs |
| Where is work accumulating? | Board | Mutually exclusive lanes and counts |
| When can work happen? | Calendar or schedule | Time zone, duration, conflicts |
| What happened? | Timeline or audit table | Actor, object, timestamp, result |
| Which objects depend on others? | Tree or dependency view | Parent, direction and path |
| What changed over time? | Line chart | Interval, unit, baseline and missing observations |
| Which groups differ in size? | Bar chart | Equal periods, zero baseline and exact values |

Choose the simplest view that answers the question. Keep audit trails tabular when grouping would obscure chronology. Show a board only where each record has a meaningful lane. For compatible views use one personal preference in account settings. Keep list toolbars focused on filtering, sorting and actions. Let a text query reach every identifier the reader may already hold — the stable ID, the title, the path, and the actor or batch that produced the record — and treat space-separated terms as one conjunction, so narrowing never needs a second filter. Preserve the current query, selected record and ordering across layout changes.

## 4. Define the worklist before rendering

Derive counts and rows from the same authorized, deduplicated set before pagination. Identify overlapping subsets and never add those counts to the total. Distinguish missing data from zero, approaching deadline from failure, and waiting on another actor from work the viewer can take. Rank by business priority, then applicable deadline, then stable ID. Give undated items an explicit place. Show scope and freshness for aggregates. Keep charts off the critical path to the first action.

### Link project summaries to the underlying list

Use a compact divided strip above a data list when project-level totals help the user decide what to open. Skip it when counted tabs already answer the same question. Make a count actionable only when it maps to an exact record set. Keep rates, trends and unrelated signals read-only unless a meaningful drill-down exists.
Show the scope of the totals. Preserve project totals while applying local filters, and report matched versus total separately from the page range. Use a clearly selected metric to filter the list. The total resets that dimension only. Put frequent, low-cardinality choices in a visible row beside local search. Avoid repeating the metric dimension in the quick filters. Combine dimensions by intersection, reset pagination on changes and provide one clear-all action including in the empty state. Preserve the current sort. Verify each count, combined filters, clearing, keyboard access and role boundaries.

### Large queues and evidence-heavy records

Separate scanning the queue, deciding on a record, and reading long evidence. Keep ownership, urgency and state visible while details are open. Move infrequent fields into grouped detail sections. Offer an expanded reader for long text, source or multiple attachments. Retain the selected record, filter, sort, page, scroll position and focus when returning. Distinguish reported claims from verified conclusions. Keep the source, version and relevant location with each excerpt. Render external content as inert text.

Show counts for the authorized scope before pagination, then the filtered result and visible range. Label board counts if they cover only a page. Use stable record identifiers, deterministic sorting and bounded rendering. In production, fetch filtered pages and totals server-side and request heavy evidence on demand. Protect against stale responses during rapid selection changes. Cover long paths, missing evidence, delayed loading, access loss, reassignment out of scope and the final record on a page.

## 5. Make the next action reachable

Expose the common action on the row or in an adjacent inspector. Start with a full-width list or board and no automatic selection. Open a non-modal side panel on explicit selection. Replace its contents in place when switching records. Give object details precedence over a general activity rail. Identify the object and urgency first. Add decision evidence specific to the role, a short history of this object and a clear next step. Omit groups with no relevant data. Keep actions visible as the body scrolls and distinguish personal tracking from project mutations. For read-only review, use previous and next within the filtered order, including page boundaries. Reset detail scroll when changing objects. Restore the general rail on close. Use an overlay drawer automatically when the remaining list would be too narrow. Keep this behavior out of personal settings. Close on explicit dismissal, Escape or lost selection. Restore focus to the originating record when available. Preserve selection, filters, scroll and focus on return. Make card selection read-only. For reversible actions, show progress, prevent duplicate submission, update counts after confirmation and offer undo when supported. Advance only if enabled and another eligible item exists. When the last match leaves, explain the empty state.

For high-impact actions name the target, scope and consequence and check authorization. For bulk work distinguish selected rows from all matches, preview the affected count and report partial failures by item. Never equate a personal follow-up with a change to the underlying business record. On timeout reconcile the actual result before retrying.

### Structure the record detail

Open the record with a status strip rather than a metadata table: state, urgency, owner and any blocking condition as labelled chips directly under the title, so the reader knows the situation before scrolling. Group the body by what the reader decides on — identity, the evidence behind the decision, recent activity — and keep the last group for consequential actions. Put destructive actions in that own group, worded and styled as destructive, separated from the primary action; never place one in the pinned footer beside the primary action. Pin the footer and scroll only the body, keeping the object name and close action reachable throughout.

## 6. Verify the workflow

Exercise one normal record, no matches, the final actionable record, a blocked action, a stale response and a failed save. Verify keyboard access, focus return, accessible status labels, long identifiers and a narrow viewport. If multiple layouts exist, compare filtered IDs and counts, then process and undo across views. Check that a role change drops inaccessible records and stale selections. For personal settings, test cancel, save, reopen and unavailable storage. Report only checks actually run and distinguish prototype behavior from connected services.
