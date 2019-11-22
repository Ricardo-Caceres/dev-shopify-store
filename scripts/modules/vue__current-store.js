((theme, $) => {
  function init() {
    new Vue({
      el: '.vue-footer-store',
      data: {
        currentStore: theme.currentStore
      },
      computed: {
        storeName: function () {
          return this.currentStore.store.store.name;
        },
        storeAddress: function () {
          return this.currentStore.store.store.address.address1;
        },
        loaded: function () {
          return this.currentStore.isLoaded();
        },
        error: function () {
          return this.currentStore.isError();
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
