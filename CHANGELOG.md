# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [2.0.0] - 2026-12-22

- The major version follows the Blackcube 2.0.0 packages. The API does not change.

## [1.0.0] - 2026-12-18

Initial release, published as `@blackcube/aurelia-bridge-prismjs`.

- The `blak-prismjs` attribute, registered by `PrismjsConfiguration`: the code of the block rendered by PHP
  (`blackcube/bleet`) highlighted by Prism, the copy button writing the code to the clipboard.
- The attribute was `bleet-prismjs` in the release candidates; its class is `BlakPrismjsCustomAttribute`.
- The Prism components are imported with their `.js` extension: webpack resolves the imports of an ESM package fully
  specified.
- Documentation: `docs/` for developers, `llm-doc/` for LLMs, shipped in the package.
- Tested in Chromium (Vitest, Playwright): the markup of the contract, the real Prism, the real clipboard, no mock.
- Peer dependencies: `aurelia` `^2.0.0-rc.2`, `prismjs` `^1.30.0`.
