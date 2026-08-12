import { access } from 'node:fs/promises';
import { join } from 'node:path';
export async function repositoryHealth(root) {
    const required = [['README.md', 'medium'], ['LICENSE', 'medium'], ['.gitignore', 'low'], ['SECURITY.md', 'low'], ['CONTRIBUTING.md', 'low']];
    const issues = [];
    for (const [file, severity] of required)
        try {
            await access(join(root, file));
        }
        catch {
            issues.push({ check: 'repository-health', severity, file, message: `${file} is missing` });
        }
    return issues;
}
