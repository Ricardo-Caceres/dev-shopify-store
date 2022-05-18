import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import MultiTypeAttributes from './Attributes/MultiType';
import AlgoliaProvider from './Providers/Algolia';
import AlgoliaMultiTypeProvider from './Providers/AlgoliaMulti';
import OOSRecommendations from './Providers/OOSRecommendations';

/** @constant {Array} multiTypeAttributes - Faceted collection attributes */
const multiTypeAttributes = DefaultAttributes.concat(MultiTypeAttributes);

/** @constant {Factory} multiTypeSearchFactory - Multi-type search factory */
export const multiTypeSearchFactory = new Factory(multiTypeAttributes, [AlgoliaMultiTypeProvider]);

/** @constant {Factory} oosSearchFactory - Out Of Stock recommendations search factory */
export const oosSearchFactory = new Factory(DefaultAttributes, [OOSRecommendations]);

/** @constant {Factory} searchFactory - Default search factory */
const searchFactory = new Factory(DefaultAttributes, [AlgoliaProvider]);

export default searchFactory;
