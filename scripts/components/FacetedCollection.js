import SlideUpDown from 'vue-slide-up-down';
import debounce from 'lodash/debounce';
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
      itemsCount: this.collection.products_count,
      page: 1,
      sortBy: this.collection.sort_by || this.collection.default_sort_by,
      siteHeaderHeight: '200px',
    };
  },
  computed: {
    activeFacetsValues() {
      return Object.values(this.activeFacets).reduce(
        (previousValue, currentValue) => previousValue.concat(currentValue), [],
      );
    },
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
    // DV. Just commenting this for now.
    // Impressions will be tracked using data attributes rather than impressions
    /*
      window.dataLayer.push({
        event: 'view_item_list_wf',
        ecommerce: {
          item_list_name: this.collection.title,
          items: this.products.map((product) => ({
            item_id: product?.variants[0].sku,
            item_name: product.title,
            affiliation: 'Wild Fork Web',
            currency: 'MXN',
            discount: 0,
            index: product.position,
            item_brand: 'Wild Fork',
            item_category: product.tags[0].replace('category_', ''),
            item_category2: product.tags[0].replace('class_'),
            item_category3: product.reviews_average,
            item_category4: product.reviews_count,
            item_list_name: this.collection.title,
            item_variant: `${product.net_weight} ${product.weight_unit}`,
            price: product.price.toFixed(2) / 100,
          })),
        },
      });
  */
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
  mounted() {
    this.setHeaderHeight();
    window.addEventListener('resize', this.setHeaderHeight);
  },
  destroyed() {
    window.removeEventListener('resize', this.setHeaderHeight);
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
    removeFilter(value) { // TODO: Re-engineer this naive solution. It is very messy.
      const facetsWithActiveValues = Object.entries(this.activeFacets).filter(
        (entry) => entry[1].length > 0,
      );
      let facetName = '';
      let facetIndex = -1;

      // eslint-disable-next-line no-plusplus
      for (let i = 0; i < facetsWithActiveValues.length; i++) {
        const currentFacet = facetsWithActiveValues[i];
        const indexOfValue = currentFacet[1].indexOf(value);

        if (indexOfValue > -1) {
          [facetName] = currentFacet;
          facetIndex = indexOfValue;
          break;
        }
      }

      this.activeFacets[facetName].splice(facetIndex, 1);
    },
    /**
     * Look through the url search params and apply any filters that might be set
     */
    loadFiltersFromParams() {
      const searchParams = new URLSearchParams(window.location.search);

      searchParams.forEach((value, key) => {
        if (!this.activeFacets[key]) return;

        const facetValues = value.split(',');
        facetValues.forEach((val) => this.activeFacets[key].push(val));
      });
    },
    /**
     * Search Algolia for the list of facet and values that
     * can be applied to the current collection.
     */
    initFacets() {
      this.search().then(({ facets }) => {
        this.allFacets = facets;
        this.loadFiltersFromParams();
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
          this.itemsCount = count;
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

      if (menu) {
        this.isNavOpen = false;
      }
    },
    /**
     * Clear the results cache
     * Reset to the first page
     */
    resetResults() {
      this.updateUrlParams();
      this.resultsCache = [];
      this.page = 1;
    },
    /**
     * Check what facets are active and update the url params to reflect that
     */
    updateUrlParams() {
      const url = new URL(window.location);

      Object.entries(this.activeFacets).forEach(([key, val]) => {
        val.length ? url.searchParams.set(key, val) : url.searchParams.delete(key);
      });

      window.history.replaceState({}, '', url.toString());
    },
    openFilters() {
      this.isFacetsOpen = true;
      document.body.classList.add('layout--no-scroll');
    },
    closeFilters() {
      this.isFacetsOpen = false;
      document.body.classList.remove('layout--no-scroll');
    },
    // eslint-disable-next-line func-names
    setHeaderHeight: debounce(function () {
      this.siteHeaderHeight = `${document.querySelector('.site-header').offsetHeight}px`;
    }, 20),
  },
};
