<p align="center">
  <img src="assets/suri-guard.png" alt="Suri Guard mascot" width="720">
</p>

<h1 align="center">Suri Guard</h1>

<p align="center">
  Open-source quality &amp; safety guard for AI-generated code.
</p>

<p align="center">
  <a href="https://github.com/getsuri/suri-guard/actions/workflows/ci.yml"><img src="https://github.com/getsuri/suri-guard/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/suri-guard"><img src="https://img.shields.io/npm/v/suri-guard" alt="npm version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="Apache-2.0 license"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/node-%3E%3D20-brightgreen" alt="Node.js 20 or newer"></a>
  <a href="https://github.com/getsuri/suri-guard/releases"><img src="https://img.shields.io/github/v/release/getsuri/suri-guard" alt="GitHub release"></a>
</p>

> Runs locally. No source code upload. No AI API required. No telemetry.

## Why Suri Guard

AI coding tools make development faster, but generated or edited changes still deserve a consistent pre-commit and pull-request review. Suri Guard provides transparent, deterministic heuristics for common repository safety and quality mistakes. It supplements—not replacesâ€”professional security review, testing, or human judgment.

## Installation

No installation is required:

```bash
npx suri-guard
```

Or install globally:

```bash
npm install -g suri-guard
suri-guard scan
```

## Quick Start

Run `suri-guard scan` for tracked changes, `suri-guard scan --staged` for the index, `suri-guard scan --all` to include untracked files, or add `--json` for stable CI output.

## Example Output

```text
Suri Guard v0.1.0
Repository quality & safety check

Changed files: 4
⚠ MEDIUM tests: Source code changed but no related tests were modified.

Risk score   15 / 100
Result       SAFE TO MERGE
```

Exit codes are `0` (safe), `1` (review), `2` (block/high risk), and `3` (execution or configuration error).

## What It Checks

- Likely secrets, private keys, credentialed URLs, tokens, and `.env` files, with masked evidence
- Dangerous binaries, archives, database files, dumps, and logs
- Source/test change consistency and common forgotten debug statements
- New Node.js dependencies, lifecycle scripts, and missing lockfile updates
- Documentation heuristics and basic open-source repository health

Files larger than 1 MiB, binary files, symlinks, generated directories, and paths outside the repository are not content-scanned.

## Risk Scoring

Findings add deterministic weights: info 0, low 5, medium 15, high 35, and critical 60, capped at 100. Scores map to safe (0–19), review recommended (20–49), review required (50–74), and block (75–100). A critical finding blocks directly.

## Configuration

Optional `.suriguard.json`:

```json
{
  "ignore": ["examples/**", "fixtures/**"],
  "rules": { "debug-code": "warning", "docs": "off" },
  "riskThreshold": 50
}
```

Configuration is not required. Rule levels are `off`, `info`, `warning`, and `error`.

## CI / GitHub Actions

```yaml
name: Suri Guard

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  guard:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: getsuri/suri-guard@v0.1.0
```

The repository includes a composite action. Before the npm package exists, consumers should pin a reviewed commit and adapt the action to run the built CLI.

## Privacy

All analysis runs on the local machine. Suri Guard makes no network calls during scans, uploads no source code, requests no API key, and collects no analytics or telemetry.

## Supported Environments

Node.js 20 or newer on Windows, macOS, and Linux, inside a Git repository.

## Roadmap

- v0.2: Python ecosystem checks
- v0.3: GitHub pull-request annotations
- v0.4: Rule plugins
- v0.5: Optional local/AI-assisted semantic review
- v1.0: Stable policy engine

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). New rules must be deterministic, tested, documented, and designed to minimize false positives.

## Security

See [SECURITY.md](SECURITY.md). Do not include real secrets in public reports.

## License

Apache License 2.0.

---

Part of the [GetSuri](https://getsuri.net) open-source ecosystem. Project website: [getsuri.net/suriguard](https://getsuri.net/suriguard) (coming soon).


