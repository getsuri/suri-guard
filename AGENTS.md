# AI Agent Guide

## Architecture

`src/core` orchestrates scans and owns public types and scoring. `src/checks` contains independent deterministic rules. `src/git` is the only Git adapter. `src/reporters` must not perform scanning. `src/cli` is a thin adapter over `scanRepository`.

## Conventions

- Use strict TypeScript and avoid `any`.
- Preserve backward compatibility of the exported API and JSON shape.
- Keep runtime dependencies at zero unless a compelling audited need exists.
- Add unit and integration tests for every rule.
- Prefer false negatives over noisy or misleading false positives.

## Commands

Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before completion.

## Security constraints

Every rule must be deterministic and bounded. Never add telemetry, analytics, hidden network requests, paid APIs, AI APIs, or required API keys. Do not print unmasked secrets. Prevent command injection, traversal, symlink escape, unbounded regex work, binary scanning, and huge-file reads. Scan only inside the resolved Git root.
