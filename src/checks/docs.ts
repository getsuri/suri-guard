import type { ChangedFile, Issue } from '../core/types.js';
export function checkDocs(files: ChangedFile[]): Issue[] {
  const publicChange = files.some((f) => /(^|\/)(cli|config|public|api)(\/|\.|$)/i.test(f.path));
  return publicChange && !files.some((f) => f.category === 'documentation') ? [{ check: 'docs', severity: 'low', message: 'Public-facing behavior changed; documentation may need review.' }] : [];
}
