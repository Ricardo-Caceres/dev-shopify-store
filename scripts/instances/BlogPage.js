import { blogArticlesFactory as blogFactory } from '../objects/Blog/Factory';
import ArticleTile from '../components/ArticleTile';
import Pagination from '../components/Pagination';

/**
 * Extract data provided by Liquid
 *
 * @constant {object} blogData - Current blog data
 * @constant {number} articlesPerPage - Article page size
 */
const { blog: blogData, settings: { articlesPerPage } } = window.theme;

/**
 * The main Vue instance for the blog page.
 * Retreive an updated list of articles from Algolia
 */
export default {
  name: 'BlogPage',
  components: {
    ArticleTile,
    Pagination,
  },
  data: {
    resultsCache: [],
    articlesCount: 0,
    blog: blogFactory.create(blogData),
    limit: articlesPerPage,
    page: 1,
    query: '',
  },
  computed: {
    /**
     * Get articles from results cache
     * Pages not loaded are filled with undefined values
     *
     * @returns {Array} Article objects
     */
    articles() {
      let pages = [];
      for (let page = 0; page < this.resultsCache.length; page += 1) {
        if (page in this.resultsCache) {
          pages = pages.concat(this.resultsCache[page].articles);
        } else {
          pages = pages.concat(new Array(this.limit).fill());
        }
      }
      return pages;
    },
    /**
     * Search parameters
     *
     * @returns {object} Search parameters
     */
    searchParams() {
      return {
        handle: this.blog.handle,
        limit: this.limit,
        query: this.query,
        page: this.page,
      };
    },
  },
  watch: {
    /**
     * Clear the results cache when the query changes
     */
    query: 'resetResults',
    /**
     * Trigger a search if any parameters are updated
     */
    searchParams: {
      handler: 'search',
      deep: true,
    },
  },
  /**
   * Perform an initial search
   */
  created() {
    this.search();
  },
  methods: {
    /**
     * Load the collection with the currently applied settings
     *
     * @returns {Promise.<object>} Loaded blog
     */
    search() {
      const { page } = this.searchParams;
      const cacheKey = page - 1;
      if (this.resultsCache[cacheKey]) {
        return Promise.resolve(this.resultsCache[cacheKey]);
      }

      return blogFactory.load(this.blog, this.searchParams)
        .then((blog) => {
          const { articles_count: count } = blog;
          this.articlesCount = count;
          this.$set(this.resultsCache, cacheKey, blog);
          return blog;
        });
    },
    /**
     * Reset to the first page
     */
    resetResults() {
      this.resultsCache = [];
      this.page = 1;
    },
  },
};
