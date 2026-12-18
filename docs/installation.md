# Installation

## npm

```bash
npm install @blackcube/aurelia-bridge-prismjs prismjs
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `prismjs` `^1.30.0`.

The package is ESM only (`dist/index.es.js`).

## Register the configuration

Once, at the start of the application. `PrismjsConfiguration` registers the `blak-prismjs` attribute.

```typescript
import Aurelia from 'aurelia';
import { PrismjsConfiguration } from '@blackcube/aurelia-bridge-prismjs';

const au = new Aurelia();
au.register(PrismjsConfiguration);
au.enhance({ host: document.body, component: {} });
```

## Languages

The bridge loads twelve languages: bash, css, graphql, javascript, json, markdown, markup, php, scss, sql,
typescript, yaml. An application that needs another one imports its Prism component itself:

```typescript
import 'prismjs/components/prism-rust';
```

A language Prism does not know leaves the code as it is: nothing breaks, the block is not highlighted.

## Styles

The bridge has no CSS. The application colors the tokens, with a Prism theme or its own `.token` rules:

```css
.token.comment { color: #6b7280; }
.token.keyword { color: #1d4ed8; }
.token.string { color: #15803d; }
.token.function { color: #7c3aed; }
.token.punctuation { color: #374151; }
```
