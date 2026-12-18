# aurelia-bridge-prismjs — `blak-prismjs`

Files: `src/attributes/prismjs.ts`, `src/index.ts`.

## Markup

```html
<figure blak-prismjs="php">                                   <!-- PHP: Bleet::prismjs('php') -->
    <button type="button" data-prismjs="copy">Copy</button>   <!-- optional -->
    <pre><code data-prismjs="code">&lt;?php echo 1;</code></pre>
</figure>

<figure blak-prismjs="language: json; code.bind: source">    <!-- SPA -->
    <pre><code data-prismjs="code"></code></pre>
</figure>
```

| Element | Role | Ref |
|---|---|---|
| host | carries `blak-prismjs`; the targets are searched inside it | `src/attributes/prismjs.ts:44-45` |
| `[data-prismjs=code]` | the code (its text, when `code` is not bound) and where the tokens are written | `:44`, `:71`, `:73` |
| `[data-prismjs=copy]` | click → clipboard | `:45`, `:51`, `:80-89` |

## Bindables

| Bindable | Type, default | Meaning | Ref |
|---|---|---|---|
| `language` | `string`, `''` | Prism language; default property | `:25`, `:31` |
| `code` | `string \| null`, `null` | the code bound by a SPA; null → the text of the target | `:33` |

## Behavior

| When | Does | Ref |
|---|---|---|
| `attaching` | reads the two targets, highlights | `:42-47` |
| `attached` | listens to the click on the copy button | `:49-52` |
| `codeChanged` | highlights again | `:60-62` |
| highlight | without code target: nothing; raw code = `code ?? textContent`, trimmed; not empty + language not empty + `Prism.languages[language]` → `innerHTML = Prism.highlight(…)`; else, `code` bound → `textContent = raw code`; else the markup stays | `:69-78` |
| click on copy | `preventDefault()`; `navigator.clipboard.writeText(raw code)`; failure → `logger.warn` | `:80-89` |
| `detaching` | removes the click listener | `:54-57` |
