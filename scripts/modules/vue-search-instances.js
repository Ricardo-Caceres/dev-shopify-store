((theme, Vue, $) => {
  const DEFAULT_INDEX = theme.algolia_config.prefix + 'products';

  Vue.directive('$model', {
    bind: function (el, binding, vnode) {
      el.oninput = () => (vnode.context[binding.expression] = el.value)
    }
  });

  Vue.directive('search-dropdown', {
    bind(el, binding, vnode) {
      el.dropdownBlur = event => {
        if (!el.contains(event.target)) {
          vnode.context[binding.expression] = false;
        }
      };
      document.addEventListener('click', el.dropdownBlur);
    },
    unbind(el, binding, vnode) {
      document.removeEventListener('click', el.dropdownBlur);
    }
  });

  Vue.directive('search-dropdown-content', {
    inserted(el) {
      el.$el = $(el);
    },
    update(el, binding) {
      if (binding.oldValue !== binding.value) {
        if (binding.value) {
          el.$el.slideDown(200);
        } else {
          el.$el.slideUp(200);
        }
      }
    }
  });

  function init() {
    const searchClient = algoliasearch(theme.algolia_config.id, theme.algolia_config.key);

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
    });

    class SearchState {
      constructor() {
        this._page = parseInt(theme.utils.getURLParams().page) - 1 || 0;
        this._index = theme.utils.getURLParams().sort || DEFAULT_INDEX;
        this.filters = theme.collection_search_config.filters;

        let filter_facets = this.filters.map(filter => filter.facet);
        let collection_handle = theme.collection_search_config.collection;

        // Setup the helper
        this.helper = algoliasearchHelper(searchClient, this.index, {
          facets: ['collections', ...filter_facets]
        });

        // Setup the initial search parameters
        this.helper.setQueryParameter('hitsPerPage', 24);
        this.helper.addFacetRefinement('collections', collection_handle);
        this.helper.setPage(this.page);
      }

      get index() {
        return this._index;
      }

      set index(value) {
        if (this._index === value) {
          return;
        }

        this._index = value;
        this._page = 0;
        this.helper.setIndex(value);
        this.helper.search();
      }

      get page() {
        return this._page;
      }

      set page(value) {
        if (this._page === value) {
          return;
        }

        this._page = value;
        this.helper.setPage(value);
        this.helper.search();
      }
    }

    const search_state = new SearchState();
    const refinements_store = {};

    /**
     * Create the vue instance for the collection page
     * tiles and pagination
     */
    new Vue({
      el: '.vue-collection-results',
      data: {
        handle: theme.collection_search_config.collection,
        infinite: false,
        hits: [],
        hits_count: -1,
        nbPages: 0,
        sort_orders: theme.collection_search_config.sort_orders,
        sort_open: false,
        menu_open: false,
        filters: theme.collection_search_config.filters,
        algolia_facets: [],
        refinements_store,
        search_state
      },
      computed: {
        page: {
          get() {
            return search_state.page + 1;
          },
          set(value) {
            search_state.page = value - 1;
          }
        },
        index: {
          get() {
            return search_state.index;
          },
          set(value) {
            search_state.index = value;
          }
        },
        searchState() {
          return {
            page: this.page,
            index: this.index,
            facets: this.refinements_store
          };
        },
        /**
         * Compute the current URL parameters as
         * an object
         */
        routingParams() {
          let params = {};

          if (this.index !== DEFAULT_INDEX) {
            params.sort = this.index;
          }

          if (!this.infinite && this.page > 1) {
            params.page = this.page;
          }

          return params;
        },
        facets() {
          return this.filters.reduce((acc, cur) => {
            let algolia_facet = this.algolia_facets.find(facet => facet.name === cur.facet);

            if (algolia_facet) {
              acc.push({
                facet: cur.facet,
                title: cur.title,
                refinements: algolia_facet.data
              });
            }
            return acc;
          }, []);
        },
        selected_sort_title() {
          let current_sort = this.sort_orders.find(sort => sort.index === this.index);
          return current_sort ? current_sort.title : '';
        }
      },
      created() {

        //this.page = parseInt(theme.utils.getURLParams().page) || 1;
        //this.index = theme.utils.getURLParams().sort || DEFAULT_INDEX;


        console.log('initial page');


        // this.helper.searchOnce({}).then(({content}) => {
        //   console.log(content);
        // });

        // Create the result listner, update the hits,
        // hits_count, and number of pages
        this.search_state.helper.on('result', (event) => {
          if (event.results.page === 0 || !this.infinite) {
            this.scrollIntoView();
            this.hits = event.results.hits;
          } else {
            this.hits = this.hits.concat(event.results.hits);
          }

          this.hits_count = event.results.nbHits;
          this.nbPages = event.results.nbPages;
          this.algolia_facets = event.results.facets;
        });

        // Trigger the search
        this.search_state.helper.search();

        // Setup trottled functions
        this.trottledScrollCheck = $.throttle(250, this.checkScroll);
        this.trottledURLParamUpdate = $.throttle(250, this.updateParams);
      },
      mounted() {
        this.id = this._uid;
      },
      updated() {
        // Update the lazy load instance to
        // lazy load the product tile images
        this.$nextTick(function () {
          theme.lazy_load_instance.update();
        });
      },
      methods: {
        next() {
          this.goToPage(this.page + 1);
        },
        previous() {
          this.goToPage(this.page - 1);
        },
        /**
         * Set a new page to trigger a search
         * @param {Number} page - New page
         */
        goToPage(page) {
          this.page = theme.utils.coerce(page, 1, this.nbPages);
        },
        viewAll() {
          this.togglePagination(true);
        },
        paginate() {
          this.togglePagination(false);
        },
        /**
         * Set pagination mode and page to trigger a search
         * @param {Boolean} infinite - Whether infinite mode should be enabled
         */
        togglePagination(infinite) {
          this.infinite = infinite;
          this.page = 1;
        },
        /**
         * Check if the user's scrolled past the threshold
         * and load the next page
         */
        checkScroll() {
          if ((window.pageYOffset + window.innerHeight) > (this.$el.offsetTop + this.$el.offsetHeight - 800)) {
            this.next();
          }
        },
        /**
         * Update the URL parameters for the current search
         */
        updateParams() {
          theme.utils.setURLParams(this.routingParams, {
            clear: true
          });
        },
        /**
         * Scroll the main container into view
         */
        scrollIntoView() {
          let top = this.$el.offsetTop;
          if ((window.pageYOffset - top) > window.innerHeight) {
            window.scroll({
              top: top - 200,
              left: 0,
              behavior: 'smooth'
            });
          }
        },
        toggleSortDropdown() {
          this.sort_open = !this.sort_open;
        },
        toggleMenu() {
          this.menu_open = !this.menu_open;
        }
      },
      watch: {
        searchState(value) {
          console.log('state updated', value, 'page', value.page - 1);
          //this.helper.setIndex(value.index);
          //this.helper.setPage(value.page - 1);
          //console.log('state updated to', this.helper.getPage());
          //console.log('state check to', this.helper.getPage());

          //this.helper.search();
        },
        infinite(value) {
          if (value) {
            document.addEventListener('scroll', this.trottledScrollCheck);
          } else {
            document.removeEventListener('scroll', this.trottledScrollCheck);
          }
        },
        routingParams() {
          this.trottledURLParamUpdate();
        }
      }
    })
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
