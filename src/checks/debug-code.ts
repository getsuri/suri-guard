import type { Issue } from '../core/types.js';
export function detectDebugCode(content: string, file: string): Issue[] {
  const test = /(^|\/)(?:tests?|examples?|__tests__)(\/|$)|\.(?:test|spec)\./i.test(file);
  const patterns = /\b(?:console\.(?:log|debug)|debugger\b|breakpoint\s*\(|print\s*\()/;
  return content.split(/\r?\n/).flatMap((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.startsWith('*')) return [];
    return patterns.test(line) ? [{ check: 'debug-code', severity: test ? 'info' : 'low', file, line: index + 1, message: 'Possible debug code left in source' } satisfies Issue] : [];
  });
}
