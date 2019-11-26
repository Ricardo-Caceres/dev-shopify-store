((theme, $) => {
  function init() {
    new Vue({
      el: '.vue-store-finder',
      delimiters: ['${', '}'],
      data: {
        stores: null
      },
      computed: {
        isLoaded: function() {
          return this.stores && Object.keys(this.stores).length > 0;
        },
        isError: function() {
          return this.stores && Object.keys(this.stores).length === 0;
        },
        resultCount: function () {
          return this.stores.length;
        },

      },
      mounted: function () {
        this.$nextTick(function () {
          this.getStores();
        })
      },
      methods: {
        getStores() {
          const that = this;

          $.get('https://dev-meatme-mx.myshopify.com/collections/hamburguesas/products/hamburguesa-de-res-kosher?view=stores')
            .then((data) => {
              let temp = JSON.parse(data);
              that.stores = temp.stores;
            }, (e) => {
              that.stores = {};
            })
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
