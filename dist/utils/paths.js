import path from 'node:path';
export function isPathInside(root, candidate, operations = path) {
    const relativePath = operations.relative(root, candidate);
    return (relativePath === '' ||
        (relativePath !== '..' &&
            !relativePath.startsWith(`..${operations.sep}`) &&
            !operations.isAbsolute(relativePath)));
}
