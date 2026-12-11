import { describe, expect, it } from 'vitest';

import {
  canAutoRenameProjectFromPrompt,
  summarizeProjectNameFromPrompt,
} from '../../src/utils/projectName';

describe('summarizeProjectNameFromPrompt', () => {
  it('summarizes Chinese first prompts into concise project names', () => {
    expect(
      summarizeProjectNameFromPrompt('先实现一下根据项目中的第一个prompt总结项目名称，并自动更改项目名称'),
    ).toBe('自动项目命名');
  });

  it('drops common English request prefixes', () => {
    expect(
      summarizeProjectNameFromPrompt('Please build a settings page for managing desktop pets'),
    ).toBe('Settings Page Managing Desktop Pets');
  });

  it('summarizes turn-this-into prompts by the requested artifact', () => {
    expect(
      summarizeProjectNameFromPrompt(
        'Turn this into an infographic: "5 habits of effective code reviewers — read the PR description first, review tests before implementation"',
      ),
    ).toBe('Infographic 5 Habits Effective Code Reviewers');
  });

  it('ignores code blocks and links before naming', () => {
    expect(
      summarizeProjectNameFromPrompt('Create a dashboard for https://example.com\n```ts\nconst x = 1\n```'),
    ).toBe('Dashboard');
  });

  it('only allows first-prompt renaming for generated project names', () => {
    expect(
      canAutoRenameProjectFromPrompt({
        name: 'Prototype',
        metadata: { kind: 'prototype', nameSource: 'generated' },
      }),
    ).toBe(true);
    expect(
      canAutoRenameProjectFromPrompt({
        name: 'Imported Client Folder',
        metadata: { kind: 'prototype', nameSource: 'user' },
      }),
    ).toBe(false);
    expect(
      canAutoRenameProjectFromPrompt(
        {
          name: 'Turn this into an infographic: "5 habits of',
          metadata: { kind: 'prototype', nameSource: 'prompt' },
        },
        'Turn this into an infographic: "5 habits of effective code reviewers"',
      ),
    ).toBe(true);
    expect(
      canAutoRenameProjectFromPrompt(
        {
          name: 'Infographic 5 Habits Effective Code Reviewers',
          metadata: { kind: 'prototype', nameSource: 'prompt' },
        },
        'Turn this into an infographic: "5 habits of effective code reviewers"',
      ),
    ).toBe(true);
    expect(
      canAutoRenameProjectFromPrompt(
        {
          name: 'Design Router',
          metadata: { kind: 'prototype', nameSource: 'prompt' },
        },
        'Turn this into an infographic: "5 habits of effective code reviewers"',
      ),
    ).toBe(false);
    expect(canAutoRenameProjectFromPrompt({ name: 'Project', metadata: undefined })).toBe(false);
  });

  it('treats a name that is exactly the machine summary as machine-written', () => {
    // Folder-created projects used to record their auto-filled folder name as
    // `nameSource: 'user'`, which locked them to a truncated prompt forever.
    // Matching the summarizer's own output is the honest test: no user types
    // that exact string.
    expect(
      canAutoRenameProjectFromPrompt(
        {
          name: '把现有演示文稿打磨成适合董事会汇报的',
          metadata: { kind: 'deck', nameSource: 'user' },
        },
        '把现有演示文稿打磨成适合董事会汇报的，输出 14 页',
      ),
    ).toBe(true);
    expect(
      canAutoRenameProjectFromPrompt(
        {
          name: '董事会汇报材料',
          metadata: { kind: 'deck', nameSource: 'user' },
        },
        '把现有演示文稿打磨成适合董事会汇报的，输出 14 页',
      ),
    ).toBe(false);
  });
});
