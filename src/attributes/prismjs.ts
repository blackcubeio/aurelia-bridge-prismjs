import { bindable, customAttribute, ILogger, INode, IPlatform, resolve } from "aurelia";
import Prism from "prismjs";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-css.js";
import "prismjs/components/prism-graphql.js";
import "prismjs/components/prism-javascript.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-markdown.js";
import "prismjs/components/prism-markup-templating.js";
import "prismjs/components/prism-php.js";
import "prismjs/components/prism-scss.js";
import "prismjs/components/prism-sql.js";
import "prismjs/components/prism-typescript.js";
import "prismjs/components/prism-yaml.js";

/**
 * Code block highlighted by Prism: the text of [data-prismjs=code] is highlighted with the bound language, and left
 * as it is when Prism does not know the language. A click on [data-prismjs=copy] copies the raw code to the
 * clipboard. Both targets are posted by the markup and optional; the bridge sets no class and no state.
 *
 * A SPA binds the code instead (`bleet-prismjs="language: json; code.bind: json"`): the block is highlighted again
 * each time the bound code changes. The text of [data-prismjs=code] is then not read — a text node rendered by a
 * binding leaves the DOM with the first highlighting, what it renders later would never show.
 */
@customAttribute({ name: 'bleet-prismjs', defaultProperty: 'language' })
export class BleetPrismjsCustomAttribute {
    private rawCode: string = '';
    private codeElement: HTMLElement | null = null;
    private copyButton: HTMLElement | null = null;

    @bindable() public language: string = '';
    /** The code, when the application binds it; null, the code is the text of [data-prismjs=code]. */
    @bindable() public code: string | null = null;

    public constructor(
        private readonly logger: ILogger = resolve(ILogger).scopeTo('bleet-prismjs'),
        private readonly element: HTMLElement = resolve(INode) as HTMLElement,
        private readonly p: IPlatform = resolve(IPlatform),
    ) {
    }

    public attaching(): void {
        this.logger.trace('attaching');
        this.codeElement = this.element.querySelector('[data-prismjs=code]');
        this.copyButton = this.element.querySelector('[data-prismjs=copy]');
        this.highlight();
    }

    public attached(): void {
        this.logger.trace('attached');
        this.copyButton?.addEventListener('click', this.onClickCopy);
    }

    public detaching(): void {
        this.logger.trace('detaching');
        this.copyButton?.removeEventListener('click', this.onClickCopy);
    }

    /** The bound code changed: highlighted again (before the attach, the code element is not known yet: nothing). */
    public codeChanged(): void {
        this.highlight();
    }

    /**
     * The raw code — the bound one, else the trimmed text of [data-prismjs=code] — highlighted with the bound language
     * when Prism knows it. An unknown language leaves the markup as it is; a bound code is then written as text, so
     * that it shows.
     */
    private highlight(): void {
        if (this.codeElement !== null) {
            this.rawCode = (this.code ?? this.codeElement.textContent ?? '').trim();
            if (this.rawCode !== '' && this.language !== '' && Prism.languages[this.language] !== undefined) {
                this.codeElement.innerHTML = Prism.highlight(this.rawCode, Prism.languages[this.language], this.language);
            } else if (this.code !== null) {
                this.codeElement.textContent = this.rawCode;
            }
        }
    }

    private onClickCopy = (event: MouseEvent): void => {
        event.preventDefault();
        this.p.window.navigator.clipboard.writeText(this.rawCode)
            .then(() => {
                this.logger.trace('Code copied');
            })
            .catch((error: unknown) => {
                this.logger.warn('Copy failed', error);
            });
    };
}
