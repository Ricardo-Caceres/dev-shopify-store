import { facetedCollectionFactory as collectionFactory } from '../objects/Collection/Factory';
import CustomerRepository from '../objects/Customer/Repository';
import FacetedCollection from '../components/FacetedCollection';

/**
 * Extract data provided by Liquid
 *
 * @constant {object} initialCollection - Current collection data
 * @constant {object} searchConfig - Filters and sorting settings
 */
const {
  collection: initialCollection,
  collection_search_config: searchConfig,
} = window.theme;

/**
 * Create collection with filters and sort options
 *
 * @param {object} collectionData - Collection data
 * @returns {object} Collection instance
 */
const initCollection = (collectionData) => collectionFactory.create({
  ...collectionData,
  ...searchConfig,
});

/**
 * The main Vue instance for the collection page.
 */
export default {
  name: 'CollectionPage',
  components: {
    FacetedCollection,
  },
  data: {
    collection: initCollection(initialCollection),
    customer: CustomerRepository.getCustomer(),
  },
  computed: {
    /**
     * Customer-specific product handles
     * Required to load products in the favorites and previously-ordered collections
     *
     * @returns {Array} Product handles
     */
    productHandles() {
      let handles;
      switch (this.collection.handle) {
        case 'favorites':
          handles = this.customer.favorites;
          break;
        case 'previously-ordered':
          handles = this.customer.previously_ordered;
          break;
        default:
          handles = [];
          break;
      }
      return handles;
    },
  },
  methods: {
    /**
     * Update the collection data when another collection is requested
     *
     * @param {object} collectionData - Updated collection data
     */
    initCollection(collectionData) {
      this.collection = initCollection(collectionData);
    },
  },
};
