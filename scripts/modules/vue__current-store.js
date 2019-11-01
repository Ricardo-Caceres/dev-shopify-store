((theme, $) => {
  function init() {
    theme.vm = new Vue({
      el: '.footer-store',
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
          return this.currentStore.loaded;
        },
        error: function () {
          return this.currentStore.error;
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
