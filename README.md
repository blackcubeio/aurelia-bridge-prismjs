# @blackcube/aurelia-bridge-prismjs

Aurelia 2 bridge for [Prism](https://prismjs.com): the `blak-prismjs` attribute that highlights a code block and copies
its code to the clipboard.

The bridge holds behavior only: the markup comes from PHP (`blackcube/bleet`) or from a SPA, the token colors from the
CSS of the application. It sets no class and no state.

Documentation: [docs/](docs/index.md) for developers, [llm-doc/](llm-doc/index.md) for LLMs — both shipped in the
package.

## Installation

```bash
npm install @blackcube/aurelia-bridge-prismjs prismjs
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `prismjs` `^1.30.0`. ESM only.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { PrismjsConfiguration } from '@blackcube/aurelia-bridge-prismjs';

const au = new Aurelia();
au.register(PrismjsConfiguration);
au.enhance({ host: document.body, component: {} });
```

Twelve languages are loaded (bash, css, graphql, javascript, json, markdown, markup, php, scss, sql, typescript,
yaml); the application imports the Prism component of any other one, and colors the tokens. See
[docs/installation.md](docs/installation.md).

## `blak-prismjs`

```html
<figure blak-prismjs="php">
    <button type="button" data-prismjs="copy">Copy</button>
    <pre><code data-prismjs="code">&lt;?php echo &#039;Blackcube&#039;;</code></pre>
</figure>
```

The text of `[data-prismjs=code]` is highlighted, `[data-prismjs=copy]` copies it. A SPA binds the code instead
(`blak-prismjs="language: json; code.bind: source"`), highlighted again at each change. See
[docs/blak-prismjs.md](docs/blak-prismjs.md).

## Related packages

| Package | |
|---|---|
| [`blackcube/bleet`](https://packagist.org/packages/blackcube/bleet) ([GitHub](https://github.com/blackcubeio/bleet)) | PHP: renders the attribute of the code blocks (`Bleet::prismjs()`), the host of `blak-prismjs` |
| [`@blackcube/aurelia-kit`](https://www.npmjs.com/package/@blackcube/aurelia-kit) | the kit of the application: `BlakConfiguration`, the `blak-*` attributes, the channels, the toaster |

## Tests

`npm test`: Vitest in Chromium (Playwright), the markup of the contract with the real Prism and the real clipboard.

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
