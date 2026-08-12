import { VERSION } from '../version.js';

export function versionText(): string {
  return VERSION;
}

export function helpText(): string {
  return `Suri Guard v${VERSION}\n\nUsage:\n  suri-guard [scan] [--json] [--staged | --all]\n  suri-guard --help\n  suri-guard --version\n\nExit codes: 0 safe, 1 review, 2 block, 3 error`;
}
