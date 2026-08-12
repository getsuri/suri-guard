import { git } from './git.js';
import type { ChangedFile, FileCategory } from '../core/types.js';
export function categorize(path: string): FileCategory {
  const p = path.toLowerCase();
  if (/(^|\/)(__tests__|tests?|spec)(\/|$)|\.(test|spec)\.[^.]+$/.test(p)) return 'test';
  if (/^(readme|changelog|contributing|security|code_of_conduct)|(^|\/)docs?\//.test(p)) return 'documentation';
  if (/(package\.json|package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$/.test(p)) return 'dependency';
  if (/\.(ts|tsx|js|jsx|mjs|cjs|py|go|rs|java|rb|php|cs|cpp|c|h)$/.test(p)) return 'source';
  if (/\.(png|jpe?g|gif|svg|webp|ico)$/.test(p)) return 'asset';
  if (/\.(exe|dll|apk|aab|zip|gz|pdf)$/.test(p)) return 'binary';
  if (/(^|\/)(dist|build|coverage)\//.test(p)) return 'generated';
  if (/(^|\/)(\.github|\.suriguard\.json|tsconfig.*|eslint.*|\.gitignore)/.test(p)) return 'config';
  return 'unknown';
}
function parseZ(data: string, staged: boolean): ChangedFile[] {
  const parts = data.split('\0').filter(Boolean); const files: ChangedFile[] = [];
  for (let i = 0; i < parts.length; i++) {
    const entry = parts[i]!; const status = entry.slice(0, 2); let path = entry.slice(3);
    if (/^[RC]/.test(status) && parts[i + 1]) path = parts[++i]!;
    files.push({ path: path.replaceAll('\\', '/'), staged, status, category: categorize(path) });
  }
  return files;
}
export async function changedFiles(cwd: string, stagedOnly: boolean, includeUntracked: boolean): Promise<ChangedFile[]> {
  const raw = await git(cwd, ['status', '--porcelain=v1', '-z', '--untracked-files=' + (includeUntracked ? 'all' : 'normal')]);
  const all = parseZ(raw, false).filter((f) => includeUntracked || !f.status.includes('?'));
  for (const file of all) file.staged = file.status[0] !== ' ' && file.status[0] !== '?';
  return stagedOnly ? all.filter((f) => f.staged) : all;
}
export async function fileDiff(cwd: string, path: string, staged: boolean): Promise<string> {
  return git(cwd, ['diff', '--no-ext-diff', '--unified=0', ...(staged ? ['--cached'] : []), '--', path]);
}
