import searchFactory from '../objects/Search/Factory';
import SearchResults from '../components/SearchResults';

/** @constant {Array} searchTypes - Implemented search types */
const searchTypes = ['product', 'favorite', 'article'];

export default {
  name: 'SearchPage',
  components: {
    SearchResults,
  },
  data: {
    searchByType: {},
  },
  /**
   * Parse the URL to populate the search objects
   * Creates a search object per type
   */
  created() {
    const url = new URL(window.location.href);
    const terms = url.searchParams.get('q');
    if (terms) {
      let types = url.searchParams.get('type') || '';
      types = types.split(',').filter((type) => searchTypes.indexOf(type) >= 0);
      if (!types.length) {
        types = searchTypes;
      }
      this.searchByType = types.reduce((searches, type) => ({
        ...searches,
        [type]: searchFactory.create({ terms, types: [type] }),
      }), this.searchByType);
    }
  },
};
