#!/usr/bin/env node
import { scanCommand } from './commands/scan.js';
const help = `Suri Guard v0.1.0\n\nUsage:\n  suri-guard [scan] [--json] [--staged | --all]\n  suri-guard --help\n  suri-guard --version\n\nExit codes: 0 safe, 1 review, 2 block, 3 error`;
async function main(): Promise<number> { const args = process.argv.slice(2); if (args.includes('--help') || args[0] === 'help') { console.log(help); return 0; } if (args.includes('--version')) { console.log('0.1.0'); return 0; } if (args[0] === 'scan') args.shift(); return scanCommand(args); }
main().then((code) => { process.exitCode = code; }).catch((error: unknown) => { console.error(`Suri Guard error: ${error instanceof Error ? error.message : String(error)}`); process.exitCode = 3; });
