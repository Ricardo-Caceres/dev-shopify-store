import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import WildForkAttributes from './Attributes/WildFork';
import DefaultProvider from './Providers/Default';

/** @constant {Array} storeAttributes - Default store attributes */
const storeAttributes = DefaultAttributes.concat(WildForkAttributes);

/** @constant {Factory} storeFactory - Default store factory */
const storeFactory = new Factory(storeAttributes, [DefaultProvider]);

export default storeFactory;
