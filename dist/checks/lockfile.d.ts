import type { ChangedFile, Issue } from '../core/types.js';
export declare function checkLockfile(files: ChangedFile[], dependencyChanged: boolean): Issue[];
