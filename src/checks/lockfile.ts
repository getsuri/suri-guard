import type { ChangedFile, Issue } from '../core/types.js';
export function checkLockfile(files: ChangedFile[], dependencyChanged: boolean): Issue[] {
  if (!dependencyChanged) return [];
  return files.some((f) => /(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$/.test(f.path)) ? [] : [{ check: 'lockfile', severity: 'medium', file: 'package.json', message: 'Dependency configuration changed but lockfile was not updated.' }];
}
