import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import WildForkAttributes from './Attributes/WildFork';
import DefaultProvider from './Providers/Default';

/** @constant {Array} cartAttributes - Default cart attributes */
const cartAttributes = DefaultAttributes.concat(WildForkAttributes);

/** @constant {Factory} cartFactory - Default cart factory */
const cartFactory = new Factory(cartAttributes, [DefaultProvider]);

export default cartFactory;
