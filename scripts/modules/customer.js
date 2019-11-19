((theme, $) => {
  /**
   * The customer object holds the zip and store
   * for the current user
   */
  class Customer {
    constructor() {
      this._zip = theme.cart.content.attributes._user_location;

      const store = theme.cart.content.attributes._store
      this._store = store ? JSON.parse(store) : null;
    }

    get zip() {
      return this._zip;
    }

    get store() {
      return this._store;
    }

    set store(value) {
      this._store = value;

      theme.cart.updateAttributes({
        _store: value ? JSON.stringify(value) : ''
      });
    }

    /**
     * Update the user's zip code
     * @param {String} zip - The user's zip code
     * @param {Boolean} update_store - If enabled, the user's store will be updated for the closest store for the zip code
     * @returns {Promise} - The promise for the requests
     */
    updateZip(zip, update_store) {
      this._zip = zip;

      const update_request = theme.cart.updateAttributes({
        _user_location: zip
      })

      if (!update_store) {
        return update_request;
      }

      return update_request.then(this._setStoreForZip.bind(this, zip));
    }

    /**
     * Set the customer's store based on a zip code
     * @param {String} zip - Zip code to look
     * @returns {Promise} - The request to locate a store
     */
    _setStoreForZip(zip) {
      return $.ajax({
        url: '/apps/meat-me/locate_store',
        type: 'get',
        data: {
          zip_code: zip
        }
      })
        .done(response => this.store = response.store)
        .fail(() => this.store = null);


    }
  }

  $(() => {
    theme.customer = new Customer();
  })
})(window.theme = window.theme || {}, jQuery);
