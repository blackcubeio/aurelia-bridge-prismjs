# Documentation — @blackcube/aurelia-bridge-prismjs

The Prism bridge of an Aurelia 2 application: the `blak-prismjs` attribute, which highlights a code block with
[Prism](https://prismjs.com) and copies its code to the clipboard. The markup comes from PHP (`blackcube/bleet`) or
from a SPA; the bridge holds the behavior only.

## What this package gives you

```
  the page rendered by PHP          Bleet::prismjs('php')
     <figure blak-prismjs="php">
         <button data-prismjs="copy">        ← a click: the code to the clipboard
         <pre><code data-prismjs="code">     ← its text, trimmed, is the code
            │
            │  au.enhance() with PrismjsConfiguration
            ▼
     Prism.highlight(code, Prism.languages.php)  → <span class="token keyword">…
            │
            ▼
     the tokens colored by the CSS of the application (a Prism theme, .token rules)
```

Three parts, each owned by one side:

- **The markup** — rendered by PHP or by the template of a SPA: the host carries the attribute and the language, the
  targets are marked `data-prismjs`. The bridge sets no class and no state.
- **The highlighting** — Prism, with twelve languages loaded by the bridge; a language Prism does not know leaves the
  code as it is.
- **The styles** — none in the bridge: the application colors the tokens.

## Contents

| File | Topic |
|---|---|
| [installation.md](installation.md) | Install, register `PrismjsConfiguration`, the languages, the styles |
| [blak-prismjs.md](blak-prismjs.md) | The attribute: the markup, its targets, a SPA, the behavior |

## When to use what

| You want to… | Use |
|---|---|
| Highlight a block rendered by PHP | `Bleet::prismjs('php')`: `blak-prismjs="php"` on the host |
| Highlight a code bound by a SPA | `blak-prismjs="language: json; code.bind: source"` |
| Highlight a language the bridge does not load | its Prism component imported by the application (`import 'prismjs/components/prism-rust';`) |
| Color the tokens | a Prism theme or `.token` rules in the CSS of the application |
| Copy the code | a `[data-prismjs=copy]` button in the markup |
| Say that the code was copied | the application, on its own button: the bridge gives no feedback |

## Conventions

- **Behavior only.** The markup is PHP's or the SPA's, the styles are the application's; the bridge reads its targets
  and sets no class, no state, no CSS.
- **The targets are in the markup.** `[data-prismjs=code]` and `[data-prismjs=copy]` are found inside the host, once,
  when it attaches; both are optional.
- **The same markup for PHP and for a SPA.** A SPA binds `code` instead of writing it in the markup.
