(function() {

  const id = 'fulfillment-option';

  const template = '#checkout-fulfillment-option';

  const props = {
    method: Object,
    customer: Object,
    minOrder: Number,
    subtotalPrice: Number,
  };

  Vue.component(id, { props, template });

})();
