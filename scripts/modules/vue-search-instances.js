((theme, Vue, $) => {
  const SCROLL_LOCK = 'is-search-results-open';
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
        name: 'main-nav-search',
        el: search,
        data: {
          hits: [],
          product_index: DEFAULT_INDEX,
          article_index: DEFAULT_ARTICLE_INDEX,
          algolia_client: searchClient,
          search_state: headerSearchState,
        },
        computed: {
          query: {
            get() {
              return this.search_state.query;
            },
            set(value) {
              this.search_state.query = value;
              document.body.classList.toggle(SCROLL_LOCK, value.length);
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

            theme.search_redirects.forEach(redirect => {
              if (redirect.keywords.includes(query)) {
                window.location.href = redirect.url;
                event.preventDefault();
                return;
              }
            })
          },
          clearSearch(){
            this.search_state.query = ""
            document.body.classList.remove(SCROLL_LOCK);
          }
        }
      });
    });

    const hamburgerHeaderSearchState = {
      query: ''
    };
    const hamburgerHeaderSearch = document.querySelectorAll('.vue-hamburger-header-search');

    hamburgerHeaderSearch.forEach(search => {
      new Vue({
        name: 'hamburger-nav-search',
        el: search,
        data: {
          hits: [],
          product_index: DEFAULT_INDEX,
          article_index: DEFAULT_ARTICLE_INDEX,
          algolia_client: searchClient,
          search_state: hamburgerHeaderSearchState,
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

            theme.search_redirects.forEach(redirect => {
              if (redirect.keywords.includes(query)) {
                window.location.href = redirect.url;
                event.preventDefault();
                return;
              }
            })
          },
          clearSearch(){
            this.search_state.query = ""
          }
        },
        mounted() {
          this.$el.dispatchEvent(new CustomEvent('hamburgerMenuNavMounted', { bubbles: true }));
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

    if (searchResults) {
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

    if (articleSearchResults) {
      /**
       * The vue instance for the article results on
       * the search page
       */

      // TODO: add a utility function once we migrate project to ES6
      function hitsByScreenSize() {
        if (document.body.clientWidth < 720) return 2
        if (document.body.clientWidth < 1200) return 3
        return 4
      }
      new Vue({
        el: articleSearchResults,
        mixins: [search_page_mixin],
        data: {
          index: DEFAULT_ARTICLE_INDEX,
          hits_per_page: hitsByScreenSize()
        }
      });
    }
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
