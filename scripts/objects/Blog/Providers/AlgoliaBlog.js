import {
  buildFacetQuery,
  getArticlesByBlog,
  getArticlesByHandle,
  getArticleIndexName,
} from '../../../utilities/algoliaClient';
import Factory from '../../Factory';
import ArticleAttributes from '../../Article/Attributes/Default';

/** @constant {Factory} articleFactory - Article factory */
const articleFactory = new Factory(ArticleAttributes);

/**
 * Convert an Algolia article hit into a Shopify product
 *
 * @param {object[]} articleData - Algolia article
 * @returns {object[]} Shopify article
 */
const normalizeData = (articleData) => articleData.map((article) => ({
  ...article,
  content: article.body_html_safe,
  metafields: article.meta,
  url: `/blogs/${article.blog.handle}/${article.handle}`,
}));

/**
 * Create article entities
 *
 * @param {object[]} articlesData - Array of raw article data
 * @returns {object[]} Hydrated article entities
 */
const createArticles = (articlesData) => Promise.all(
  articlesData.map((articleData) => articleFactory.load(articleData)),
);

/**
 * Algolia blog articles data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Blog handle to filter by
 * @param {string} params.articles - Specific article handles to filter by
 * @param {Array} params.all_facets - All facets
 * @param {Array} params.facets - Current facets
 * @param {string} params.sort_by - Sort by option
 * @param {string} params.query - Query string
 * @param {number} params.limit - Page size
 * @param {number} params.page - Page number
 * @returns {Promise} Blog articles data
 */
export default ({
  handle,
  articles: articleHandles = [],
  all_facets: allFacets = [],
  facets: activeFacets = {},
  sort_by: sortBy = '',
  query = '',
  limit = 10,
  page = 1,
}) => {
  const options = {
    query,
    facets: allFacets.map((facet) => facet.name),
    facetFilters: Object.entries(activeFacets).reduce(
      (facets, facet) => facets.concat(buildFacetQuery(...facet)),
      [],
    ),
    indexName: getArticleIndexName(sortBy),
    hitsPerPage: limit,
    page: page - 1,
  };
  const loader = articleHandles.length ? getArticlesByHandle : getArticlesByBlog;
  const filter = articleHandles.length ? articleHandles : handle;

  return loader(filter, options)
    .then(({
      hits, nbHits,
    }) => createArticles(normalizeData(hits)).then((articles) => ({
      articles,
      articles_count: nbHits,
    })));
};
