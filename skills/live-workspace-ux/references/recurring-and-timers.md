# Recurring Schedules & Timed Sessions

Load this reference when a workspace includes repeating schedules or integrated focus timers.

## Recurring records

- **Distinguish four entities:** series rule, single current actionable occurrence, read-only future projections, and immutable completion history.
- **One active occurrence per series.** Never generate backlog duplicates while the user is away; overdue occurrences stay as a single item with clear overdue count. Derive calendar projections on the fly without writing records or polluting workload/completion totals.
- **Separate rule management from filtering.** Do not give a rule-management modal trigger and a list filter toggle the same label side by side (e.g., distinguish "Manage recurring" from "Recurring only").
- **Clear cadence semantics.** Explicitly differentiate calendar-anchored schedules from completion-interval schedules, preview the next date before saving, and advance/undo completion and next occurrence atomically.

## Timed sessions

- **Single authoritative clock.** Countdown timers store an end deadline (or remaining time when paused); stopwatches store accumulated active seconds plus last resume timestamp. Reconcile cleanly on tab wake, reload, and midnight rollover without replaying unattended cycles.
- **Honest visual states.** Show an empty/quiet track in idle state (never a 100% filled progress ring before a session starts), use distinct color/text cues for active focus vs. recovery break vs. paused, and avoid repeating the same duration text twice inside the timer face.
- **Decouple timer completion from task completion.** Finishing a timed block logs focused effort without silently checking off the task or advancing a repeating series. Confirm before switching away from an active session.
