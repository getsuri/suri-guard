import { VERSION } from '../version.js';
const labels = { safe_to_merge: 'SAFE TO MERGE', review_recommended: 'REVIEW RECOMMENDED', review_required: 'REVIEW REQUIRED', block: 'BLOCK / HIGH RISK' };
const icons = { info: 'â€¢', low: 'âš ', medium: 'âš ', high: 'âœ—', critical: 'âœ—' };
export function consoleReport(result, tty = false) {
    const lines = [`Suri Guard v${VERSION}`, 'Repository quality & safety check', '', `Repository: ${result.repository.path}`, `Branch: ${result.repository.branch}`, `Changed files: ${result.changedFiles.length}`, ''];
    if (result.issues.length === 0)
        lines.push('âœ“ No issues detected');
    for (const issue of result.issues) {
        lines.push(`${icons[issue.severity]} ${issue.severity.toUpperCase()} ${issue.check}: ${issue.message}`);
        if (issue.file)
            lines.push(`  ${issue.file}${issue.line ? `:${issue.line}` : ''}`);
        if (issue.evidence)
            lines.push(`  ${issue.evidence}`);
    }
    lines.push('', `Risk score   ${result.score} / 100`, `Result       ${labels[result.result]}`, '', `${result.issues.length} issue${result.issues.length === 1 ? '' : 's'} found`);
    void tty;
    return lines.join('\n');
}
