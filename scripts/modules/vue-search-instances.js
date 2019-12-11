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

    class Refinement {
      constructor(facet, refinement, refined, state) {
        this.facet = facet;
        this.refinement = refinement;
        this._refined = refined;
        this.state = state;
      }

      get refined() {
        return this._refined;
      }

      set refined(value) {
        this._refined = value;

        this.state.toggleRefinement(this.facet, this.refinement, value);
      }
    }

    class SearchState {
      constructor() {
        let url_parameters = theme.utils.getURLParams();
        this._page = parseInt(url_parameters.page) - 1 || 0;
        this._index = url_parameters.sort || DEFAULT_INDEX;
        this.filters = theme.collection_search_config.filters;
        this.facets = [];
        this.initial_facets = url_parameters.facets ? this.decodeInitialRefinements(url_parameters.facets) : {};

        let filter_facets = this.filters.map(filter => filter.facet);
        let collection_handle = theme.collection_search_config.collection;

        // Setup the helper
        this.helper = algoliasearchHelper(searchClient, this.index, {
          facets: ['collections'],
          disjunctiveFacets: filter_facets
        });

        // Setup the initial search parameters
        this.helper.setQueryParameter('hitsPerPage', 24);
        this.helper.addFacetRefinement('collections', collection_handle);

        this.helper.searchOnce({}).then(({content}) => {
          this.initFacets(content.disjunctiveFacets);
        });

        for (const facet in this.initial_facets) {
          this.initial_facets[facet].forEach(refinement => {
            this.helper.addDisjunctiveFacetRefinement(facet, refinement);
          })
        }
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

      decodeInitialRefinements(facets) {
        return facets.split(':').reduce((accumulated_facets, current_facet) => {
          let facet_parts = current_facet.split('=');
          accumulated_facets[facet_parts[0]] = facet_parts[1].split(',');

          return accumulated_facets;
        }, {});
      }

      initFacets(facets) {
        console.log('initing facets', facets);
        this.facets = this.filters.reduce((acc, cur) => {
          let algolia_facet = facets.find(facet => facet.name === cur.facet);

          if (algolia_facet) {
            console.log(algolia_facet);
            acc.push({
              facet: cur.facet,
              title: cur.title,
              refinements: Object.keys(algolia_facet.data).map(refinement => {
                let refined = this.initial_facets[cur.facet] && this.initial_facets[cur.facet].indexOf(refinement) > -1;
                return new Refinement(cur.facet, refinement, refined, this)
              })
            });
          }
          return acc;
        }, []);
      }

      toggleRefinement(facet, refinement, refined) {
        if (refined) {
          this.helper.addDisjunctiveFacetRefinement(facet, refinement);
        } else {
          this.helper.removeDisjunctiveFacetRefinement(facet, refinement);
        }

        this._page = 0;
        this.helper.search();
      }
    }

    const search_state = new SearchState();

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
        algolia_facets: [],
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
        facets() {
          return this.search_state.facets;
        },
        selected_sort_title() {
          let current_sort = this.sort_orders.find(sort => sort.index === this.index);
          return current_sort ? current_sort.title : '';
        }
      },
      created() {
        // Setup trottled functions
        this.trottledScrollCheck = $.throttle(250, this.checkScroll);
        this.trottledURLParamUpdate = $.throttle(250, this.updateParams);

        this.search_state.helper.on('result', (event) => {
          if (event.results.page === 0 || !this.infinite) {
            this.scrollIntoView();
            this.hits = event.results.hits;
          } else {
            this.hits = this.hits.concat(event.results.hits);
          }

          this.hits_count = event.results.nbHits;
          this.nbPages = event.results.nbPages;
        });

        this.search_state.helper.on('change', this.trottledURLParamUpdate.bind(this));

        // Trigger the search
        this.search_state.helper.search();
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
          theme.utils.setURLParams(this.routingParams(), {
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

          let applied_facets = this.facets.reduce((accumulated_facets, current_facet) => {
            let applied_refinements = current_facet.refinements.reduce((accumulated_refinements, current_refinement) => {
              if (current_refinement.refined) {
                accumulated_refinements.push(encodeURIComponent(current_refinement.refinement));
              }
              return accumulated_refinements;
            }, []);

            if (applied_refinements.length > 0) {
              accumulated_facets.push(`${encodeURIComponent(current_facet.facet)}=${applied_refinements.join(',')}`)
            }

            return accumulated_facets;
          }, []);

          if (applied_facets.length > 0) {
            params.facets = applied_facets.join(':');
          }

          return params;
        }
      },
      watch: {
        infinite(value) {
          if (value) {
            document.addEventListener('scroll', this.trottledScrollCheck);
          } else {
            document.removeEventListener('scroll', this.trottledScrollCheck);
          }
        }
      }
    })
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
