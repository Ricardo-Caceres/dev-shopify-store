import {
  buildFacetQuery,
  getProductsByCollection,
  getProductsByHandle,
  getProductIndexName,
} from '../../../utilities/algoliaClient';
import { normalizeData, createProducts } from '../../../utilities/productNormalization';
import CustomerRepository from '../../Customer/Repository';

const customer = CustomerRepository.getCustomer();

/**
 * Populate facet values
 *
 * @param {object} facetsData - Current facets data
 * @param {object[]} allFacets - All facets
 * @returns {object[]} All facets with values
 */
const populateFacets = (facetsData, allFacets) => allFacets.map((facet) => ({
  ...facet,
  values: Object.keys(facetsData[facet.name] || {}),
}));

/**
 * Algolia faceted collection products data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Collection handle to filter by
 * @param {string} params.products - Specific product handles to filter by
 * @param {Array} params.all_facets - All collection facets
 * @param {Array} params.facets - Current collection facets
 * @param {string} params.sort_by - Sort by option
 * @param {string} params.query - Query String
 * @param {number} params.limit - Page size
 * @param {number} params.page - Page number
 * @returns {Promise} Collection products and facets data
 */
export default ({
  handle,
  products: productHandles = [],
  all_facets: allFacets = [],
  facets: activeFacets = {},
  sort_by: sortBy = '',
  query = '',
  limit = 10,
  page = 1,
}) => {
  const options = {
    query,
    filters: [
      `NOT meta.wildfox.disabled_stores:${customer.store.id}`,
    ].join(' AND '),
    facets: allFacets.map((facet) => facet.name),
    facetFilters: Object.entries(activeFacets).reduce(
      (facets, facet) => {
        facets.push(buildFacetQuery(...facet));
        return facets;
      }, [],
    ),
    clickAnalytics: true,
    indexName: getProductIndexName(sortBy),
    hitsPerPage: limit,
    page: page - 1,
  };
  const loader = productHandles.length ? getProductsByHandle : getProductsByCollection;
  const filter = productHandles.length ? productHandles : handle;

  return loader(filter, options)
    .then((
      queryData,
    ) => {
      queryData.index = getProductIndexName(sortBy);
      return createProducts(normalizeData(queryData)).then((products) => ({
        products,
        facets: populateFacets(queryData.facets, allFacets),
        products_count: queryData.nbHits,
      }));
    });
};
