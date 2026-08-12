import path from 'node:path';

type PathOperations = Pick<typeof path, 'isAbsolute' | 'relative' | 'sep'>;

export function isPathInside(
  root: string,
  candidate: string,
  operations: PathOperations = path,
): boolean {
  const relativePath = operations.relative(root, candidate);
  return (
    relativePath === '' ||
    (relativePath !== '..' &&
      !relativePath.startsWith(`..${operations.sep}`) &&
      !operations.isAbsolute(relativePath))
  );
}
