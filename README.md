# @blackcube/aurelia-bridge-prismjs

Aurelia 2 bridge for [Prism](https://prismjs.com): the `bleet-prismjs` attribute that highlights a code block and copies
its code to the clipboard.

The bridge holds behavior only: the markup comes from PHP, the classes from the markup (`data-prismjs-*`), the token
colors from the Prism theme of the application.

## Installation

```bash
npm install @blackcube/aurelia-bridge-prismjs prismjs
```

Peer dependencies: `@blackcube/aurelia-kit` `^1.0.0-rc7`, `aurelia` `^2.0.0-rc.2`, `prismjs` `^1.30.0`.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { BleetConfiguration } from '@blackcube/aurelia-kit';
import { PrismjsConfiguration } from '@blackcube/aurelia-bridge-prismjs';

const au = new Aurelia();
au.register(BleetConfiguration, PrismjsConfiguration);
au.enhance({ host: document.body, component: {} });
```

`BleetConfiguration` registers the transition service used by the copy button.

Languages loaded by the bridge: bash, css, graphql, javascript, json, markdown, markup, php, scss, sql, typescript,
yaml. An application that needs another one imports its Prism component itself
(`import 'prismjs/components/prism-rust';`).

The application styles the tokens in its own CSS (a Prism theme, or its own `.token` rules).

## `bleet-prismjs`

Markup rendered by PHP:

```html
<figure bleet-prismjs="php">
    <button type="button" data-prismjs="copy">
        <svg data-prismjs="icon-copy" data-prismjs-show="" data-prismjs-hide="hidden">…</svg>
        <svg data-prismjs="icon-copied" class="hidden transition duration-300"
             data-prismjs-show="" data-prismjs-hide="hidden"
             data-prismjs-copied-show="scale-150" data-prismjs-copied-hide="">…</svg>
    </button>
    <pre><code>&lt;?php echo &#039;Blackcube&#039;;</code></pre>
</figure>
```

| Element | Role |
|---|---|
| attribute value | Prism language of the code (`php`, `typescript`…); empty or unknown, the code is left as it is |
| `code` | holds the code: its text is trimmed, highlighted, and is what the copy button copies |
| `[data-prismjs=copy]` | copies the code to the clipboard (optional) |
| `[data-prismjs=icon-copy]` | icon shown at rest, hidden while the copy is confirmed (`data-prismjs-show` / `data-prismjs-hide`) |
| `[data-prismjs=icon-copied]` | icon that confirms the copy: shown with its `data-prismjs-copied-show` classes, then transitions to its `data-prismjs-copied-hide` classes and hides again |

Behavior:

- On attach, the text of the `code` element is trimmed and highlighted with the bound language when Prism knows it.
- A click on the copy button writes the trimmed code to the clipboard. Once written, the copy icon takes its
  `data-prismjs-hide` classes and the copied icon its `data-prismjs-show` and `data-prismjs-copied-show` classes; on
  the next frame the copied icon takes its `data-prismjs-copied-hide` classes, and at the end of that transition it
  takes its `data-prismjs-hide` classes back while the copy icon takes its `data-prismjs-show` classes.
- The classes are read from the markup, so the Tailwind sources of the application (its PHP views) produce them.
- The click listener is removed when the attribute detaches.

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
