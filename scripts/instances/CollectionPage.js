import { facetedCollectionFactory as collectionFactory } from '../objects/Collection/Factory';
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
