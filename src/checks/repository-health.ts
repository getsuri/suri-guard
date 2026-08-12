import { access } from 'node:fs/promises'; import { join } from 'node:path'; import type { Issue } from '../core/types.js';
export async function repositoryHealth(root: string): Promise<Issue[]> {
  const required: Array<[string, Issue['severity']]> = [['README.md','medium'],['LICENSE','medium'],['.gitignore','low'],['SECURITY.md','low'],['CONTRIBUTING.md','low']]; const issues: Issue[] = [];
  for (const [file,severity] of required) try { await access(join(root,file)); } catch { issues.push({ check:'repository-health',severity,file,message:`${file} is missing` }); }
  return issues;
}
