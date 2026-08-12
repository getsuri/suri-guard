import type { Issue } from '../core/types.js';
type Package = {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
    optionalDependencies?: Record<string, string>;
    scripts?: Record<string, string>;
};
export declare function dependencyIssues(before: Package | null, after: Package, file?: string): Issue[];
export declare function dependenciesChanged(before: Package | null, after: Package): boolean;
export {};
