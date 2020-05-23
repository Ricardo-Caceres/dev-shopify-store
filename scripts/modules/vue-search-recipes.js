((theme, Vue, $) => {
  const DEFAULT_INDEX = theme.algolia_config.prefix + 'articles';

  Vue.directive('$model', {
    bind: function (el, binding, vnode) {
      el.oninput = () => (vnode.context[binding.expression] = el.value)
    }
  });

  function init() {
    const vueBlogSearch = document.querySelector('.vue-blog-search');

    if (!vueBlogSearch) {
      return;
    }

    const searchClient = algoliasearch(theme.algolia_config.id, theme.algolia_config.key);

    new Vue({
      el: vueBlogSearch,
      delimiters: ['${', '}'],
      data: {
        query: '',
        hits: [],
        totalArticles: 0
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, DEFAULT_INDEX, {
          facets: ['blog.handle'],
        });
        this.helper.setQueryParameter('hitsPerPage', 18);
        this.helper.addFacetRefinement('blog.handle', theme.blog_search_config.handle)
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

          this.throttledSearch();
        }
      },
      methods: {
        search() {
          this.helper.search();
        },
        loadMore() {
          this.helper.setQueryParameter('hitsPerPage', 6);
          this.helper.nextPage();
          this.helper.search();
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
