(function($) {

  const googleKey = 'AIzaSyCiHJ0aa7VXYJ4oo8hN1fL1jsNwFG2w7oc';

  const id = 'pickup-fulfillment';

  const template = '#checkout-pickup-fulfillment';

  const props = {
    userLocation: String,
    validating: Boolean,
  };

  const data = function() {
    return {
      position: null,
      stores: [],
      storesToShow: 3,
      showMap: false,
      loading: true,
    };
  }

  const computed = {
    loadedStores() {
      return this.stores.slice(0, this.storesToShow);
    },
    busy() {
      return this.loading || this.validating;
    },
  };

  const created = function() {
    $.when(this.position || this.geocode(this.userLocation))
    .then(this.findStores.bind(this))
    .always(() => { this.loading = false; });
  };

  const methods = {
    geocode(address) {
      const params = {
        address: address,
        key: googleKey,
        region: 'us',
      };
      return $.getJSON('https://maps.googleapis.com/maps/api/geocode/json', params).then(
        (response) => {
          let latitude, longitude;
          if (response.status === 'OK') {
            latitude = response.results[0].geometry.location.lat;
            longitude = response.results[0].geometry.location.lng;
          }
          this.position = { latitude, longitude };
          return this.position;
        },
        () => { this.position = null }
      );
    },
    findStores(position) {
      const params = {
        latitude: position.latitude,
        longitude: position.longitude,
        distance: 30000,
      };
      return $.getJSON('/apps/wildfox/stores', params).done((response) => {
        this.stores = response.stores.filter(store => store.shipping_types.indexOf('in_store_pickup') > -1);
      });
    },
    onSelectStore(store) {
      const { phone, zip_code, ...addressData } = store.address;
      addressData.name = store.name ? `Wildfork - ${store.name}` : '';
      addressData.storeId = String(store.id);
      addressData.zip = zip_code;
      addressData.shippingOrigin = store.location;
      this.$emit('select-address', addressData);
    }
  };

  Vue.component(id, { props, data, computed, created, methods, template });

})(window.jQuery);
