import type { ChangedFile, Issue } from '../core/types.js';
export declare function checkTests(root: string, files: ChangedFile[]): Promise<Issue[]>;
