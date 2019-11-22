((theme, $) => {
  function init() {
    new Vue({
      el: '.vue-footer-store',
      data: {
        customer: theme.customer
      },
      computed: {
        storeName: function () {
          return this.customer.store.name;
        },
        storeAddress: function () {
          return this.customer.store.address.address1;
        },
        loaded: function () {
          return !!this.customer.store;
        },
        error: function () {
          return !this.customer.store && !!this.customer.zip;
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
