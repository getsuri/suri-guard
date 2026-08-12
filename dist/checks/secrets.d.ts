import type { Issue } from '../core/types.js';
export declare function maskSecret(value: string): string;
export declare function detectSecrets(content: string, file: string): Issue[];
