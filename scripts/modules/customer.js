((theme, $) => {
  const LOCALSTORAGE_USER_ZIP = 'user_location';

  /**
   * The customer object holds the zip, store, and store_id
   * for the current user.
   * @property {String} zip - The zip code the user enters in the trade area, setting this value updates the
   * store for the zip code and store id
   * @property {Object} store - The store assigned to the user based on their zip code
   * @property {Number} cart_store_id - The store id that the user will be delivering or picking up their order from.
   * This could be different from store if the user is picking up from a store that is not for their zip code.
   */
  class Customer {
    constructor() {
      this._zip = theme.cart.content.attributes._user_location;

      const store = theme.cart.content.attributes.store
      this._store = store ? JSON.parse(store) : null;

      this._store_id = theme.cart.content.attributes.store_id;

      this._restoreCartAttributes();
    }

    get zip() {
      return this._zip;
    }

    set zip(value) {
      this.setZip(value);
    }

    get store() {
      return this._store;
    }

    get cart_store_id() {
      return this._store_id;
    }

    set cart_store_id(value) {
      this._store_id = value;

      theme.cart.updateAttributes({
        store_id: value || ''
      });
    }

    /**
     * Update the user's zip code
     * @param {String} zip - The user's zip code
     * @returns {Promise} - The promise for the requests
     */
    setZip(zip) {
      this._zip = zip;

      if (zip) {
        localStorage.setItem(LOCALSTORAGE_USER_ZIP, zip);
      } else {
        localStorage.removeItem(LOCALSTORAGE_USER_ZIP);
      }

      return theme.cart.updateAttributes({
        _user_location: zip
      }).then(this._setStoreForZip.bind(this, zip));
    }

    /**
     * Update the store and store id for the customer
     * @private
     * @param {Object} store - The store assigned to the customer
     * @returns {Promise} - The request to update the cart attributes
     */
    _setStore(store) {
      this._store = store;
      this._store_id = store ? store.id : null;

      return theme.cart.updateAttributes({
        store: store ? JSON.stringify(store) : '',
        store_id: this.cart_store_id || ''
      });
    }

    /**
     * Set the customer's store based on a zip code
     * @private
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
        .done(response => this._setStore(response.store))
        .fail(() => this._setStore(null));
    }

    /**
     * If we're missing a cart attribute, and the user previously set their zip
     * code, set their zip code and this will trigger the flow to update
     * the store and store id attributes
     * @private
     */
    _restoreCartAttributes() {
      const local_zip = localStorage.getItem(LOCALSTORAGE_USER_ZIP);
      if (local_zip && (!this.zip || !this.store || !this.cart_store_id)) {
        this.zip = local_zip;
        return;
      }
    }
  }

  $(() => {
    theme.customer = new Customer();
  })
})(window.theme = window.theme || {}, jQuery);
