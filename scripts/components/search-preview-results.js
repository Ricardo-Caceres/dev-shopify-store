((theme, Vue) => {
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
        this.helper = algoliasearchHelper(this.algolia_client, this.index);
        this.helper.setQueryParameter('hitsPerPage', this.hits_per_page);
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
