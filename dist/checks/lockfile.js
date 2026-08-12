export function checkLockfile(files, dependencyChanged) {
    if (!dependencyChanged)
        return [];
    return files.some((f) => /(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$/.test(f.path)) ? [] : [{ check: 'lockfile', severity: 'medium', file: 'package.json', message: 'Dependency configuration changed but lockfile was not updated.' }];
}
