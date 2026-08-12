import type { Issue } from '../core/types.js';
const rules: Array<[RegExp, Issue['severity'], string]> = [
  [/(^|\/)\.env(?:\..+)?$/i, 'high', 'Environment file should not be committed'],
  [/(^|\/)(?:id_rsa|id_ed25519|.*\.(?:pem|key|p12|pfx))$/i, 'high', 'Private key or certificate file should be reviewed'],
  [/\.(?:apk|aab|exe|msi|iso|zip|tar|tar\.gz)$/i, 'medium', 'Binary or archive file should be reviewed'],
  [/\.(?:sqlite|db|dmp)$/i, 'medium', 'Database or dump file should be reviewed'],
  [/\.log$/i, 'low', 'Log file should be reviewed']
];
export function detectDangerousFile(file: string): Issue | null {
  for (const [pattern, severity, message] of rules) if (pattern.test(file)) return { check: 'dangerous-files', severity, file, message };
  return null;
}
