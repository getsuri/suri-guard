import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const metadata = require('../package.json');
if (typeof metadata.version !== 'string' || metadata.version.length === 0) {
    throw new Error('Invalid package metadata: version is missing');
}
export const VERSION = metadata.version;
