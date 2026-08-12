import { scanRepository } from '../../core/scanner.js';
import { consoleReport } from '../../reporters/console.js';
import { jsonReport } from '../../reporters/json.js';
export async function scanCommand(args) {
    const known = new Set(['--json', '--staged', '--all']);
    const unknown = args.find((a) => a.startsWith('-') && !known.has(a));
    if (unknown)
        throw new Error(`Unknown option: ${unknown}`);
    if (args.includes('--staged') && args.includes('--all'))
        throw new Error('--staged and --all cannot be used together');
    const result = await scanRepository({ cwd: process.cwd(), stagedOnly: args.includes('--staged'), all: args.includes('--all') });
    process.stdout.write((args.includes('--json') ? jsonReport(result) : consoleReport(result, process.stdout.isTTY)) + '\n');
    return result.result === 'safe_to_merge' ? 0 : result.result === 'block' ? 2 : 1;
}
