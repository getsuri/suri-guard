import { access } from 'node:fs/promises'; import { join } from 'node:path'; import type { ChangedFile, Issue } from '../core/types.js';
export async function checkTests(root: string, files: ChangedFile[]): Promise<Issue[]> {
  if (!files.some((f) => f.category === 'source') || files.some((f) => f.category === 'test')) return [];
  let framework = false;
  for (const name of ['test', 'tests', '__tests__', 'spec']) { try { await access(join(root, name)); framework = true; break; } catch { /* absent */ } }
  return [{ check: 'tests', severity: framework ? 'medium' : 'low', message: framework ? 'Source code changed but no related tests were modified.' : 'Source changed; no test framework was detected.' }];
}
