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
      isLoading: false,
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

        if ((this.search.types[0] === 'product') && (pages.length > 0)) {
          const items = [];
          pages.forEach((item, ind) => {
            const convertedPrice = item.price / 100;
            const numberPrice = Number.parseFloat(convertedPrice).toFixed(2);
            items.push({
              item_id: item?.variants[0].sku,
              item_name: item.title,
              affiliation: 'Wild Fork Web',
              coupon: '',
              currency: 'MX',
              discount: 0,
              index: ind,
              item_brand: item.vendor || 'Wild Fork',
              item_category: item?.tags[0].split('category_').join(''),
              item_category2: item?.tags[1].split('class_').join(''),
              item_category3: item.reviews_average,
              item_category4: item.reviews_count,
              item_variant: item.product_weight,
              location_id: '',
              price: numberPrice,
              quantity: 1,
            });
          });
          // DV. Just commenting this for now.
          /* const notification = {
            event: 'view_item_list_wf',
            ecommerce: {
              item_list_name: 'search products',
              items,
            },
          };
          */
          // Impressions will be tracked using data attributes rather than impressions
          // window.dataLayer.push(notification);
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
      this.isLoading = true;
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
          this.isLoading = false;
          return search;
        });
    },
  },
};
