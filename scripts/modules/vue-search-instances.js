((theme, Vue, $) => {
  function init() {
    const searchClient = algoliasearch('BXPAJMX7R1', '4f9f2bc12d11216e691d44bb70c24c65');

    const search_query = {
      query: ''
    };

    window.test = new Vue({
      el: '.vue-header-search',
      data: {
        search_query: search_query
      },
      computed: {
        query() {
          return this.search_query.query;
        }
      },
      created() {
        this.helper = algoliasearchHelper(searchClient, 'shopify_products');
        this.helper.setQueryParameter('hitsPerPage', 4);
        this.helper.on('result', function(event) {
          console.log('results', event.results);
        });
      },
      watch: {
        query() {
          this.helper.setQuery(this.query);
          this.helper.search();
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
