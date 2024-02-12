import AlgoliaSearch from 'algoliasearch/lite';
import algoliaProductAdapter from './algoliaProductAdapter';

/**
 * Retrieve the Algolia prefix from theme settings.
 * Create the Algolia client using configuration from theme settings.
 *
 * @constant {string} prefix - This store's prefix for index names
 * @constant {string} appId - This store's application id
 * @constant {string} prefix - This store's API key
 */
const { settings: { algolia_config: { prefix, id: appId, key: apiKey } } } = window.theme;

/** @constant {object} productIndices - Algolia product indices mapped to sort orders */
const productIndices = {
  default: 'products',
  manual: 'products',
  'best-selling': 'products_recently_ordered_count_desc',
  'title-ascending': 'products_title_asc',
  'title-descending': 'products_title_desc',
  'price-ascending': 'products_price_asc',
  'price-descending': 'products_price_desc',
  'created-ascending': 'products_published_at_asc',
  'created-descending': 'products_published_at_desc',
};

/** @constant {Array} productAttributes - Product attributes to retrieve */
const productAttributes = [
  'handle',
  'id',
  'image',
  'meta',
  'objectID',
  'options',
  'price',
  'sku',
  'tags',
  'title',
  'url',
  'published_at',
  'named_tags',
  'compare_at_price',
];

/** @constant {object} articleIndices - Algolia article indices */
const articleIndices = {
  default: 'articles',
};

/** @constant {Array} productAttributes - Article attributes to retrieve */
const articleAttributes = [
  'blog',
  'body_html_safe',
  'handle',
  'id',
  'image',
  'meta',
  'objectID',
  'tags',
  'title',
];

/**
 * @constant {AlgoliaSearch} client - The Algolia search client for this store
 * @see {@link https://www.algolia.com/doc/api-client/getting-started/instantiate-client-index/|Algolia Docs: Initialize the client}
 */
const client = new AlgoliaSearch(appId, apiKey);

/**
 * Get Algolia index instance
 *
 * @param {string} index - Index name
 * @returns {object} Algolia search index API
 * @see {@link https://www.algolia.com/doc/api-client/getting-started/instantiate-client-index/|Algolia Docs: Initialize the client}
 */
const getIndex = (index) => client.initIndex(index);

/**
 * Get Algolia index name
 *
 * @param {string} name - Index name without prefix
 * @returns {string} Prefixed index name
 */
const getIndexName = (name) => prefix + name;

/**
 * Perform a search query
 *
 * @param {string} index - Index name
 * @param {string} query - Query string
 * @param {object} parameters - Search parameters
 * @returns {Promise.<object>} Promise of query result
 * @see {@link https://www.algolia.com/doc/api-client/methods/search/|Algolia Docs: Search}
 */
const search = (index, query = '', parameters = {}) => index.search(query, parameters);

/**
 * Perform multiple search queries
 *
 * @param {Array} queries - Search queries
 * @returns {Promise.<object>} Promise of query results
 * @see {@link https://www.algolia.com/doc/api-reference/api-methods/multiple-queries/|Algolia Docs: Search Multiple Indices}
 */
export const multiSearch = (queries) => client.multipleQueries(queries);

/**
 * Format facet query
 *
 * @param {string} name - Facet name
 * @param {Array} values - Facet values
 * @returns {Array} Facet query
 */
export const buildFacetQuery = (name, values) => values.map((value) => `${name}:${value}`);

/**
 * Get product index name
 *
 * @param {key} key - Index mapping key
 * @returns {string} Product index name
 */
export const getProductIndexName = (key) => (
  getIndexName(productIndices[key] || productIndices.default)
);

/**
 * Build a product query
 *
 * @returns {object} Product query parameters
 */
export const buildProductQuery = () => ({
  indexName: getProductIndexName(),
  attributesToRetrieve: productAttributes,
});

/**
 * Search product index
 *
 * @param {object} options - Product search parameters
 * @returns {Promise.<object>} Promise of product search result
 * @see {@link https://www.algolia.com/doc/api-client/methods/search/|Algolia Docs: Search}
 */
export const getProducts = async (options) => {
  const { indexName, query, ...parameters } = options;
  const searchData = await search(getIndex(indexName), query, {
    ...parameters,
    attributesToRetrieve: productAttributes,
  });
  return algoliaProductAdapter(searchData);
};

/**
 * Search product index with collection filter
 *
 * @param {string} handle - Collection handle
 * @param {object} options - Product search parameters
 * @returns {Promise.<object>} Promise of product search result
 * @see {@link https://www.algolia.com/doc/api-client/methods/search/|Algolia Docs: Search}
 */
export const getProductsByCollection = (handle, options) => {
  const { facetFilters } = options;
  facetFilters.unshift(`collections:${handle}`);
  return getProducts({ ...options, facetFilters });
};

/**
 * Search product index with product handle filter
 *
 * @param {string[]} handles - Product handles
 * @param {object} options - Product search parameters
 * @returns {Promise.<object>} Promise of product search result
 * @see {@link https://www.algolia.com/doc/api-client/methods/search/|Algolia Docs: Search}
 */
export const getProductsByHandle = (handles, options) => {
  const { facetFilters } = options;
  facetFilters.unshift(handles.map((handle) => `handle:${handle}`));
  return getProducts({ ...options, facetFilters });
};

/**
 * Get article index name
 *
 * @param {key} key - Index mapping key
 * @returns {string} Article index name
 */
export const getArticleIndexName = (key) => (
  getIndexName(articleIndices[key] || articleIndices.default)
);

/**
 * Build an article query
 *
 * @returns {object} Article query parameters
 */
export const buildArticleQuery = () => ({
  indexName: getArticleIndexName(),
  attributesToRetrieve: articleAttributes,
});

/**
 * Search articles index
 *
 * @param {object} options - Article search parameters
 * @returns {Promise.<object>} Promise of article search result
 * @see {@link https://www.algolia.com/doc/api-client/methods/search/|Algolia Docs: Search}
 */
export const getArticles = (options) => {
  const { indexName, query, ...parameters } = options;
  return search(getIndex(indexName), query, {
    ...parameters,
    attributesToRetrieve: articleAttributes,
  });
};

/**
 * Search article index with blog filter
 *
 * @param {string} handle - Blog handle
 * @param {object} options - Article search parameters
 * @returns {Promise.<object>} Promise of article search result
 * @see {@link https://www.algolia.com/doc/api-client/methods/search/|Algolia Docs: Search}
 */
export const getArticlesByBlog = (handle, options) => {
  const { facetFilters } = options;
  facetFilters.unshift(`blog.handle:${handle}`);
  return getArticles({ ...options, facetFilters });
};

/**
 * Search article index with article handle filter
 *
 * @param {string[]} handles - Article handles
 * @param {object} options - Article search parameters
 * @returns {Promise.<object>} Promise of article search result
 * @see {@link https://www.algolia.com/doc/api-client/methods/search/|Algolia Docs: Search}
 */
export const getArticlesByHandle = (handles, options) => {
  const { facetFilters } = options;
  facetFilters.unshift(handles.map((handle) => `handle:${handle}`));
  return getArticles({ ...options, facetFilters });
};
