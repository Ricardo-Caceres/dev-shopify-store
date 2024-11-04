import { buildFacetQuery, multiSearch } from '../../../utilities/algoliaClient';
import { buildQuery, loadItems } from './Algolia';
import CustomerRepository from '../../Customer/Repository';

const customer = CustomerRepository.getCustomer();

/**
 * Algolia multi-search data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.terms - Search terms
 * @param {Array} params.types - Search types
 * @param {Array} params.all_facets - All facets
 * @param {Array} params.facets - Current facets
 * @param {string} params.sort_by - Sort by option
 * @param {number|number[]} params.limit - Page size(s)
 * @param {number|number[]} params.page - Page number(s)
 * @returns {Promise} Promise of multi-search results data
 */
export default ({
  terms,
  types,
  all_facets: allFacets = [],
  facets: activeFacets = {},
  sort_by: sortBy = '',
  limit = 10,
  page = 1,
}) => {
  const options = {
    query: terms,
    clickAnalytics: true,
    filters: [
      `NOT meta.wildfox.disabled_stores:${customer.store.id}`,
    ].join(' AND '),
    facets: allFacets.map((facet) => facet.name),
    facetFilters: Object.entries(activeFacets).reduce(
      (facets, facet) => facets.concat(buildFacetQuery(...facet)),
      [],
    ),
  };

  if (sortBy) {
    options.indexName = sortBy;
  }

  const queries = types.map((type, index) => buildQuery(type, {
    ...options,
    hitsPerPage: Array.isArray(limit) ? limit[index] : limit,
    page: (Array.isArray(page) ? page[index] : page) - 1,
  }));

  return multiSearch(queries)
    .then(({ results }) => {
      const counts = results.reduce((values, { nbHits }, index) => (
        { ...values, [types[index]]: nbHits }
      ), {});
      const count = Object.values(counts).reduce((sum, value) => sum + value, 0);
      return Promise.all(loadItems(types, results))
        .then((items) => ({
          performed: true,
          results: items.flat(),
          results_by_type: types.reduce((values, type, index) => (
            { ...values, [type]: items[index] }
          ), {}),
          results_count: count,
          results_count_by_type: counts,
        }));
    });
};
