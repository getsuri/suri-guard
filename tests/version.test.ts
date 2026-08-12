import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { helpText, versionText } from '../src/cli/output.js';
import { VERSION } from '../src/version.js';

const require = createRequire(import.meta.url);
const packageMetadata = require('../package.json') as { version: string };

describe('CLI version', () => {
  it('matches package.json', () => {
    expect(VERSION).toBe(packageMetadata.version);
    expect(versionText()).toBe(packageMetadata.version);
    expect(helpText()).toContain(`Suri Guard v${packageMetadata.version}`);
  });
});
