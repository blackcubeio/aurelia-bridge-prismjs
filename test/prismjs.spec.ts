import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { mount, settle, type IMounted } from './bench';

/**
 * `blak-prismjs`, IN A BROWSER — the markup of the contract (README), the real Prism, the real clipboard: the code
 * block highlighted on attach, its code copied on a click, the code a SPA binds highlighted again at each change.
 */

let mounted: IMounted | null = null;

afterEach(() => {
    let stopped = Promise.resolve();
    if (mounted !== null) {
        stopped = mounted.stop();
        mounted = null;
    }
    return stopped;
});

/** The code as PHP writes it in the view: escaped, with the spaces of the template around it. */
const PHP_CODE = '\n    &lt;?php echo &#039;Blackcube&#039;;\n';

/** The raw code of PHP_CODE: what the block shows and what the copy button copies. */
const RAW_CODE = '<?php echo \'Blackcube\';';

/** The block rendered by PHP for a language. */
function block(language: string, code: string = PHP_CODE): string {
    return '<figure blak-prismjs="' + language + '">'
        + '<button type="button" data-prismjs="copy" data-test="copy">Copy</button>'
        + '<pre><code data-prismjs="code" data-test="code">' + code + '</code></pre>'
        + '</figure>';
}

/** The text of the clipboard. */
function clipboardOf(page: IMounted): Promise<string> {
    const view = page.platform.window;
    return view.navigator.clipboard.readText();
}

/**
 * Text written to the clipboard, to tell what a click changed. The clipboard writes for a focused document only: a
 * real click on the code focuses it first, as the user does before copying.
 */
function clipboardWith(page: IMounted, text: string): Promise<void> {
    const view = page.platform.window;
    return userEvent.click(page.query('[data-test=code]')).then(() => {
        return view.navigator.clipboard.writeText(text);
    });
}

describe('blak-prismjs on the markup of PHP', () => {
    it('highlights the trimmed code with the language of the attribute: Prism tokens, the same text', () => {
        return mount(block('php')).then((page) => {
            mounted = page;
            const code = page.query('[data-test=code]');

            expect(code.querySelector('.token') !== null).toBe(true);
            expect(code.textContent).toBe(RAW_CODE);
        });
    });

    it('an unknown language leaves the markup as it is', () => {
        return mount(block('klingon')).then((page) => {
            mounted = page;
            const code = page.query('[data-test=code]');

            expect(code.innerHTML).toBe('\n    &lt;?php echo \'Blackcube\';\n');
            expect(code.querySelector('.token')).toBe(null);
        });
    });

    it('an empty language leaves the markup as it is', () => {
        return mount(block('')).then((page) => {
            mounted = page;
            const code = page.query('[data-test=code]');

            expect(code.querySelector('.token')).toBe(null);
            expect(code.textContent).toBe('\n    ' + RAW_CODE + '\n');
        });
    });

    it('without [data-prismjs=code], nothing happens', () => {
        const markup = '<figure blak-prismjs="php" data-test="figure"><pre>' + PHP_CODE + '</pre></figure>';

        return mount(markup).then((page) => {
            mounted = page;

            expect(page.query('[data-test=figure]').querySelector('.token')).toBe(null);
            // The parser of HTML drops the line break that follows <pre>.
            expect(page.query('pre').textContent).toBe('    ' + RAW_CODE + '\n');
        });
    });

    it('a click on [data-prismjs=copy] writes the trimmed code to the clipboard', () => {
        return mount(block('php')).then((page) => {
            mounted = page;

            return clipboardWith(page, 'before').then(() => {
                return userEvent.click(page.query('[data-test=copy]'));
            }).then(() => {
                return vi.waitFor(() => {
                    return clipboardOf(page).then((text) => {
                        expect(text).toBe(RAW_CODE);
                    });
                });
            });
        });
    });

    it('once detached, a click on [data-prismjs=copy] copies nothing', () => {
        return mount(block('php')).then((page) => {
            const copy = page.query('[data-test=copy]');

            return clipboardWith(page, 'after').then(() => {
                return page.stop();
            }).then(() => {
                copy.click();
                return settle();
            }).then(() => {
                return clipboardOf(page);
            }).then((text) => {
                expect(text).toBe('after');
            });
        });
    });
});

describe('blak-prismjs in a SPA', () => {
    /** The block of a SPA: the language written, the code bound. */
    const SPA_BLOCK = '<figure blak-prismjs="language: ${language}; code.bind: source">'
        + '<button type="button" data-prismjs="copy" data-test="copy">Copy</button>'
        + '<pre><code data-prismjs="code" data-test="code"></code></pre>'
        + '</figure>';

    it('highlights the bound code, and again at each change; the copy button copies the code of the moment', () => {
        const component = { language: 'json', source: '{"a": 1}' };

        return mount(SPA_BLOCK, component).then((page) => {
            mounted = page;
            const code = page.query('[data-test=code]');

            expect(code.querySelector('.token') !== null).toBe(true);
            expect(code.textContent).toBe('{"a": 1}');

            component.source = '  {"b": 2}  ';

            return vi.waitFor(() => {
                expect(code.textContent).toBe('{"b": 2}');
            }).then(() => {
                expect(code.querySelector('.token') !== null).toBe(true);
                return userEvent.click(page.query('[data-test=copy]'));
            }).then(() => {
                return vi.waitFor(() => {
                    return clipboardOf(page).then((text) => {
                        expect(text).toBe('{"b": 2}');
                    });
                });
            });
        });
    });

    it('an unknown language writes the bound code as text, so that it shows', () => {
        const component = { language: 'klingon', source: 'a < b' };

        return mount(SPA_BLOCK, component).then((page) => {
            mounted = page;
            const code = page.query('[data-test=code]');

            expect(code.querySelector('.token')).toBe(null);
            expect(code.textContent).toBe('a < b');
            expect(code.innerHTML).toBe('a &lt; b');
        });
    });
});
