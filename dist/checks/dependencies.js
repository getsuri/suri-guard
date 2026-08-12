export function dependencyIssues(before, after, file = 'package.json') {
    const issues = [];
    const oldDeps = { ...before?.dependencies, ...before?.devDependencies, ...before?.optionalDependencies };
    const newDeps = { ...after.dependencies, ...after.devDependencies, ...after.optionalDependencies };
    for (const name of Object.keys(newDeps).sort())
        if (!(name in oldDeps))
            issues.push({ check: 'dependencies', severity: 'low', file, message: `New dependency added: ${name}` });
    for (const script of ['preinstall', 'install', 'postinstall', 'prepare'])
        if (after.scripts?.[script] && after.scripts[script] !== before?.scripts?.[script])
            issues.push({ check: 'dependencies', severity: 'medium', file, message: `Lifecycle script requires review: ${script}` });
    return issues;
}
export function dependenciesChanged(before, after) {
    const pick = (p) => JSON.stringify({ dependencies: p?.dependencies ?? {}, devDependencies: p?.devDependencies ?? {}, optionalDependencies: p?.optionalDependencies ?? {} });
    return pick(before) !== pick(after);
}
