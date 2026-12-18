# @blackcube/aurelia-bridge-prismjs — LLM index

**Role:** the Prism bridge of an Aurelia 2 application: the `blak-prismjs` custom attribute highlights the code of
`[data-prismjs=code]` with Prism (twelve languages loaded) and copies it to the clipboard on a click on
`[data-prismjs=copy]`. The markup comes from PHP (`blackcube/bleet`, `Bleet::prismjs()`) or from a SPA, which binds
`code`; the styles are the application's. The bridge sets no class, no state, no CSS.

## Package card

| | |
|---|---|
| Package | `@blackcube/aurelia-bridge-prismjs` |
| Entry | the package root only; ES module only (`dist/index.es.js`); 2 runtime exports (`src/index.ts:4-12`) |
| Configuration | `PrismjsConfiguration`, registers `BlakPrismjsCustomAttribute` (`src/index.ts:8-12`) |
| Attribute | `blak-prismjs`, default property `language` (`src/attributes/prismjs.ts:25`) |
| Bindables | `language: string = ''`, `code: string \| null = null` (`:31-33`) |
| Languages loaded | bash, css, graphql, javascript, json, markdown, markup (through `markup-templating`), php, scss, sql, typescript, yaml (`:3-14`) |
| Requires | peers `aurelia` `^2.0.0-rc.2`, `prismjs` `^1.30.0` (`package.json:43-46`) |
| Server side | `blackcube/bleet` (`Bleet::prismjs()`): renders the host and its attribute; the targets are written in the view |
| License | BSD-3-Clause |

## Rules

- The targets are read once, at `attaching` (`src/attributes/prismjs.ts:42-47`): a target added later is not seen.
- Highlighted only when the code is not empty, the language not empty and known by Prism (`:72`); otherwise the
  markup is left as it is, a bound code written as text (`:74-75`).
- `code` null → the code is the trimmed text of `[data-prismjs=code]`; `code` bound → the text is not read (`:71`).
- `codeChanged` highlights again; before the attach the target is not known: nothing (`:59-62`, `:70`).
- The copy writes the last code highlighted, trimmed (`:82`), default action prevented (`:81`); a refusal of the
  clipboard is logged (`warn`), nothing thrown (`:86-88`).
- The click listener is added at `attached`, removed at `detaching` (`:51`, `:56`).
- `Prism.highlight` escapes `&` and `<` before it builds the tokens (`prismjs/components/prism-core.js:85-93`,
  `:667`): the `innerHTML` written (`:73`) holds no markup of the code.
- No class, no state, no event, no CSS: the application styles `.token` and gives the feedback of the copy.

## Parts

| File | Content | Read when |
|---|---|---|
| `blak-prismjs.md` | The markup, the targets, the bindables, each behavior with its line. | before writing the markup or binding the code |
| `integration.md` | Installation, configuration, languages, styles, build, tests. | before plugging the package in |
| `extension.md` | Overridable points, what does not extend. | before extending |
