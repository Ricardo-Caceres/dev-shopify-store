((theme, Vue, $) => {
  const DEFAULT_INDEX = 'shopify_products';

  Vue.directive('$model', {
    bind: function (el, binding, vnode) {
      el.oninput = () => (vnode.context[binding.expression] = el.value)
    }
  });

  function init() {
    const searchClient = algoliasearch('BXPAJMX7R1', '4f9f2bc12d11216e691d44bb70c24c65');

    new Vue({
      el: '.vue-search-recipes',
      data: {
        query: '',
        hits: []
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, DEFAULT_INDEX);
        this.helper.setQueryParameter('hitsPerPage', 6);
        this.helper.on('result', (event) => {
          this.hits = event.results.hits;
        });

        this.throttledSearch = $.throttle(200, this.search);
      },
      watch: {
        query() {
          this.helper.setQuery(this.query);
          this.throttledSearch();
        }
      },
      methods: {
        search() {
          this.helper.search();
        }
      }
    });

    new Vue({
      el: '.vue-search-results',
      data: {
        query: theme.utils.getURLParams().q,
        hits: null,
        hits_count: 0
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, DEFAULT_INDEX);
        this.helper.setQueryParameter('hitsPerPage', 9);
        this.helper.on('result', (event) => {
          this.hits = this.hits || [];
          this.hits = this.hits.concat(event.results.hits);
          this.hits_count = event.results.nbHits;
        });
        this.helper.setQuery(this.query);
        this.helper.search();
      },
      updated() {
        this.$nextTick(function () {
          theme.lazy_load_instance.update();
        });
      },
      methods: {
        loadMore() {
          this.helper.nextPage();
          this.helper.search();
        }
      }
    })
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
