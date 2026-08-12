import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
export async function git(cwd: string, args: string[]): Promise<string> {
  try { return (await run('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 10 * 1024 * 1024 })).stdout; }
  catch (error) { throw new Error(`Git command failed: ${(error as Error).message}`); }
}
export async function gitRoot(cwd: string): Promise<string> { return (await git(cwd, ['rev-parse', '--show-toplevel'])).trim(); }
export async function gitBranch(cwd: string): Promise<string> { return (await git(cwd, ['branch', '--show-current'])).trim() || 'HEAD'; }
