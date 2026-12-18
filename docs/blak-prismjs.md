# `blak-prismjs`

A code block highlighted by Prism, its code copied to the clipboard.

## The markup rendered by PHP

`blackcube/bleet`: `Bleet::prismjs('php')` gives the attribute of the host; the targets are written in the view.

```html
<figure blak-prismjs="php">
    <button type="button" data-prismjs="copy">Copy</button>
    <pre><code data-prismjs="code">&lt;?php echo &#039;Blackcube&#039;;</code></pre>
</figure>
```

| Element | Role |
|---|---|
| attribute value | the Prism language of the code (`php`, `typescript`…); empty or unknown, the code is left as it is |
| `[data-prismjs=code]` | holds the code: its text is trimmed, highlighted, and is what the copy button copies |
| `[data-prismjs=copy]` | copies the code to the clipboard on click (optional) |

## A SPA

A SPA binds the code instead of writing it in the markup; the block is highlighted again each time it changes:

```html
<figure blak-prismjs="language: json; code.bind: clientConfigJson">
    <button type="button" data-prismjs="copy">Copy</button>
    <pre><code data-prismjs="code"></code></pre>
</figure>
```

| Option | Meaning |
|---|---|
| `language` | the Prism language (default property: `blak-prismjs="php"` sets it) |
| `code` | the code, when the application binds it; not bound, the code is the text of `[data-prismjs=code]` |

## Behavior

- On attach, the text of `[data-prismjs=code]` is trimmed and highlighted with the bound language when Prism knows it;
  without that target, nothing happens.
- With `code` bound, the bound code is the one highlighted — again at each change —, the text of the target is not
  read: a text node rendered by a binding leaves the DOM with the first highlighting, what it renders later would never
  show. An unknown language writes the bound code as text, so that it shows.
- Prism escapes the code (`&`, `<`) before it writes the tokens: a code holding markup shows as text.
- A click on `[data-prismjs=copy]` writes the trimmed code to the clipboard. The bridge gives no feedback: the
  application does if it wants one. A copy the browser refuses (a document without focus…) is logged as a warning.
- The click listener is removed when the attribute detaches.
