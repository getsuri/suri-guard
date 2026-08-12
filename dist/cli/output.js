import { VERSION } from '../version.js';
export function versionText() {
    return VERSION;
}
export function helpText() {
    return `Suri Guard v${VERSION}\n\nUsage:\n  suri-guard [scan] [--json] [--staged | --all]\n  suri-guard --help\n  suri-guard --version\n\nExit codes: 0 safe, 1 review, 2 block, 3 error`;
}
