import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, win32 } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { MAX_FILE_SIZE, safeRead } from '../src/utils/files.js';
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

  it.runIf(process.platform === 'win32')('allows valid nested files when the root drive casing differs', async () => {
    const root = await temporaryDirectory();
    await mkdir(join(root, 'src'));
    await writeFile(join(root, 'src', 'valid.ts'), 'export const valid = true;');
    const drive = root.charAt(0);
    const alternateDrive = drive === drive.toUpperCase() ? drive.toLowerCase() : drive.toUpperCase();
    await expect(safeRead(`${alternateDrive}${root.slice(1)}`, 'src/valid.ts')).resolves.toBe('export const valid = true;');
  });

  it('rejects a sibling file in safeRead', async () => {
    const base = await temporaryDirectory();
    const root = join(base, 'repo');
    await mkdir(root);
    await writeFile(join(base, 'sibling.txt'), 'private');
    await expect(safeRead(root, '../sibling.txt')).resolves.toBeNull();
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

  it('continues to reject binary and oversized files', async () => {
    const root = await temporaryDirectory();
    await writeFile(join(root, 'binary.dat'), Buffer.from([0, 1, 2, 3]));
    await writeFile(join(root, 'oversized.txt'), Buffer.alloc(MAX_FILE_SIZE + 1, 65));
    await expect(safeRead(root, 'binary.dat')).resolves.toBeNull();
    await expect(safeRead(root, 'oversized.txt')).resolves.toBeNull();
  });
});
