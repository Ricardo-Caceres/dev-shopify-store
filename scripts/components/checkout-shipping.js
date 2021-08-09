(function(theme, $) {
  const { cart, validationConfig } = theme;

  const googleKey = 'AIzaSyCiHJ0aa7VXYJ4oo8hN1fL1jsNwFG2w7oc';

  const id = 'checkout-shipping';

  const template = '#checkout-shipping-template';

  const props = {
    attributes: Object,
    customer: Object,
    lineItems: Array,
    minOrder: Number,
    shippingPrice: Number,
    initialStore: Object,
    subtotalPrice: Number,
    nextStep: Object
  };

  const validations = {
    shippingAddress: validationConfig.address,
  };

  const data = function() {
    const fulfillment_methods = [{
      available: true,
      type: 'in_store_pickup',
      title: 'Recolección en tienda',
      addressTitle: 'Tu tienda de recolección',
      addressLink: 'Cambiar tienda',
    },{
      available: this.subtotalPrice >= this.minOrder,
      type: 'delivery',
      title: 'Entrega a domicilio',
      addressTitle: 'Entregar a',
      addressLink: 'Cambiar dirección de entrega',
    }];

    return {
      fulfillmentType: this.attributes.fulfillment_type,
      giftMessage: '',
      isGift: false,
      note: '',
      shippingAddress: {
        email: this.customer ? this.customer.email : null,
        name: null,
        firstName: null,
        lastName: null,
        address1: null,
        address2: null,
        city: null,
        country: null,
        province: null,
        zip: null,
        phone: null,
      },
      selectedWindow: null,
      store: this.initialStore,
      userLocation: this.attributes._user_location,
      windows: [],
      methods: fulfillment_methods,
      persistentData: [
        'giftMessage',
        'isGift',
        'note',
        'shippingAddress',
        'store',
      ],
      loading: false,
    }
  };

  const computed = {
    addressProvider() {
      return this.isPickup ? 'pickup-fulfillment': 'delivery-fulfillment';
    },
    addressProviderProps() {
      if (this.isPickup) {
        return {
          userLocation: this.attributes._user_location,
        };
      }
      return {
        customer: this.customer,
        shippingAddress: this.shippingAddress,
      };
    },
    mappedLineItems() {
      return this.lineItems.map(lineItem => ({
        customAttributes: Object.entries(lineItem.properties).map(entry => ({ key: entry[0], value: entry[1] })),
        quantity: lineItem.quantity,
        variantId: lineItem.variant_id,
      }));
    },
    noteEnabled() {
      return !this.isPickup;
    },
    isPickup() {
      return this.fulfillmentType === 'in_store_pickup';
    },
  };

  const watch = {
    fulfillmentType(type) {
      const sharedFields = ['email', 'firstName', 'lastName', 'phone'];
      Object.keys(this.shippingAddress).filter(key => sharedFields.indexOf(key) < 0).forEach(key => this.shippingAddress[key] = null);
      this.selectedWindow = null;
      this.nextStep.disabled = true; // TODO: this.$emit('block-step') --> root: nextStep.disabled = true
      this.windows = [];
      cart.updateAttributes({ fulfillment_type: type });
    },
    shippingAddress(shippingAddress) {
      if (this.customer) {
        shippingAddress.email = this.customer.email;
      }
      this.loading = true;
      Promise.all([this.loadWindows(this.fulfillmentType), this.getTimeZone(shippingAddress.shippingOrigin)])
        .then(([windows, timeZone]) => {
          this.windows = windows;
          shippingAddress.originTimeZone = timeZone;
        })
        .finally(() => this.loading = false);
    },
    selectedWindow(window) {
      // TODO: this.$emit('complete-step', action) --> root: currentStep.complete = true; nextStep.disabled = false; nextStep.action = action;
      this.nextStep.disabled = !(window && window.available);
      this.nextStep.action = window && window.available ? this.checkout : null; // TODO: window.available && pickup form !$v.$invalid ? this.checkout : null
    }
  };

  const created = function() {
    this.persistentData.forEach(key => {
      const storageKey = `checkout_data_${key}`;
      if (sessionStorage.getItem(storageKey)) {
        try {
          this[key] = JSON.parse(sessionStorage.getItem(storageKey));
        } catch(e) {
          sessionStorage.removeItem(storageKey);
        }
      }
      this.$watch(key, function(value) {
        try {
          sessionStorage.setItem(storageKey, JSON.stringify(value));
        } catch(e) {
          sessionStorage.removeItem(storageKey);
        }
      }, {
        deep: true
      });
    });

    if (this.methods.length === 1) {
      this.fulfillmentType = this.methods[0].type;
    }
  };

  const methods = {
    setStore(address, promise) {
      this.store = address.store;
      this.$emit('check-inventory', address, this.fulfillmentType, promise);
    },
    loadWindows(fulfillmentType) {
      const data = {
        customAttributes: [
          { key: 'fulfillment_type', value: fulfillmentType },
          { key: 'store_id', value: this.store.id },
        ],
        lineItems: this.mappedLineItems,
        shippingAddress: this.shippingAddress,
      };

      return $.ajax('/apps/meat-me/available_windows', {
        data: JSON.stringify(data),
        contentType: 'application/json',
        type: 'POST',
      }).then((response) => response.windows.map(window => {
        window.start_timestamp = window.start_time;
        window.end_timestamp = window.end_time;
        window.expiration_timestamp = window.expiration;
        window.start_time = this.$options.filters.shiftTime(window.start_time * 1000);
        window.end_time = this.$options.filters.shiftTime(window.end_time * 1000);
        window.expiration = this.$options.filters.shiftTime(window.expiration * 1000);
        return window;
      }), () => []);
    },
    /**
     * Get the IANA timezone id of location coordinates
     * @param {Object} location - Location geo coordinates
     * @param {Number} location.latitude - Latitude of the location
     * @param {Number} location.longitude - Longitude of the location
     * @returns {Promise} - Resolves with the timezoneid ex: "America/New_York"
     */
    getTimeZone(location) {
      const params = {
        location: `${location.latitude},${location.longitude}`,
        timestamp: Date.now() / 1000,
        key: googleKey,
      }

      // Get the timezone for the coordinates
      return $.ajax({
        type: 'GET',
        url: 'https://maps.googleapis.com/maps/api/timezone/json',
        data: params,
      }).then((result) => {
        if (result.status === 'OK') {
          return result.timeZoneId;
        }
      });
    },
    isExpiredWindow() {
      // Compare the expiration time to the current time in the origin's timezone
      return new Date(this.selectedWindow.expiration).getTime() < this.$options.filters.shiftTime(Date.now(), this.shippingAddress.originTimeZone).getTime();
    },
    checkout() {
      this.$v.$touch();
      if (this.$v.$invalid) {
        return;
      }

      if (this.isExpiredWindow()) {
        alert('La ventana de recogida / entrega que ha seleccionado ha expirado!');
        window.location.reload();
        return;
      }

      const { email, name, ...shippingAddress } = this.shippingAddress;
      const data = {
        cartToken: cart.content.token,
        customAttributes: [
          { key: '_user_location', value: String(this.userLocation) },
          { key: 'fulfillment_type', value: String(this.fulfillmentType) },
          { key: 'store_id', value: String(this.store.id) },
          { key: 'store', value: JSON.stringify(this.store) },
          { key: 'is_gift', value: String(this.isGift) },
          { key: 'gift_message', value: String(this.giftMessage) },
          { key: 'window_id', value: String(this.selectedWindow.id) },
          { key: 'window_start_time', value: String(this.selectedWindow.start_timestamp) },
          { key: 'window_end_time', value: String(this.selectedWindow.end_timestamp) },
          { key: 'window_expiration', value: String(this.selectedWindow.expiration_timestamp) },
          { key: 'formatted_hours', value: this.$options.filters.formattedHours(this.store.hours).replace('<br>', '|') },
        ],
        email: this.customer ? this.customer.email : email,
        note: this.noteEnabled ? this.note : '',
        lineItems: this.mappedLineItems,
        shippingAddress: shippingAddress,
      };

      if (this.customer) {
        data.customAttributes.push({
          key: 'logged_in',
          value: 'user_logged_in',
        });
      }

      $.ajax('/apps/meat-me/checkout', {
        data: JSON.stringify(data),
        contentType: 'application/json',
        type: 'POST'
      }).done((response) => {
        const url = new URL(response.checkout_url);
        window.location.href = url.pathname + url.search + url.hash;
      }).fail((...args) => {
        alert('Ha habido un error');
        console.log(args);
      }).always(() => {
        this.loading = false;
      });
    },
    resetWindow() {
      this.selectedWindow = null;
    }
  };

  Vue.component(id, { props, data, computed, watch, created, validations, methods, template });

})(window.theme, jQuery);
