import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import FacetedAttributes from './Attributes/Faceted';
import DefaultProvider from './Providers/Default';
import AlgoliaProductsProvider from './Providers/AlgoliaProducts';
import NostoProvider from './Providers/Nosto';
import PromoProvider from '../Promo/Providers/Default';

/** @constant {Array} facetedAttributes - Faceted collection attributes */
const facetedAttributes = DefaultAttributes.concat(FacetedAttributes);

/**
 * @constant {Factory} facetedCollectionFactory - Faceted collection factory using Algolia
 */
export const facetedCollectionFactory = new Factory(
  facetedAttributes,
  [AlgoliaProductsProvider],
);

/**
 * @constant {Factory} facetedCollectionFactory - Faceted collection factory using Algolia
 *  with injected promos.
 */
export const facetedCollectionFactoryWithPromos = new Factory(
  facetedAttributes,
  [AlgoliaProductsProvider, PromoProvider],
);

/**
 * @constant {Factory} recommendedCollectionFactory - Recommended collection factory using Nosto
 */
export const recommendedCollectionFactory = new Factory(DefaultAttributes, [NostoProvider]);

/**
 * @constant {Factory} collectionProductsFactory - Collection factory with products provider only
 */
export const collectionProductsFactory = new Factory(DefaultAttributes, [AlgoliaProductsProvider]);

/**
 * @constant {Factory} collectionWithProductsFactory - Collection factory with collection and
 *     products provider
 */
export const collectionWithProductsFactory = new Factory(
  DefaultAttributes,
  [DefaultProvider, AlgoliaProductsProvider],
);

/** @constant {Factory} collectionFactory - Default collection factory */
const collectionFactory = new Factory(DefaultAttributes, [DefaultProvider]);

export default collectionFactory;
