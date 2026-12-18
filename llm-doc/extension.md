# aurelia-bridge-prismjs — Extension

## Extension points

| Where | Member | Use |
|---|---|---|
| languages | `import 'prismjs/components/prism-<language>'` in the application | any language Prism has: `Prism.languages` is shared, the attribute reads it at each highlight (`src/attributes/prismjs.ts:72`) |
| tokens | `Prism.hooks.add('before-tokenize' \| 'after-tokenize' \| 'wrap', …)` in the application | `Prism.highlight` runs them (`prismjs/components/prism-core.js:661`, `:666`, `:873`): change the code, the tokens, the classes or attributes of a token |
| styles | `.token.<type>` rules, a Prism theme | the colors |
| feedback of the copy | a listener of the application on its own `[data-prismjs=copy]` button | the bridge gives none |
| the code | `code.bind` | a SPA, the code computed or loaded |

## Not extensible

| Element | Reason |
|---|---|
| the target names | `data-prismjs="code"`, `data-prismjs="copy"`, fixed (`src/attributes/prismjs.ts:44-45`) |
| the trim of the code | always (`:71`) |
| the Prism plugins working on elements (line numbers, toolbar…) | the attribute calls `Prism.highlight` on a string, not `Prism.highlightElement`: the hooks `before-highlight`, `after-highlight`, `complete` (run by `highlightElement` only, `prismjs/components/prism-core.js:562-611`) do not run, nor the plugins hooked on them |
| the text copied | the raw code highlighted, trimmed (`:82`) |
| the options | `language` and `code` only |
