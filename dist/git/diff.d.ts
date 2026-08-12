import type { ChangedFile, FileCategory } from '../core/types.js';
export declare function categorize(path: string): FileCategory;
export declare function changedFiles(cwd: string, stagedOnly: boolean, includeUntracked: boolean): Promise<ChangedFile[]>;
export declare function fileDiff(cwd: string, path: string, staged: boolean): Promise<string>;
