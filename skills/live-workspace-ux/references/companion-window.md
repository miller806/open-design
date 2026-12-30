# Compact Companion Windows

Load this reference when a workspace provides a floating companion widget or simulated desktop preview alongside the main view.

## Design & state rules

- **Support one focused decision.** A companion window should help execute today's queue and capture quick thoughts while the main view is elsewhere; keep complex editing in the main detail/editor surface.
- **Reconcile counts with the main view.** Use the exact same record IDs, filters, and inclusion rules as the primary workspace. When showing both remaining work and daily completion progress (e.g., `6 left · 7/13`), label both clearly so the companion never appears to contradict the main sidebar or board.
- **Non-destructive placement.** Store window position, size, folded, and pinned preferences separately from record state and undo history. Clamp restored bounds to the visible viewport after resize, and provide keyboard alternatives for drag, resize, and reset.
- **Honest host boundaries.** Clearly label simulated desktop wallpapers, taskbars, or system trays inside web prototypes, and keep native-only capabilities (global OS hotkeys, background notifications, true OS always-on-top) explicitly documented as host integration scope.
