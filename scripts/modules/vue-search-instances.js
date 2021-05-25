((theme, Vue, $) => {
  const DEFAULT_INDEX = theme.algolia_config.prefix + 'products';
  const DEFAULT_ARTICLE_INDEX = theme.algolia_config.prefix + 'articles';

  Vue.directive('$model', {
    bind: function (el, binding, vnode) {
      el.oninput = () => (vnode.context[binding.expression] = el.value)
    }
  });

  // A directive to set the binding's value to false
  // when the user clicks outside of the directive's element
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

  // Apply jQuery's slide down or up based on
  // the value of the bound value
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

    // A basic object store to share
    // the search query across components
    const headerSearchState = {
      query: ''
    };
    const headerSearch = document.querySelectorAll('.vue-header-search');

    headerSearch.forEach(search => {
      new Vue({
        name: 'search',
        el: search,
        data: {
          hits: [],
          product_index: DEFAULT_INDEX,
          article_index: DEFAULT_ARTICLE_INDEX,
          algolia_client: searchClient,
          search_state: headerSearchState
        },
        computed: {
          query: {
            get() {
              return this.search_state.query;
            },
            set(value) {
              this.search_state.query = value;
            }
          }
        },
        methods: {
          // When the user submits the search box, check
          // if they've entered a keyword that's a candidate
          // for a redirect, and redirect the user
          submitSearch(event) {
            if (!theme.search_redirects) {
              return;
            }

            let query = this.query.trim().toLowerCase();

            for (let redirect of theme.search_redirects) {
              if (redirect.keywords.indexOf(query) > -1) {
                window.location.href = redirect.url;
                event.preventDefault();
                return;
              }
            }
          }
        }
      });
    });

    /**
     * A mixin to be used by instances on
     * search pages. The instance must define
     * index and hits_per_page in their data.
     */
    const search_page_mixin = {
      data: {
        query: theme.utils.getURLParams().q,
        hits: null,
        hits_count: 0
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, this.index, {
          facets: ['tags']
        });
        this.helper.setQueryParameter('hitsPerPage', this.hits_per_page);
        this.helper.addExclude('tags', 'search_exclude');
        this.helper.on('result', (event) => {
          this.hits = this.hits || [];
          this.hits = this.hits.concat(event.results.hits);
          this.hits_count = event.results.nbHits;
        });
        this.helper.setQuery(this.query);
        this.helper.search();
      },
      methods: {
        loadMore() {
          this.helper.nextPage();
          this.helper.search();
        }
      }
    }

    const searchResults = document.querySelector('.vue-search-results');

    if(searchResults) {
      /**
       * The vue instance for the product results on
       * the search page
       */
      new Vue({
        el: searchResults,
        mixins: [search_page_mixin],
        data: {
          index: DEFAULT_INDEX,
          hits_per_page: 9
        },
        updated() {
          this.$nextTick(function () {
            theme.lazy_load_instance.update();
          });
        }
      });
    }

    const articleSearchResults = document.querySelector('.vue-article-search-results');

    if(articleSearchResults) {
      /**
       * The vue instance for the article results on
       * the search page
       */
      new Vue({
        el: articleSearchResults,
        mixins: [search_page_mixin],
        data: {
          index: DEFAULT_ARTICLE_INDEX,
          hits_per_page: 3
        }
      });
    }

    const collectionResults = document.querySelector('.vue-collection-results');

    if(collectionResults) {
      const search_state = new theme.SearchState(searchClient, DEFAULT_INDEX);

      /**
       * Create the vue instance for the collection page
       * tiles and pagination
       */
      new Vue({
        el: collectionResults,
        data: {
          handle: theme.collection_search_config.collection,
          infinite: false,
          hits: [],
          hits_count: -1,
          nbPages: 0,
          sort_orders: theme.collection_search_config.sort_orders,
          sort_open: false,
          filters_open: false,
          subcollections_open: window.innerWidth >= 720 ? true : false,
          filters_active: false,
          filters_flyout_open: false,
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

          if ("named_tags.class" in this.search_state.initial_facets) { // check if collection is loaded with filters in url params
            this.filters_active = true;
          }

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

          this.$scroll_target = $('html, body');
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
              this.$scroll_target.animate({
                scrollTop: top - 200
              }, 400);
            }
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

            this.filters_active = params.facets ? true : false;

            return params;
          },
          toggleSubCollectionMenu() {
            if (this.subcollections_open) {
              this.subcollections_open = false;
            } else {
              this.subcollections_open = true;
              this.filters_open = false;
              this.sort_open = false;
            }
          },
          toggleFiltersMenu(filters_opened) {
            if (filters_opened) {
              this.filters_open = true;
              this.subcollections_open = false;
              this.sort_open = false;
            } else {
              this.filters_open = false;
            }
          },
          toggleSortMenu() {
            if (this.sort_open) {
              this.sort_open = false;
            } else {
              this.sort_open = true;
              this.filters_open = false;
              this.subcollections_open = false;
            }
          },
          openFiltersMobile() {
            this.filters_flyout_open = !this.filters_flyout_open;
          },
          closeFiltersMobile() {
            this.filters_flyout_open = false;
          },
          clearFilters() {
            document.querySelectorAll('.collection-toolbar .collection-facet__input').forEach(input => {
              if (input.checked) input.click();
            })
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
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
