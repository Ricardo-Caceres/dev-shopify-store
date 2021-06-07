import {
  buildArticleQuery,
  buildFacetQuery,
  buildProductQuery,
  multiSearch,
} from '../../../utilities/algoliaClient';
import { normalizeData, createProducts } from '../../../utilities/productNormalization';
import ArticleAttributes from '../../Article/Attributes/Default';
import CustomerRepository from '../../Customer/Repository';
import Factory from '../../Factory';

/** @constant {Factory} articleFactory - Article factory */
const articleFactory = new Factory(ArticleAttributes);

/**
 * Convert an Algolia article hit into a Shopify article
 *
 * @param {object[]} articleData - Algolia article
 * @returns {object[]} Shopify article
 */
const normalizeArticleData = (articleData) => articleData.map((article) => ({
  ...article,
  content: article.body_html_safe,
  metafields: article.meta,
  url: `/blogs/${article.blog.handle}/${article.handle}`,
}));

/**
 * Create article entities
 *
 * @param {Array} articlesData - Array of raw article data
 * @returns {object[]} Hydrated article entities
 */
const createArticles = (articlesData) => Promise.all(
  articlesData.map((articleData) => articleFactory.load(articleData)),
);

/**
 * Get article search query
 *
 * @param {object} defaults - Default search parameters
 * @returns {object} Article search parameters
 */
const getArticleQuery = (defaults) => {
  let { facetFilters } = defaults;
  facetFilters = ['blog.handle:recipes', ...facetFilters];
  return {
    ...buildArticleQuery(),
    ...defaults,
    facetFilters,
  };
};

/**
 * Get favorite product search query
 *
 * @param {object} defaults - Default search parameters
 * @returns {object} Favorite product search parameters
 */
const getFavoriteQuery = (defaults) => {
  let { facetFilters } = defaults;
  const handles = CustomerRepository.getCustomer().favorites;
  if (handles.length) {
    facetFilters = [handles.map((handle) => `handle:${handle}`), ...facetFilters];
  } else {
    facetFilters = ['collections:favorites', ...facetFilters];
  }
  return {
    ...buildProductQuery(),
    ...defaults,
    facetFilters,
  };
};

/**
 * Get product search query
 *
 * @param {object} defaults - Default search parameters
 * @returns {object} Product search parameters
 */
const getProductQuery = (defaults) => ({
  ...buildProductQuery(),
  ...defaults,
});

/**
 * Get type-specific search parameters
 *
 * @param {string} type - Search type
 * @param {object} defaults - Default search parameters
 * @returns {object} Type-specific search parameters
 */
export const buildQuery = (type, defaults) => {
  let query;
  switch (type) {
    case 'article':
      query = getArticleQuery(defaults);
      break;
    case 'favorite':
      query = getFavoriteQuery(defaults);
      break;
    case 'product':
    default:
      query = getProductQuery(defaults);
      break;
  }
  return query;
};

/**
 * Inject the object_type attribute into all search result items
 *
 * @param {object[]} items - Search result items
 * @param {string} type - Object type
 * @returns {object[]} Search result items with object type
 */
const injectType = (items, type) => items.map((item) => ({ ...item, object_type: type }));

/**
 * Convert search result into their respective entities
 *
 * @param {string[]} types - Search result types
 * @param {object[]} results - Search results data
 * @returns {Promise<object[]>[]} Promises of search result item entities
 */
export const loadItems = (types, results) => types.map((type, index) => {
  const { hits } = results[index];
  let promise;
  switch (type) {
    case 'article':
      promise = createArticles(normalizeArticleData(hits));
      break;
    case 'favorite':
    case 'product':
    default:
      promise = createProducts(normalizeData(hits));
      break;
  }
  return promise.then((items) => injectType(items, type));
});

/**
 * Algolia search data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.terms - Search terms
 * @param {Array} params.types - Search types
 * @param {Array} params.all_facets - All facets
 * @param {Array} params.facets - Current facets
 * @param {string} params.sort_by - Sort by option
 * @param {number} params.limit - Page size
 * @param {number} params.page - Page number
 * @returns {Promise} Promise of search results data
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
    facets: allFacets.map((facet) => facet.name),
    facetFilters: Object.entries(activeFacets).reduce(
      (facets, facet) => facets.concat(buildFacetQuery(...facet)),
      [],
    ),
    hitsPerPage: limit,
    page: page - 1,
  };

  if (sortBy) {
    options.indexName = sortBy;
  }

  return multiSearch(types.map((type) => buildQuery(type, options)))
    .then(({ results }) => {
      const count = results.reduce((sum, { nbHits }) => sum + nbHits, 0);
      return Promise.all(loadItems(types, results))
        .then((items) => ({
          performed: true,
          results: items.flat(),
          results_count: count,
        }));
    });
};
