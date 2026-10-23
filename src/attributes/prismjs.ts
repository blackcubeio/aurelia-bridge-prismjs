import { bindable, customAttribute, ILogger, INode, IPlatform, resolve } from "aurelia";
import { ITransitionService, setState } from "@blackcube/aurelia-kit";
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
 * Code block highlighted by Prism: the text of the code element is highlighted with the bound language, and left as
 * it is when Prism does not know the language. [data-prismjs=copy] copies the raw code to the clipboard, then swaps
 * [data-prismjs=icon-copy] and [data-prismjs=icon-copied] through their data-prismjs-show / data-prismjs-hide
 * classes; the data-prismjs-copied-show / data-prismjs-copied-hide classes of the copied icon carry its transition.
 */
@customAttribute({ name: 'bleet-prismjs', defaultProperty: 'language' })
export class BleetPrismjsCustomAttribute {
    private rawCode: string = '';
    private copyButton: HTMLElement | null = null;
    private iconCopy: HTMLElement | null = null;
    private iconCopied: HTMLElement | null = null;

    @bindable() public language: string = '';

    public constructor(
        private readonly logger: ILogger = resolve(ILogger).scopeTo('bleet-prismjs'),
        private readonly element: HTMLElement = resolve(INode) as HTMLElement,
        private readonly p: IPlatform = resolve(IPlatform),
        private readonly transitionService: ITransitionService = resolve(ITransitionService),
    ) {
    }

    public attaching(): void {
        this.logger.trace('attaching');
        const codeElement = this.element.querySelector('code');
        this.copyButton = this.element.querySelector('[data-prismjs=copy]');
        this.iconCopy = this.element.querySelector('[data-prismjs=icon-copy]');
        this.iconCopied = this.element.querySelector('[data-prismjs=icon-copied]');
        if (codeElement !== null) {
            this.rawCode = (codeElement.textContent ?? '').trim();
            if (this.rawCode !== '' && this.language !== '' && Prism.languages[this.language] !== undefined) {
                codeElement.innerHTML = Prism.highlight(this.rawCode, Prism.languages[this.language], this.language);
            }
        }
    }

    public attached(): void {
        this.logger.trace('attached');
        this.copyButton?.addEventListener('click', this.onClickCopy);
    }

    public detaching(): void {
        this.logger.trace('detaching');
        this.copyButton?.removeEventListener('click', this.onClickCopy);
    }

    private onClickCopy = (event: MouseEvent): void => {
        event.preventDefault();
        this.p.window.navigator.clipboard.writeText(this.rawCode)
            .then(() => {
                this.logger.trace('Code copied');
                if (this.iconCopy !== null && this.iconCopied !== null) {
                    this.showCopied(this.iconCopy, this.iconCopied);
                }
            })
            .catch((error: unknown) => {
                this.logger.warn('Copy failed', error);
            });
    };

    private showCopied(iconCopy: HTMLElement, iconCopied: HTMLElement): void {
        setState(iconCopy, 'prismjs', 'hide');
        setState(iconCopied, 'prismjs', 'show');
        setState(iconCopied, 'prismjs-copied', 'show');
        this.p.requestAnimationFrame(() => {
            this.transitionService.run(iconCopied, (element: HTMLElement) => {
                setState(element, 'prismjs-copied', 'hide');
            }, (element: HTMLElement) => {
                setState(element, 'prismjs', 'hide');
                setState(iconCopy, 'prismjs', 'show');
            });
        });
    }
}
