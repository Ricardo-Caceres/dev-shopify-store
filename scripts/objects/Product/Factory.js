import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import WildForkAttributes from './Attributes/WildFork';
import DefaultProvider from './Providers/Default';
import AlgoliaTrackingProvider from './Providers/AlgoliaTracking';

/** @constant {Array} productAttributes - Default product attributes */
const productAttributes = DefaultAttributes.concat(WildForkAttributes);

/** @constant {Factory} productFactory - Default product factory */
const productFactory = new Factory(productAttributes, [DefaultProvider, AlgoliaTrackingProvider]);

export default productFactory;
