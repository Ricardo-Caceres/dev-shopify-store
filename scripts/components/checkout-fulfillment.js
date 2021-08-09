(function(theme) {

  const id = 'checkout-fulfillment';

  const template = '#checkout-fulfillment';

  const model = {
    prop: 'shippingAddress',
    event: 'set-address',
  };

  const props = {
    shippingAddress: Object,
    customer: Object,
    method: String,
    store: Object,
    subscribed: Boolean,
  };

  const data = function() {
    return {
      note: '',
      showAddresses: !this.shippingAddress.address1,
      address: this.shippingAddress,
      addressTitle: '',
      validating: false,
    };
  };

  const mounted = function() {
    if (this.shippingAddress.zip) {
      const promise = $.Deferred();
      promise.fail(() => {
        Object.keys(this.address).forEach(key => this.address[key] = null);
        this.showAddresses = !this.showAddresses;
        this.$emit('set-address', this.address);
      });
      this.$emit('set-store', { store: this.store, ...this.address }, promise);
    }
  };

  const methods = {
    onSelectAddress(addressData) {
      const { store, ...address} = addressData;
      const promise = $.Deferred();
      promise.done(() => {
        this.address = Object.assign({}, this.address, address);
        this.showAddresses = !this.showAddresses;
        this.$emit('set-address', this.address);
      }).always(() => {
        this.validating = false;
      });
      this.validating = true;
      this.$emit('set-store', addressData, promise);
    },
  };

  const watch = {
    showAddresses(showAddresses) {
      if (showAddresses) {
        this.$emit('reset-window');
      }
    }
  }

  Vue.component(id, { model, props, data, mounted, methods, watch, template });

})(window.theme);
