# REVIEW.md

High-signal review invariants for OpenDesign pull requests (human or AI).
Follow [the review guidelines](docs/code-review-guidelines.md) and the
[repository rules](AGENTS.md), including the relevant directory guides.
Check which CI jobs actually ran for this change. Skip checks already covered
by passing jobs and flag any relevant gaps in coverage.

For each blocker, point to the changed code, describe the reachable trigger
and its impact, and give a way to reproduce or verify the finding. Separate
pre-existing behavior from regressions introduced by the change.

## Blocking

1. **Product relevance and public seams.**
   Map product changes to an OpenDesign-owned feature, command, protocol,
   package, or first-party fixture exercised through real routes, daemon
   HTTP/SSE APIs, or `pnpm tools-dev` / `pnpm tools-pack` seams. Block domain
   demos without a documented capability, hard-coded standalone URLs, and
   tautological assertions.
   For governance changes, trace the documented rule to the owning guide or
   workflow. Keep project-specific defaults in the selected skill or design
   system when they would otherwise affect unrelated projects.
2. **Package and module boundaries.**
   Keep `apps/web/**` free of `apps/daemon/src/**` imports and keep
   `packages/contracts` pure TypeScript (no Next, Express, Node `fs`, browser,
   SQLite, or sidecar dependencies). Place tests under sibling `tests/` or
   `e2e/ui/` rather than `src/`, avoid ad-hoc `.js/.mjs/.cjs` files, and change
   shared contracts before wiring app consumers.
3. **Dual prompt-composition parity.**
   See [prompt composition](docs/prompt-composition.md).
   Keep prompt and host-runtime contract changes (such as `<question-form>` and
   the deck framework) synchronized across both legacy
   (`apps/daemon/src/prompts/` + `packages/contracts/src/prompts/`) and OD Next
   (`plugins/_official/scenarios/od-next-strategy/assets/**` +
   `packages/contracts/src/prompts/od-next-strategy.ts`), because
   `evaluateOdNextRollout` can switch paths mid-session.
4. **Sidecar, daemon storage and release-pipeline invariants.**
   Confine sidecar awareness to `apps/<app>/sidecar` or desktop wrappers;
   follow the [daemon data directory contract](AGENTS.md#daemon-data-directory-contract)
   and preserve persisted-config compatibility. Keep
   `pnpm tools-dev`/`tools-pack` as the lifecycle surface (no root `dev`/`start`
   aliases or recreating `tools/pr`). Never gate `release-prerelease.yml`'s
   `build_*`/`publish` jobs on test suites or introduce a second prerelease
   Feishu notifier alongside `release-prerelease-card.yml`.
5. **UI/React state, preview cache and async lifecycle.**
   Trace late or out-of-order responses after route switches or unmounts,
   preview/asset cache invalidation, optimistic state rollback on error, and
   concurrent daemon run or SSE stream updates.
   For workspace tabs, switch workspaces while a run is pending and return.
   Check that tab order, active selection and late results stay with their
   original account, workspace and project. For composer changes, check that
   selecting a mention with Enter cannot also send the draft.
   For DSH protocol changes, exercise both streamed chunks and assembled
   messages. Check that answer text appears exactly once and tool results
   retain their call IDs and error status across supported formats.
6. **Security and local-runtime authorization.**
   Verify daemon/desktop authorization checks, scoped-handle revocation and
   local-storage isolation across account transitions, secret redaction in logs
   and telemetry, and IPC privilege boundaries.
7. **Falsifiable tests and cross-surface parity.**
   Follow the [bug follow-up workflow](AGENTS.md#bug-follow-up-workflow).
   Prefer a focused test that fails before the fix and passes afterward.
   Check for deleted or weakened assertions that hide a regression.
   Trace new user-facing capabilities from the web UI and `od` CLI through
   the same daemon API and shared contracts. Check `--json`, long prompt
   input via `--prompt-file <path|->` where applicable, translations and docs.

## Not blocking

Formatting or naming that `pnpm guard` and linters accept, out-of-scope
refactors, and speculative edge cases without a reachable path.
