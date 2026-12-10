import { join, resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { formatDisplayPath } from '@/output/format-display-path';

describe('formatDisplayPath', () => {
  const workingDirectory = resolve('workspace');

  it('displays the working directory as a dot', () => {
    expect(
      formatDisplayPath({ workingDirectory, targetPath: workingDirectory }),
    ).toBe('.');
  });

  it('displays a file inside the working directory as a relative path', () => {
    const relativePath = join('src', 'index.ts');
    const targetPath = join(workingDirectory, relativePath);

    expect(formatDisplayPath({ workingDirectory, targetPath })).toBe(
      relativePath,
    );
  });

  it('preserves the original path of a file outside the working directory', () => {
    const targetPath = resolve('workspace-other', 'index.ts');

    expect(formatDisplayPath({ workingDirectory, targetPath })).toBe(
      targetPath,
    );
  });
});
