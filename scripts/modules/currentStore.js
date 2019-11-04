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
      this._store = null;

      if(localStorage.getItem(this.localStorageName) === null) {
        this.getStore();
      } else {
        this.store = JSON.parse(localStorage.getItem(this.localStorageName));
      }
    }

    get store() {
      return this._store;
    }

    set store(value) {
      localStorage.setItem(this.localStorageName, JSON.stringify(value));
      this._store = value;
    }

    getStore() {
      $.get('https://dev-meatme-mx.myshopify.com/collections/hamburguesas/products/hamburguesa-de-res-kosher?view=store')
        .then((data) => {
          this.store = JSON.parse(data);
        }, (e) => {
          this.store = {};
        })
    }

    reloadStore() {
      localStorage.removeItem(this.localStorageName);
      this.getStore();
    }

    isLoaded() {
      return this.store && Object.keys(this.store).length > 0;
    }

    isError() {
      return this.store && Object.keys(this.store).length === 0;
    }
  }

  theme.currentStore = new CurrentStore();

})(window.theme = window.theme || {}, jQuery);
