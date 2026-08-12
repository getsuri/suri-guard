import path from 'node:path';
type PathOperations = Pick<typeof path, 'isAbsolute' | 'relative' | 'sep'>;
export declare function isPathInside(root: string, candidate: string, operations?: PathOperations): boolean;
export {};
