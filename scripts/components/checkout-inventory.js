(() => {
  const id = 'checkout-inventory';

  const template = '#checkout-inventory-template';

  const props = {
    items: Array,
    resolution: Object, // jQuery.Deferred
    toggle: Function,
    inventoryDetails: Object
  };

  const methods = {
    abort() {
      this.resolution.reject();
      this.toggle();
    },
    confirm() {
      console.log(resolution);
      this.resolution.resolve();
      // how to resolve without going back to first step??
    },
    productPrice(item) {
      return item.properties._price || item.final_price;
    }
  };

  Vue.component(id, { props, methods, template });
})();
