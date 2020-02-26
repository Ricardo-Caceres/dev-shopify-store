((theme, Vue, $) => {
  const DEFAULT_INDEX = theme.algolia_config.prefix + 'products';

  function init() {
    if(!document.querySelector('.vue-favourites')) {
      return;
    }
    const searchClient = algoliasearch(theme.algolia_config.id, theme.algolia_config.key);
    const favouritesEl = document.querySelectorAll('.vue-favourites');
      /**
     * Create the vue instance for the collection page
     * tiles and pagination
     */

    for(let favourite of favouritesEl){
      new Vue({
        el: favourite,
        data: {
          query: '',
          hits: [],
          customer_id: theme.shopify_customer.id,
          hits_count: 0
        },
        computed: {
          favourites() {
            return theme.wishlist.wishlist.filter( item => item != "")
          },
          favouritesCount() {
            return this.favourites.length;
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
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
