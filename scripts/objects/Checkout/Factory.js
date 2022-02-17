import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import CustomAttributes from './Attributes/Wildfork';
import WindowsProvider from './Providers/Windows';

/** @constant {Array} checkoutAttributes - Checkout attributes */
const checkoutAttributes = DefaultAttributes.concat(CustomAttributes);

/** @constant {Factory} checkoutWindowsFactory - Default customer factory with subscription */
export const checkoutWindowsFactory = new Factory(checkoutAttributes, [WindowsProvider]);

/** @constant {Factory} checkoutFactory - Default checkout factory */
const checkoutFactory = new Factory(checkoutAttributes);

export default checkoutFactory;
