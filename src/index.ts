import { IContainer, IRegistry } from 'aurelia';
import { BlakPrismjsCustomAttribute } from './attributes/prismjs';

export {
    BlakPrismjsCustomAttribute
};

export const PrismjsConfiguration = {
    register(container: IContainer) {
        return container.register(BlakPrismjsCustomAttribute as unknown as IRegistry);
    }
};
