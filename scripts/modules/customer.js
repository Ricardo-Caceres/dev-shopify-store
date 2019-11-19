((theme, $) => {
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
