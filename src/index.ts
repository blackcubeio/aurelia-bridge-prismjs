import { IContainer, IRegistry } from 'aurelia';
import { BleetPrismjsCustomAttribute } from './attributes/prismjs';

export {
    BleetPrismjsCustomAttribute
};

export const PrismjsConfiguration = {
    register(container: IContainer) {
        return container.register(BleetPrismjsCustomAttribute as unknown as IRegistry);
    }
};
