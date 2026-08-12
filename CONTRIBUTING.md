# Contributing

Thank you for improving Suri Guard. Open an issue before substantial architectural changes. Keep checks deterministic, local, narrowly scoped, and conservative about false positives.

## Development

Requires Node.js 20+.

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

Add unit and integration tests for every new or changed rule. Never commit actual credentials; use clearly fake reserved examples. Contributions are accepted under Apache-2.0 and must follow the Code of Conduct.
