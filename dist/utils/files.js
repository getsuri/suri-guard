import { lstat, readFile, realpath } from 'node:fs/promises';
import { isAbsolute, relative, resolve } from 'node:path';
export const MAX_FILE_SIZE = 1024 * 1024;
export async function safeRead(root, relativePath) {
    const target = resolve(root, relativePath);
    const rel = relative(root, target);
    if (rel.startsWith('..') || isAbsolute(rel))
        return null;
    try {
        const stat = await lstat(target);
        if (!stat.isFile() || stat.isSymbolicLink() || stat.size > MAX_FILE_SIZE)
            return null;
        const actual = await realpath(target);
        const actualRel = relative(root, actual);
        if (actualRel.startsWith('..') || isAbsolute(actualRel))
            return null;
        const data = await readFile(actual);
        if (data.subarray(0, 8000).includes(0))
            return null;
        return data.toString('utf8');
    }
    catch {
        return null;
    }
}
