import type { Issue } from '../core/types.js';
const placeholders = /^(?:your[-_ ]?|example[-_ ]?|test[-_ ]?|sample[-_ ]?|dummy[-_ ]?|changeme|replace[-_ ]?me|xxx)/i;
const patterns: Array<{ name: string; re: RegExp; severity: Issue['severity'] }> = [
  { name: 'Private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g, severity: 'critical' },
  { name: 'AWS access key', re: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g, severity: 'high' },
  { name: 'GitHub token', re: /\b(?:gh[pousr]_[A-Za-z0-9]{30,255}|github_pat_[A-Za-z0-9_]{40,255})\b/g, severity: 'high' },
  { name: 'OpenAI-style key', re: /\bsk-[A-Za-z0-9_-]{20,200}\b/g, severity: 'high' },
  { name: 'Bearer token', re: /\bBearer\s+([A-Za-z0-9._~+/-]{20,500})/gi, severity: 'high' },
  { name: 'Credentialed database URL', re: /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?):\/\/[^\s:/]{1,128}:[^\s@]{4,256}@[^\s]+/gi, severity: 'high' },
  { name: 'Possible secret assignment', re: /\b(?:api[_-]?key|secret(?:[_-]?key)?|jwt[_-]?secret|password)\b\s*[:=]\s*["']([^"'\r\n]{8,500})["']/gi, severity: 'high' }
];
export function maskSecret(value: string): string {
  if (value.length <= 8) return '****';
  return `${value.slice(0, 3)}****${value.slice(-4)}`;
}
export function detectSecrets(content: string, file: string): Issue[] {
  const issues: Issue[] = [];
  for (const { name, re, severity } of patterns) {
    re.lastIndex = 0; let match: RegExpExecArray | null;
    while ((match = re.exec(content)) !== null) {
      const candidate = match[1] ?? match[0];
      if (!placeholders.test(candidate.trim()) && !/process\.env|import\.meta\.env/i.test(candidate)) {
        issues.push({ check: 'secrets', severity, file, line: content.slice(0, match.index).split('\n').length, message: `${name} detected`, evidence: maskSecret(candidate) });
      }
      if (match[0].length === 0) re.lastIndex++;
    }
  }
  return issues;
}
