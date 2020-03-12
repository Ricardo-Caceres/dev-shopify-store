((theme, Vue, $) => {

  const DEFAULT_INDEX = theme.algolia_config.prefix + 'products';

  function init() {
    const searchClient = algoliasearch(theme.algolia_config.id, theme.algolia_config.key);

    /**
     * Create the vue instance for the collection page
     * tiles and pagination
     */

    Vue.component('favourites', {
      delimiters: ['${', '}'],
      template: '#vue-favourites',
      data: function() {
        return {
          query: '',
          hits: [],
          customer_id: theme.shopify_customer.id,
          hits_count: 0
        };
      },
      computed: {
        favourites() {
          return theme.wishlist.wishlist.filter( item => item != "")
        },
        favouritesCount() {
          return this.favourites.length;
        },
        showListing() {
          return this.favouritesCount > 0 ? true : false;
        },
        showLoadMore() {
          return this.hits.length != this.favouritesCount ? true : false;
        }
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, DEFAULT_INDEX, {
          disjunctiveFacets: ['handle']
        });
        this.favourites.forEach(item => this.helper.addDisjunctiveFacetRefinement('handle', item));
        this.helper.on('result', (event) => {
          this.hits = this.hits || [];
          this.hits = this.hits.concat(event.results.hits);
          this.hits_count = event.results.nbHits;
        });
      },
      mounted() {
        this.helper.search();
      },
      updated() {
        this.$nextTick(function () {
          theme.lazy_load_instance.update();
        });
      },
      methods: {
        loadMore() {
          this.helper.nextPage().search();
        }
      }
    })
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
