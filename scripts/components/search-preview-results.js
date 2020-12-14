((theme, Vue) => {
  /**
   * A component for a search on a specific index.
   * This is useful in the header where a search is
   * performed on multiple indices simultaneously.
   * (For example searching products and articles
   * at the same time).
   * The query will be set in the search_state
   * property and this component will search the
   * provided index with the provided properties.
   */
  Vue.component('search-preview-result', {
    props: {
      hit_type: { type: String, required: true },
      index: { type: String, required: true },
      algolia_client: { type: Object, required: true},
      search_state: { type: Object, required: true },
      hits_per_page: { type: Number, required: true }
    },
    data() {
      return {
        hits: []
      };
    },
    computed: {
      query() {
        return this.search_state.query;
      }
    },
    created() {
        this.helper = algoliasearchHelper(this.algolia_client, this.index, {
          facets: ['tags']
        });
        this.helper.setQueryParameter('hitsPerPage', this.hits_per_page);
        this.helper.addExclude('tags', 'search_exclude');
        this.helper.on('result', (event) => {
          this.hits = event.results.hits;
        });

        this.throttledSearch = $.throttle(200, this.search);
    },
    methods: {
      search() {
        this.helper.search();
      }
    },
    watch: {
      query() {
        this.helper.setQuery(this.query);
        this.throttledSearch();
      }
    },
    template: '#vue-search-preview-results'
  });
})((window.theme = window.theme || {}), window.Vue);
