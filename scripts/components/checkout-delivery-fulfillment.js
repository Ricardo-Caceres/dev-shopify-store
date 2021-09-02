(function(theme) {

  const { validationConfig } = theme;

  const id = 'delivery-fulfillment';

  const template = '#checkout-delivery-fulfillment';

  const props = {
    customer: Object,
    shippingAddress: Object,
    validating: Boolean,
  };

  const validations = {
    address: validationConfig.address,
  };

  const data = function() {
    return {
      addresses: this.customer ? this.customer.addresses : [],
      addressesToShow: 3,
      showAddressForm: !this.customer || this.customer.addresses.length === 0,
      address: this.shippingAddress,
      loading: false,
      autocomplete: null,
      autofillMapping: {
        address1: ['street_number', 'route'],
        address2: [],
        city: ['locality'],
        province: ['administrative_area_level_1'],
        country: ['country'],
        zip: ['postal_code'],
      },
    };
  }

  const computed = {
    loadedAddresses() {
      return this.addresses.slice(0, this.addressesToShow);
    },
    busy() {
      return this.loading || this.validating;
    },
  };

  const watch = {
    showAddressForm(show) {
      if (show && this.address.id !== null) {
        Object.keys(this.autofillMapping).forEach(key => this.address[key] = null);
        this.address.phone = null;
        this.address.country = 'MX';
      }
    }
  };

  const mounted = function() {
    theme.promises.map_loader.then(() => this.initAutocomplete());
    this.address.country = 'MX';
  };

  const methods = {
    /**
     * Save the currently filled address as the shipping address
     */
    saveAddress() {
      this.$v.$touch();
      if (this.$v.$invalid) {
        return;
      }
      this.address.id = null;
      this.selectAddress(this.address);
    },
    /**
     * Take saved address for use as the shipping address
     * @param {Object} address - Shopify address
     */
    pickAddress(address) {
      const {
        first_name: firstName,
        last_name: lastName,
        province_code: province,
        country_code: country,
        phone,
        ...addressData
      } = address;

      // Store first_name with firstName
      if (firstName && lastName) {
        addressData.firstName = firstName;
        addressData.lastName = lastName;
      }

      // Replace province/country names with codes
      if (province) {
        addressData.province = province;
      }

      if (country) {
        addressData.country = country;
      }

      if (phone) {
        addressData.phone = phone.replaceAll(' ', '');
      }

      if (!addressData.email && this.customer) {
        addressData.email = this.customer.email;
      }

      this.address = addressData;

      this.$v.$touch();
      if (this.$v.$invalid) {
        this.address.id = null;
        this.showAddressForm = true;
        return;
      }

      this.selectAddress(this.address);
    },
    /**
     * Use the provided store as the shipping address
     * @param {Object} address - Shipping address
     */
    selectAddress(address) {
      const { first_name: firstName, last_name: lastName, ...addressData } = address;

      if (!addressData.name) {
        addressData.name = `${this.address.firstName} ${this.address.lastName}`;
      }

      this.getServingStore(addressData.zip).then((data) => {
        addressData.store = data.store;
        addressData.shippingOrigin = data.store.location;
        this.$emit('select-address', addressData);
      }, () => {
        alert('La dirección no está servida');
      }).always(() => { this.loading = false });
    },
    getServingStore(zip) {
      let params = {
        zip_code: zip, // For testing: local: 33166, ground: 33403
      };

      this.loading = true;

      return $.ajax({
        type: 'GET',
        url: '/apps/meat-me/locate_store',
        data: params,
      });
    },
    initAutocomplete() {
      const input = document.getElementById('ShippingAddress1');
      input.placeholder = '';

      // Create the autocomplete object, restricting the search predictions to
      // geographical location types.
      this.autocomplete = new google.maps.places.Autocomplete(input, {types: ['geocode']});

      // Avoid paying for data that you don't need by restricting the set of
      // place fields that are returned to just the address components.
      this.autocomplete.setFields(['address_component']);

      // When the user selects an address from the drop-down, populate the
      // address fields in the form.
      this.autocomplete.addListener('place_changed', this.fillInAddress);
    },
    fillInAddress() {
      // Get the place details from the autocomplete object.
      const place = this.autocomplete.getPlace();

      Object.keys(this.autofillMapping).forEach(key => {
        this.address[key] = this.autofillMapping[key].map(type => {
          const value = place.address_components.find(component => component.types[0] === type);
          return value ? value.short_name : value;
        }).filter(value => value).join(' ');
      });
    }
  };

  Vue.component(id, { props, data, computed, watch, mounted, validations, methods, template });

})(window.theme);
