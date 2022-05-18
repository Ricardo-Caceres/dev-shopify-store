import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import WildForkAttributes from './Attributes/WildFork';

/** @constant {Array} lineItemAttributes - Default line item attributes */
const lineItemAttributes = DefaultAttributes.concat(WildForkAttributes);

/** @constant {Factory} lineItemFactory - Default line item factory */
const lineItemFactory = new Factory(lineItemAttributes);

export default lineItemFactory;
