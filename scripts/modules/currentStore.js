/**
 * CURRENT STORE
 *
 * @description Handles the Shopify cart interactions.
 * @namespace theme.currentStore
 */

((theme, $) => {

  const LOCAL_STORAGE_KEY = 'storeJson';

  class CurrentStore {

    constructor() {
      this._store = null;

      if(localStorage.getItem(LOCAL_STORAGE_KEY) === null) {
        this.getStore();
      } else {
        this.store = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
      }
    }

    get store() {
      return this._store;
    }

    set store(value) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(value));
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
      localStorage.removeItem(LOCAL_STORAGE_KEY);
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
