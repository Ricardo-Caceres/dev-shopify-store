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
      el: '.vue-header-search',
      data: {
        query: '',
        hits: []
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, DEFAULT_INDEX);
        this.helper.setQueryParameter('hitsPerPage', 4);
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

    new Vue({
      el: '.vue-collection-results',
      data: {
        current_page: parseInt(theme.utils.getURLParams().page) || 1,
        current_infinite: false,
        hits: null,
        hits_count: 0,
        handle: '',
        nbPages: 0
      },
      mounted() {
        this.handle = this.$el.dataset.collectionHandle;
        this.helper = algoliasearchHelper(searchClient, DEFAULT_INDEX, {
          facets: ['collections']
        });
        this.helper.setQueryParameter('hitsPerPage', 24);
        this.helper.addFacetRefinement('collections', this.handle);
        this.helper.setPage(this.current_page - 1);

        this.helper.on('result', (event) => {
          if (event.results.page === 0 || !this.infinite) {
            this.hits = event.results.hits;
          } else {
            this.hits = this.hits.concat(event.results.hits);
          }

          this.hits_count = event.results.nbHits;
          this.nbPages = event.results.nbPages;
        });

        this.helper.search();

        this.trottledScrollCheck = $.throttle(250, this.checkScroll);
        this.trottledURLParamUpdate = $.throttle(250, this.updateParams);
      },
      updated() {
        this.$nextTick(function () {
          theme.lazy_load_instance.update();
        });
      },
      computed: {
        page: {
          get() {
            return this.current_page;
          },
          set(value) {
            const new_page = theme.utils.coerce(value, 1, this.nbPages);

            if (new_page == this.current_page) {
              return;
            }

            this.current_page = new_page;
            this.helper.setPage(this.current_page - 1);
            this.helper.search();
            this.scrollIntoView();
          }
        },
        infinite: {
          get() {
            return this.current_infinite;
          },
          set(value) {
            this.current_infinite = value;
            this.page = 1;

            if (this.current_infinite) {
              document.addEventListener('scroll', this.trottledScrollCheck);
              this.checkScroll();
            } else {
              document.removeEventListener('scroll', this.trottledScrollCheck);
            }
          }
        },
        routingParams() {
          if (this.infinite || this.page < 2) {
            return {};
          }
          return {
            page: this.page
          };
        }
      },
      methods: {
        next() {
          this.page++;
        },
        previous() {
          this.page--;
        },
        viewAll() {
          this.infinite = true;
        },
        paginate() {
          this.infinite = false;
        },
        checkScroll() {
          if ((window.pageYOffset + window.innerHeight) > (this.$el.offsetTop + this.$el.offsetHeight - 800)) {
            this.next();
          }
        },
        updateParams() {
          theme.utils.setURLParams(this.routingParams, {
            clear: true
          });
        },
        scrollIntoView() {
          let top = this.$el.offsetTop;
          if ((window.pageYOffset - top) > window.innerHeight) {
            window.scroll({
              top: top - 200,
              left: 0,
              behavior: 'smooth'
            });
          }
        }
      },
      watch: {
        routingParams() {
          this.trottledURLParamUpdate();
        }
      }
    })
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
