import type { ScanResult } from '../core/types.js';
const labels = { safe_to_merge:'SAFE TO MERGE', review_recommended:'REVIEW RECOMMENDED', review_required:'REVIEW REQUIRED', block:'BLOCK / HIGH RISK' } as const;
const icons = { info:'•', low:'⚠', medium:'⚠', high:'✗', critical:'✗' } as const;
export function consoleReport(result: ScanResult, tty = false): string {
  const lines = ['Suri Guard v0.1.0','Repository quality & safety check','',`Repository: ${result.repository.path}`,`Branch: ${result.repository.branch}`,`Changed files: ${result.changedFiles.length}`,''];
  if (result.issues.length === 0) lines.push('✓ No issues detected');
  for (const issue of result.issues) { lines.push(`${icons[issue.severity]} ${issue.severity.toUpperCase()} ${issue.check}: ${issue.message}`); if (issue.file) lines.push(`  ${issue.file}${issue.line ? `:${issue.line}` : ''}`); if (issue.evidence) lines.push(`  ${issue.evidence}`); }
  lines.push('',`Risk score   ${result.score} / 100`,`Result       ${labels[result.result]}`,'',`${result.issues.length} issue${result.issues.length === 1 ? '' : 's'} found`);
  void tty; return lines.join('\n');
}
