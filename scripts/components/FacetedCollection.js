import SlideUpDown from 'vue-slide-up-down';
import Pagination from './Pagination';
import ProductTile from './ProductTile';
import SearchFacet from './SearchFacet';
import SortMenu from './SortMenu';
import PromoTile from './PromoTile';
import {
  facetedCollectionFactory as collectionFactory,
  facetedCollectionFactoryWithPromos as collectionFactoryWithPromos,
} from '../objects/Collection/Factory';

const setupActiveFacets = (facets) => facets.reduce((activeFacets, facet) => ({
  ...activeFacets,
  [facet.name]: [],
}), {});

/**
 * Faceted collection component definition
 * Retrieve an updated collection and product list from Algolia.
 * A collection nav can be used to switch between sibling collections.
 * Filter, Sort, and Pagination components modify the search parameters
 * and update the list of products.
 */
export default {
  components: {
    'nosto-slider': () => import(/* webpackChunkName: "nosto-slider" */ '../components/NostoSlider'),
    Pagination,
    'product-slider': () => import(/* webpackChunkName: "product-slider" */ '../components/ProductSlider'),
    ProductTile,
    SearchFacet,
    SlideUpDown,
    SortMenu,
    PromoTile,
  },
  props: {
    collection: {
      type: Object,
      required: true,
    },
    limit: {
      type: Number,
      default: 12,
    },
    productHandles: {
      type: Array,
      default: () => [],
    },
    onPlp: {
      type: Boolean,
      default: false,
    },
    emptyMessage: String,
  },
  data() {
    return {
      activeFacets: setupActiveFacets(this.collection.all_facets),
      allFacets: this.collection.all_facets,
      currentFacets: this.collection.facets,
      isFacetsOpen: false, // Whether the facets flyout is open
      loaded: false,
      openedSubMenu: '', // The currently opened submenu
      isNavOpen: false,
      resultsCache: [],
      productsCount: this.collection.products_count,
      page: 1,
      sortBy: this.collection.sort_by || this.collection.default_sort_by,
    };
  },
  computed: {
    activeFacetsCount() {
      return Object.values(this.activeFacets).reduce((count, values) => count + values.length, 0);
    },
    /**
     * @returns {boolean} Is any filter current applied?
     */
    isFilterActive() {
      return this.activeFacetsCount > 0;
    },
    /**
     * Combines products and promos from results cache
     * Splice the array given the promo tile position provided by the section
     * Pages not loaded are filled with undefined values
     *
     * @returns {Array} Content objects
     */
    content() {
      const pages = this.products;
      const promosContent = this.promos;

      promosContent.forEach((promo) => {
        pages.splice(promo.tilePosition - 1, 0, promo);
      });

      return pages;
    },
    /**
     * Get promo from results cache
     * Pages not loaded are filled with undefined values
     *
     * @returns {Array} Promo objects
     */
    promos() {
      let pages = [];
      for (let page = 0; page < this.resultsCache.length; page += 1) {
        if (page in this.resultsCache) {
          pages = this.resultsCache[page].promos;
        } else {
          pages = pages.concat(new Array(this.limit).fill());
        }
      }

      return pages;
    },
    /**
     * Get product from results cache
     * Pages not loaded are filled with undefined values
     * Adding position value to the products from the initial product array for algolia
     *
     * @returns {Array} Promo objects
     */
    products() {
      let pages = [];
      for (let page = 0; page < this.resultsCache.length; page += 1) {
        if (page in this.resultsCache) {
          const productWithPositionValue = this.resultsCache[page].products.reduce(
            (acc, currentValue, index) => {
              currentValue.position = index + 1;
              return acc.concat(currentValue);
            }, [],
          );
          pages = pages.concat(productWithPositionValue);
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
        handle: this.collection.handle,
        products: this.productHandles,
        all_facets: this.collection.all_facets,
        facets: this.activeFacets,
        limit: this.limit,
        page: this.page,
        sort_by: this.sortBy,
      };
    },
  },
  /**
   * Perform an intial query
   */
  created() {
    this.initFacets();

    if (this.$mq.desktop || (this.$mq.tablet_w && !this.$mq.tablet)) {
      this.isNavOpen = true;
    }
  },
  watch: {
    /**
     * When changing the active facets,
     * reset to the first page
     */
    activeFacets: {
      handler: 'resetResults',
      deep: true,
    },
    /**
     * When changing the collection
     * reload the facet values
     */
    'collection.handle': ['clearRefinements', 'resetResults', 'initFacets'],
    /**
     * When changing the sort order,
     * reset to the first page
     */
    sortBy: 'resetResults',
    /**
     * Trigger a search if any parameters are updated
     */
    searchParams: {
      handler: 'search',
      deep: true,
    },
  },
  methods: {
    /**
     * Search Algolia for the list of facet and values that
     * can be applied to the current collection.
     */
    initFacets() {
      this.search().then(({ facets }) => {
        this.allFacets = facets;
      });
    },
    /**
     * Load the collection with the currently applied settings
     *
     * @returns {Promise.<object>} Loaded collection
     */
    search() {
      const { page } = this.searchParams;
      const cacheKey = page - 1;
      const factory = this.onPlp ? collectionFactoryWithPromos : collectionFactory;

      if (this.resultsCache[cacheKey]) {
        return Promise.resolve(this.resultsCache[cacheKey]);
      }

      return factory.load(this.collection, this.searchParams)
        .then((collection) => {
          const { facets, products_count: count } = collection;
          this.currentFacets = facets;
          this.productsCount = count;
          this.$set(this.resultsCache, cacheKey, collection);
          this.loaded = true;
          return collection;
        });
    },
    /**
     * Update the collection with the provided object.
     * This is used by linked list navigation to set the object
     * from a linked list item.
     * Resets facets and reloads the query.
     *
     * @param {object} collectionData - The new collection information to apply
     */
    updateCollection(collectionData) {
      this.$emit('update-collection', collectionData);
    },
    /**
     * Clears all currently applied facet refinemnets
     */
    clearRefinements() {
      this.activeFacets = setupActiveFacets(this.collection.all_facets);
    },
    /**
     * Toggle the collection navigation menu
     */
    toggleNavMenu() {
      this.isNavOpen = !this.isNavOpen;
    },
    /**
     * Set the specified menu to be open
     *
     * @param {string} menu - Menu to open
     */
    openSubMenu(menu) {
      this.openedSubMenu = menu;

      // close nav menu on mobile when opening submenu
      if (menu && (this.$mq.tablet || this.$mq.phone)) {
        this.isNavOpen = false;
      }
    },
    /**
     * Clear the results cache
     * Reset to the first page
     */
    resetResults() {
      this.resultsCache = [];
      this.page = 1;
    },
    openFilters() {
      this.isFacetsOpen = true;
      document.body.classList.add('layout--no-scroll');
    },
    closeFilters() {
      this.isFacetsOpen = false;
      document.body.classList.remove('layout--no-scroll');
    },
  },
};
