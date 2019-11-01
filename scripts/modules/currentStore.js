/**
 * CURRENT STORE
 *
 * @description Handles the Shopify cart interactions.
 * @namespace theme.currentStore
 */

((theme, $) => {

  class CurrentStore {

    constructor() {
      this.localStorageName = 'storeJson';
      this._store = {};
      this.loaded = false
      this.error = false;

      if(localStorage.getItem(this.localStorageName) === null) {
        this.getStore();
      } else {
        this.store = JSON.parse(localStorage.getItem(this.localStorageName));
        this.loaded = true;
      }
    }

    getStore() {
      $.get('https://dev-meatme-mx.myshopify.com/collections/hamburguesas/products/hamburguesa-de-res-kosher?view=store')
        .then((data) => {
          this.store = JSON.parse(data);
          this.loaded = true;
        }, (e) => {
          this.error = true;
        })
    }

    reloadStore() {
      localStorage.removeItem(this.localStorageName);
      this.getStore();
    }

    get store() {
      return this._storeJson;
    }

    set store(value) {
      localStorage.setItem(this.localStorageName, JSON.stringify(value));
      this._storeJson = value;
    }
  }

  theme.currentStore = new CurrentStore(theme.currentStore || null);

})(window.theme = window.theme || {}, jQuery);
