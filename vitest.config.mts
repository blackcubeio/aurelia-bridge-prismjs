import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import aurelia from '@aurelia/vite-plugin';

/**
 * The tests run IN A BROWSER (Chromium, by Playwright): the markup of the contract enhanced by Aurelia, the real DOM,
 * the real Prism, the real clipboard (its permissions granted to the page). The Aurelia plugin pairs the attribute of
 * `src` with its decorators, as the build does. In development the plugin imports the `/development` builds of
 * Aurelia: they are optimized before the tests start with Prism and its languages, or Vite would discover them during
 * the run and reload the page under the tests. No mock.
 */
export default defineConfig({
    plugins: [aurelia()],
    optimizeDeps: {
        include: [
            'aurelia/development',
            '@aurelia/kernel/development',
            '@aurelia/metadata/development',
            '@aurelia/runtime-html/development',
            'prismjs',
            'prismjs/components/prism-bash.js',
            'prismjs/components/prism-css.js',
            'prismjs/components/prism-graphql.js',
            'prismjs/components/prism-javascript.js',
            'prismjs/components/prism-json.js',
            'prismjs/components/prism-markdown.js',
            'prismjs/components/prism-markup-templating.js',
            'prismjs/components/prism-php.js',
            'prismjs/components/prism-scss.js',
            'prismjs/components/prism-sql.js',
            'prismjs/components/prism-typescript.js',
            'prismjs/components/prism-yaml.js',
        ],
    },
    test: {
        include: ['test/**/*.spec.ts'],
        browser: {
            enabled: true,
            provider: playwright({
                contextOptions: {
                    permissions: ['clipboard-read', 'clipboard-write'],
                },
            }),
            headless: true,
            instances: [
                { browser: 'chromium' },
            ],
        },
    },
});
