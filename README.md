# @blackcube/aurelia-bridge-prismjs

Aurelia 2 bridge for [Prism](https://prismjs.com): the `bleet-prismjs` attribute that highlights a code block and copies
its code to the clipboard.

The bridge holds behavior only: the markup comes from PHP, the targets from the markup (`data-prismjs`), the token
colors from the CSS of the application. It sets no class and no state.

## Installation

```bash
npm install @blackcube/aurelia-bridge-prismjs prismjs
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `prismjs` `^1.30.0`.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { PrismjsConfiguration } from '@blackcube/aurelia-bridge-prismjs';

const au = new Aurelia();
au.register(PrismjsConfiguration);
au.enhance({ host: document.body, component: {} });
```

Languages loaded by the bridge: bash, css, graphql, javascript, json, markdown, markup, php, scss, sql, typescript,
yaml. An application that needs another one imports its Prism component itself
(`import 'prismjs/components/prism-rust';`).

The bridge has no CSS: the application styles the tokens itself, with a Prism theme or its own `.token` rules, for
example:

```css
.token.comment { color: #6b7280; }
.token.keyword { color: #1d4ed8; }
.token.string { color: #15803d; }
.token.function { color: #7c3aed; }
.token.punctuation { color: #374151; }
```

## `bleet-prismjs`

Markup rendered by PHP (`blackcube/bleet`: `Bleet::prismjs('php')` gives the attribute of the host, the targets are
written in the view):

```html
<figure bleet-prismjs="php">
    <button type="button" data-prismjs="copy">Copy</button>
    <pre><code data-prismjs="code">&lt;?php echo &#039;Blackcube&#039;;</code></pre>
</figure>
```

| Element | Role |
|---|---|
| attribute value | Prism language of the code (`php`, `typescript`…); empty or unknown, the code is left as it is |
| `[data-prismjs=code]` | holds the code: its text is trimmed, highlighted, and is what the copy button copies |
| `[data-prismjs=copy]` | copies the code to the clipboard on click (optional) |

A SPA binds the code instead of writing it in the markup, and the block is highlighted again each time it changes:

```html
<figure bleet-prismjs="language: json; code.bind: clientConfigJson">
    <button type="button" data-prismjs="copy">Copy</button>
    <pre><code data-prismjs="code"></code></pre>
</figure>
```

Behavior:

- On attach, the text of `[data-prismjs=code]` is trimmed and highlighted with the bound language when Prism knows it;
  without that target, nothing happens.
- With `code` bound, the bound code is the one highlighted — again at each change —, the text of the target is not
  read: a text node rendered by a binding leaves the DOM with the first highlighting, what it renders later would never
  show. An unknown language writes the bound code as text, so that it shows.
- A click on `[data-prismjs=copy]` writes the trimmed code to the clipboard; the bridge gives no feedback, the
  application does if it wants one.
- The click listener is removed when the attribute detaches.

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
