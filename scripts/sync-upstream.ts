#!/usr/bin/env node
// Sync this personal-edition fork with the official OpenDesign repository.
//
// The fork keeps a small, deliberate set of differences (see
// specs/current/personal-edition.md → 「上游同步守则」). Every upstream sync
// follows the same five steps; this script performs the mechanical ones and
// stops before conflict resolution, which stays a human decision driven by the
// stance table in that spec.
//
// Usage:
//   node --experimental-strip-types scripts/sync-upstream.ts --dry-run
//   node --experimental-strip-types scripts/sync-upstream.ts --version 0.27.4
//
// What it does:
//   1. verify the `upstream` remote exists and the worktree is clean
//   2. `git fetch upstream main`
//   3. preview the merge with `git merge-tree` (read-only) and print the
//      conflicting files plus the stance-table reminder
//   4. with --version, create `sync/upstream-<version>` and run the real merge
//
// It never pushes, never touches `main`, and never resolves a conflict.

import { execFileSync } from 'node:child_process';

const UPSTREAM_REMOTE = 'upstream';
const UPSTREAM_BRANCH = 'main';
const BASE_BRANCH = 'main';

/** Stance table mirrored from specs/current/personal-edition.md. */
const CONFLICT_STANCE: Record<string, string> = {
  'apps/web/src/analytics/client.ts': 'ours — personal build has no analytics transport',
  'apps/web/src/components/EntrySettingsMenu.tsx': 'ours — official social/community/enterprise links stay deleted',
  'apps/web/src/components/EntryShell.tsx': 'ours for step 0; port upstream non-cloud improvements',
  'apps/web/src/App.tsx': 'both — personal routing logic + upstream infrastructure',
  'data/plugin-previews/manifest.json': 'theirs, then drop entries for examples this fork removed',
};

function git(args: readonly string[]): string {
  return execFileSync('git', args, { encoding: 'utf8' });
}

function gitOrNull(args: readonly string[]): string | null {
  try {
    return git(args);
  } catch {
    return null;
  }
}

/**
 * `git merge-tree --write-tree` exits 1 when the merge would conflict, and
 * still prints the conflicted paths, so a thrown result has to be unwrapped
 * rather than treated as fatal.
 */
function mergeTreePreview(target: string): string {
  try {
    return git(['merge-tree', '--write-tree', '--name-only', 'HEAD', target]);
  } catch (error) {
    const stdout = (error as { stdout?: string | Buffer | null }).stdout;
    return stdout ? stdout.toString() : '';
  }
}

function fail(message: string): never {
  console.error(`sync-upstream: ${message}`);
  process.exit(1);
}

function main(): void {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const versionIndex = args.indexOf('--version');
  const version = versionIndex === -1 ? null : args[versionIndex + 1] ?? null;
  if (versionIndex !== -1 && !version) fail('--version needs a value, e.g. --version 0.27.4');

  const remotes = git(['remote']).split('\n').map((line) => line.trim());
  if (!remotes.includes(UPSTREAM_REMOTE)) {
    fail(
      `no "${UPSTREAM_REMOTE}" remote. Add it once with:\n`
      + `  git remote add ${UPSTREAM_REMOTE} git@github.com:nexu-io/open-design.git`,
    );
  }

  const dirty = git(['status', '--porcelain']).trim();
  if (dirty) fail('worktree is dirty; commit or stash before syncing');

  console.log(`fetching ${UPSTREAM_REMOTE}/${UPSTREAM_BRANCH} …`);
  git(['fetch', UPSTREAM_REMOTE, UPSTREAM_BRANCH]);

  const target = `${UPSTREAM_REMOTE}/${UPSTREAM_BRANCH}`;
  const head = git(['rev-parse', '--short', 'HEAD']).trim();
  const incoming = git(['rev-parse', '--short', target]).trim();
  const behind = git(['rev-list', '--count', `HEAD..${target}`]).trim();
  const ahead = git(['rev-list', '--count', `${target}..HEAD`]).trim();
  console.log(`HEAD ${head} vs ${target} ${incoming}: ${behind} behind, ${ahead} ahead`);

  // Read-only merge rehearsal. The first block of stdout lists the paths that
  // conflicted; the rest is auto-merge chatter.
  const rehearsal = mergeTreePreview(target);
  const conflicts: string[] = [];
  for (const line of rehearsal.split('\n').slice(1)) {
    if (line.trim() === '') break;
    conflicts.push(line.trim());
  }

  if (conflicts.length === 0) {
    console.log('no conflicts predicted — the merge should apply cleanly');
  } else {
    console.log(`\n${conflicts.length} file(s) will conflict:`);
    for (const file of conflicts) {
      const stance = CONFLICT_STANCE[file];
      console.log(`  ${file}${stance ? `\n      → ${stance}` : ''}`);
    }
    const unmapped = conflicts.filter((file) => !CONFLICT_STANCE[file]);
    if (unmapped.length > 0) {
      console.log(
        '\nUnmapped conflicts — decide by the 「判断原则」 section of '
        + 'specs/current/personal-edition.md and add the file to CONFLICT_STANCE.',
      );
    }
  }

  if (dryRun || !version) {
    console.log(dryRun ? '\ndry run: nothing changed' : '\npass --version <上游版本> to create the sync branch and merge');
    return;
  }

  const branch = `sync/upstream-${version}`;
  const current = git(['branch', '--show-current']).trim();
  if (current !== BASE_BRANCH) fail(`switch to ${BASE_BRANCH} first (currently on ${current || 'detached HEAD'})`);
  if (gitOrNull(['rev-parse', '--verify', '--quiet', `refs/heads/${branch}`]) !== null) {
    fail(`branch ${branch} already exists; delete it or pick another version`);
  }

  console.log(`\ncreating ${branch} from ${BASE_BRANCH}`);
  git(['switch', '-c', branch]);
  try {
    git(['merge', target, '--no-edit']);
    console.log(`\nmerge committed on ${branch}. Validate, then:`);
    console.log(`  git switch ${BASE_BRANCH} && git merge --ff-only ${branch}`);
    return;
  } catch {
    console.log(`\nmerge stopped with conflicts on ${branch}. Resolve them by the stance table, then:`);
    console.log('  pnpm guard && pnpm typecheck && pnpm --filter @open-design/web exec vitest run');
    console.log(`  git commit && git switch ${BASE_BRANCH} && git merge --ff-only ${branch}`);
  }
}

main();
