import { lstat, readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isPathInside } from './paths.js';
export const MAX_FILE_SIZE = 1024 * 1024;
export async function safeRead(root, relativePath) {
    const target = resolve(root, relativePath);
    if (!isPathInside(root, target))
        return null;
    try {
        const stat = await lstat(target);
        if (!stat.isFile() || stat.isSymbolicLink() || stat.size > MAX_FILE_SIZE)
            return null;
        const actual = await realpath(target);
        if (!isPathInside(root, actual))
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
