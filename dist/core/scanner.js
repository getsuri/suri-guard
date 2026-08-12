import { realpath } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { changedFiles } from '../git/diff.js';
import { git, gitBranch, gitRoot } from '../git/git.js';
import { safeRead } from '../utils/files.js';
import { detectSecrets } from '../checks/secrets.js';
import { detectDangerousFile } from '../checks/dangerous-files.js';
import { detectDebugCode } from '../checks/debug-code.js';
import { checkTests } from '../checks/tests.js';
import { checkDocs } from '../checks/docs.js';
import { repositoryHealth } from '../checks/repository-health.js';
import { dependencyIssues, dependenciesChanged } from '../checks/dependencies.js';
import { checkLockfile } from '../checks/lockfile.js';
import { calculateRisk, resultForScore } from './risk-score.js';
import { loadConfig } from './config.js';
import { isPathInside } from '../utils/paths.js';
import { VERSION } from '../version.js';
function ignored(path, patterns) { return patterns.some((p) => { const escaped = p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replaceAll('**', '.*').replaceAll('*', '[^/]*'); return new RegExp(`^${escaped}$`).test(path); }); }
function applyRules(issues, rules) {
    const levels = { info: 'info', warning: 'medium', error: 'high' };
    return issues.flatMap((issue) => rules[issue.check] === 'off' ? [] : [{ ...issue, severity: levels[rules[issue.check] ?? ''] ?? issue.severity }]);
}
async function packageBefore(root) { try {
    return JSON.parse(await git(root, ['show', 'HEAD:package.json']));
}
catch {
    return null;
} }
export async function scanRepository(options) {
    const detectedRoot = resolve(await gitRoot(options.cwd));
    const [root, requested] = await Promise.all([realpath(detectedRoot), realpath(resolve(options.cwd))]);
    if (!isPathInside(root, requested))
        throw new Error('Working directory is outside the repository root');
    const config = await loadConfig(root);
    const files = (await changedFiles(root, options.stagedOnly ?? false, options.all ?? false)).filter((f) => !ignored(f.path, config.ignore));
    let issues = [];
    for (const file of files) {
        const dangerous = detectDangerousFile(file.path);
        if (dangerous)
            issues.push(dangerous);
        if (!['binary', 'asset', 'generated'].includes(file.category)) {
            const content = await safeRead(root, file.path);
            if (content !== null) {
                issues.push(...detectSecrets(content, file.path));
                if (file.category === 'source')
                    issues.push(...detectDebugCode(content, file.path));
            }
        }
    }
    issues.push(...await checkTests(root, files), ...checkDocs(files), ...await repositoryHealth(root));
    const packageFile = files.find((f) => basename(f.path) === 'package.json');
    if (packageFile) {
        const content = await safeRead(root, packageFile.path);
        if (content) {
            try {
                const after = JSON.parse(content);
                const before = await packageBefore(root);
                const changed = dependenciesChanged(before, after);
                issues.push(...dependencyIssues(before, after, packageFile.path), ...checkLockfile(files, changed));
            }
            catch {
                issues.push({ check: 'dependencies', severity: 'high', file: packageFile.path, message: 'package.json is not valid JSON' });
            }
        }
    }
    issues = applyRules(issues, config.rules).sort((a, b) => (a.file ?? '').localeCompare(b.file ?? '') || (a.line ?? 0) - (b.line ?? 0) || a.check.localeCompare(b.check));
    const score = calculateRisk(issues);
    return { version: VERSION, repository: { path: root, branch: await gitBranch(root) }, score, result: resultForScore(score, issues), issues, changedFiles: files };
}
