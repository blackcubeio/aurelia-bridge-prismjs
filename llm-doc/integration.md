# aurelia-bridge-prismjs — Integration

## Split

- Package: the `blak-prismjs` attribute, the twelve Prism languages it loads, the copy to the clipboard. No CSS, no
  feedback, no class.
- PHP (`blackcube/bleet`): renders the host and its attribute (`Bleet::prismjs('php')`); the view writes the targets.
- Application: registers `PrismjsConfiguration`; imports the Prism components of the other languages; colors the
  tokens; gives the feedback of the copy if it wants one. A SPA writes the markup and binds `code`.

## Installation

```bash
npm install @blackcube/aurelia-bridge-prismjs prismjs
```

Peers: `aurelia` `^2.0.0-rc.2`, `prismjs` `^1.30.0` (`package.json:32-35`).

## Configuration

```typescript
au.register(PrismjsConfiguration);
import 'prismjs/components/prism-rust';   // a language the bridge does not load
```

| Element | Note |
|---|---|
| `PrismjsConfiguration.register()` | registers `BlakPrismjsCustomAttribute` (`src/index.ts:8-12`) |
| languages | loaded by side-effect imports (`src/attributes/prismjs.ts:3-14`); one more is a Prism component imported by the application |
| styles | `.token.<type>` rules or a Prism theme, in the CSS of the application |

## Build

| Script (`package.json`) | Does |
|---|---|
| `npm run build` | `rimraf ./dist`, `vite build` (library mode, Aurelia plugin; `aurelia`, `@aurelia/*`, `@blackcube/aurelia-kit`, `prismjs` external, `vite.config.mts`), `tsc --emitDeclarationOnly` → `dist/index.es.js`, `dist/types/` |
| `npm test` | Vitest in Chromium (Playwright) |

## Tests

- `test/prismjs.spec.ts`, run in a real Chromium (`vitest.config.mts`, `@vitest/browser-playwright`, `playwright`
  pinned to 1.64.0 — the Chromium revision installed; the page granted `clipboard-read` and `clipboard-write`): the
  markup of the contract enhanced with `PrismjsConfiguration` (`test/bench.ts`), the real Prism, the real clipboard.
  No mock, no server.
- The Prism components are optimized before the run (`optimizeDeps`), or Vite would discover them during it and reload
  the page under the tests.
- The clipboard answers a focused document only: the copy tests click the code first.
- On 2026-12-18: 8 passed.
