import ArticleTile from './ArticleTile';
import Pagination from './Pagination';
import ProductTile from './ProductTile';
import searchFactory from '../objects/Search/Factory';

export default {
  components: {
    ArticleTile,
    Pagination,
    ProductTile,
  },
  props: {
    search: {
      type: Object,
      required: true,
    },
    limit: {
      type: Number,
      default: 12,
    },
  },
  data() {
    return {
      page: 1,
      performed: this.search.performed,
      resultsCache: [],
      resultsCount: this.search.results_count,
    };
  },
  computed: {
    /**
     * Get results from results cache
     * Pages not loaded are filled with undefined values
     *
     * @returns {Array} Result objects
     */
    results() {
      let pages = [];
      for (let page = 0; page < this.resultsCache.length; page += 1) {
        if (page in this.resultsCache) {
          pages = pages.concat(this.resultsCache[page].results);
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
        limit: this.limit,
        page: this.page,
        terms: this.search.terms,
        types: this.search.types,
        facets: {
          tags: ['-exclude_search'],
        },
      };
    },
  },
  /**
   * Perform an initial search
   */
  created() {
    this.query();
  },
  watch: {
    /**
     * Trigger a search if any parameters are updated
     */
    searchParams: {
      handler: 'query',
      deep: true,
    },
  },
  methods: {
    /**
     * Load the search results with the currently applied settings
     *
     * @returns {Promise.<object>} Loaded results
     */
    query() {
      const { page } = this.searchParams;
      const cacheKey = page - 1;
      if (this.resultsCache[cacheKey]) {
        return Promise.resolve(this.resultsCache[cacheKey]);
      }

      return searchFactory.load(this.search, this.searchParams)
        .then((search) => {
          const { results_count: count } = search;
          this.performed = true;
          this.resultsCount = count;
          this.$set(this.resultsCache, cacheKey, search);
          return search;
        });
    },
  },
};
