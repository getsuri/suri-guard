import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
export async function git(cwd, args) {
    try {
        return (await run('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 10 * 1024 * 1024 })).stdout;
    }
    catch (error) {
        throw new Error(`Git command failed: ${error.message}`);
    }
}
export async function gitRoot(cwd) { return (await git(cwd, ['rev-parse', '--show-toplevel'])).trim(); }
export async function gitBranch(cwd) { return (await git(cwd, ['branch', '--show-current'])).trim() || 'HEAD'; }
