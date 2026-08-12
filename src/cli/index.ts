#!/usr/bin/env node
import { scanCommand } from './commands/scan.js';
import { helpText, versionText } from './output.js';
async function main(): Promise<number> { const args = process.argv.slice(2); if (args.includes('--help') || args[0] === 'help') { console.log(helpText()); return 0; } if (args.includes('--version')) { console.log(versionText()); return 0; } if (args[0] === 'scan') args.shift(); return scanCommand(args); }
main().then((code) => { process.exitCode = code; }).catch((error: unknown) => { console.error(`Suri Guard error: ${error instanceof Error ? error.message : String(error)}`); process.exitCode = 3; });
