import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, win32 } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { safeRead } from '../src/utils/files.js';
import { isPathInside } from '../src/utils/paths.js';

const roots: string[] = [];

async function temporaryDirectory(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), 'suri-guard-paths-'));
  roots.push(root);
  return root;
}

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

describe('path containment', () => {
  it('handles Windows drive paths and casing', () => {
    expect(isPathInside('C:\\Work\\Repo', 'c:\\work\\repo\\src\\index.ts', win32)).toBe(true);
  });

  it('rejects a sibling with the same path prefix', () => {
    expect(isPathInside(resolve('repo'), resolve('repo-sibling'))).toBe(false);
  });

  it('rejects parent traversal', () => {
    const root = resolve('repo');
    expect(isPathInside(root, resolve(root, '..', 'outside.txt'))).toBe(false);
  });

  it('allows valid nested files', async () => {
    const root = await temporaryDirectory();
    await mkdir(join(root, 'src'));
    await writeFile(join(root, 'src', 'index.ts'), 'export {};');
    await expect(safeRead(root, 'src/index.ts')).resolves.toBe('export {};');
  });

  it('rejects lexical traversal in safeRead', async () => {
    const base = await temporaryDirectory();
    const root = join(base, 'repo');
    await mkdir(root);
    await writeFile(join(base, 'outside.txt'), 'private');
    await expect(safeRead(root, '../outside.txt')).resolves.toBeNull();
  });

  it('rejects files reached through an escaping symlink', async () => {
    const base = await temporaryDirectory();
    const root = join(base, 'repo');
    const outside = join(base, 'outside');
    await mkdir(root);
    await mkdir(outside);
    await writeFile(join(outside, 'secret.txt'), 'private');
    await symlink(outside, join(root, 'escape'), process.platform === 'win32' ? 'junction' : 'dir');
    await expect(safeRead(root, 'escape/secret.txt')).resolves.toBeNull();
  });
});
