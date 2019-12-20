((theme, Vue, $) => {
  const DEFAULT_INDEX = 'shopify_articles';

  Vue.directive('$model', {
    bind: function (el, binding, vnode) {
      el.oninput = () => (vnode.context[binding.expression] = el.value)
    }
  });

  function init() {
    const searchClient = algoliasearch('BXPAJMX7R1', '4f9f2bc12d11216e691d44bb70c24c65');

    new Vue({
      el: '.vue-blog-search',
      delimiters: ['${', '}'],
      data: {
        query: '',
        hits: [],
        totalArticles: 0
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, DEFAULT_INDEX);
        this.helper.setQueryParameter('hitsPerPage', 3);
        this.helper.on('result', (event) => {
          this.totalArticles = event.results.nbHits;
          if(event.results.page === 0) {
            this.hits = [];
          }
          this.hits = this.hits.concat(event.results.hits);
        });

        this.throttledSearch = $.throttle(200, this.search);
      },
      mounted() {
        this.helper.search();
      },
      watch: {
        query() {
          this.helper.setQuery(this.query);

          this.helper.search();
        }
      },
      methods: {
        search() {
          this.helper.search();
        },
        loadMore() {
          this.helper.nextPage();
          this.helper.search();
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
