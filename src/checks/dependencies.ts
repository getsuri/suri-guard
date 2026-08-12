import type { Issue } from '../core/types.js';
type Package = { dependencies?: Record<string,string>; devDependencies?: Record<string,string>; optionalDependencies?: Record<string,string>; scripts?: Record<string,string> };
export function dependencyIssues(before: Package | null, after: Package, file = 'package.json'): Issue[] {
  const issues: Issue[] = []; const oldDeps = { ...before?.dependencies, ...before?.devDependencies, ...before?.optionalDependencies }; const newDeps = { ...after.dependencies, ...after.devDependencies, ...after.optionalDependencies };
  for (const name of Object.keys(newDeps).sort()) if (!(name in oldDeps)) issues.push({ check: 'dependencies', severity: 'low', file, message: `New dependency added: ${name}` });
  for (const script of ['preinstall', 'install', 'postinstall', 'prepare']) if (after.scripts?.[script] && after.scripts[script] !== before?.scripts?.[script]) issues.push({ check: 'dependencies', severity: 'medium', file, message: `Lifecycle script requires review: ${script}` });
  return issues;
}
export function dependenciesChanged(before: Package | null, after: Package): boolean {
  const pick = (p: Package | null) => JSON.stringify({ dependencies: p?.dependencies ?? {}, devDependencies: p?.devDependencies ?? {}, optionalDependencies: p?.optionalDependencies ?? {} });
  return pick(before) !== pick(after);
}
