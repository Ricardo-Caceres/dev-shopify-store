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
        // console.log('chekcing blur')
        if (!el.contains(event.target)) {
          // console.log('not in blur', binding.expression);
          // console.log('target', vnode[binding.expression]);
          // console.log('vnode', vnode);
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
    bind(el) {
      // el.calculateHeight = $.throttle(200, () => {
      //   el.style.height = el.scrollHeight + 'px';
      // });

      // window.addEventListener('resize', el.calculateHeight);

    },
    inserted(el) {
      el.$el = $(el);
      //el.calculateHeight();
    },
    update(el, binding) {
      // console.log('old then new values for', binding.expression, binding.oldValue, binding.value);
      if (binding.oldValue !== binding.value) {
        // el.calculateHeight();
        console.log('Updated value', binding.value, 'old', binding.oldValue, 'for', binding.expression);
        if (binding.value) {
          el.$el.slideDown(200);
        } else {
          el.$el.slideUp(200);
        }
      }
    },
    unbind(el) {
      // window.removeEventListener('resize', el.calculateHeight);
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
    })

    /**
     * Create the vue instance for the collection page
     * tiles and pagination
     */
    new Vue({
      el: '.vue-collection-results',
      data: {
        page: parseInt(theme.utils.getURLParams().page) || 1,
        infinite: false,
        current_index: theme.utils.getURLParams().sort || DEFAULT_INDEX,
        hits: [],
        hits_count: -1,
        handle: '',
        nbPages: 0,
        sort_orders: theme.collection_search_config.sort_orders,
        sort_open: false,
        menu_open: false,
        filters: theme.collection_search_config.filters,
        algolia_facets: []
      },
      computed: {
        index: {
          get() {
            return this.current_index;
          },
          set(value) {
            if (value === this.current_index) {
              return;
            }

            this.current_index = value;
            this.page = 1;
          }
        },
        searchState() {
          return {
            page: this.page,
            index: this.index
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
      mounted() {
        this.handle = this.$el.dataset.collectionHandle;
        this.id = this._uid;

        let filter_facets = this.filters.map(filter => filter.facet);

        // Setup the helper
        this.helper = algoliasearchHelper(searchClient, this.index, {
          facets: ['collections', ...filter_facets]
        });

        // Setup the initial search parameters
        this.helper.setQueryParameter('hitsPerPage', 24);
        this.helper.addFacetRefinement('collections', this.handle);
        this.helper.setPage(this.page - 1);

        // Create the result listner, update the hits,
        // hits_count, and number of pages
        this.helper.on('result', (event) => {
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
        this.helper.search();

        // Setup trottled functions
        this.trottledScrollCheck = $.throttle(250, this.checkScroll);
        this.trottledURLParamUpdate = $.throttle(250, this.updateParams);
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
          this.helper.setPage(value.page - 1);
          this.helper.setIndex(value.index);
          this.helper.search();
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
