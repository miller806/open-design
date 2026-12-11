/**
 * Per-project mark tints.
 *
 * A project row used to show the first character of its own name in a grey
 * chip, directly beside that name — 「把」 sitting next to 「把现有演示文稿…」.
 * The glyph carried no information the row did not already show, and every
 * project looked the same. The row now shows the folder mark from
 * `WorkspaceMark`, tinted from this list: one glyph for "project", one hue per
 * project, so rows are told apart at a glance without repeating their name.
 *
 * The hues are the mark family's own pairs, reused rather than extended. The
 * assignment is a hash of the project id, not a user choice: it stays stable
 * across reloads and across the collapsed/expanded rail, and it never has to be
 * stored, migrated, or kept in sync with a rename.
 */
export interface ProjectTint {
  deep: string;
  light: string;
}

const PROJECT_TINTS: readonly ProjectTint[] = [
  { deep: '#2F5FA8', light: '#8FB6EC' }, // blue
  { deep: '#9A6A19', light: '#F0CF95' }, // amber
  { deep: '#6C4A93', light: '#D3BCE6' }, // violet
  { deep: '#2C6B55', light: '#A6D6C2' }, // teal
  { deep: '#93506D', light: '#EFC4D4' }, // rose
  { deep: '#4C5C74', light: '#C3CCDB' }, // slate
];

export function projectTint(projectId: string): ProjectTint {
  let hash = 0;
  for (let i = 0; i < projectId.length; i += 1) {
    hash = (hash * 31 + projectId.charCodeAt(i)) | 0;
  }
  const index = Math.abs(hash) % PROJECT_TINTS.length;
  return PROJECT_TINTS[index] ?? PROJECT_TINTS[0]!;
}
