(function(theme) {

  const id = 'checkout-totals';

  const template = '#checkout-totals-template';

  const props = {
    currency: {
      type: String,
      default: theme.checkout.currency
    },
    subtotalPrice: {
      type: Number,
      default: 0
    },
    discountsTotal: {
      type: Number,
      default: 0
    },
    shippingPrice: {
      type: Number,
      default: 0
    },
    taxPrice: {
      type: Number,
      default: 0
    },
    totalPrice: {
      type: Number,
      default: 0
    }
  };


  Vue.component(id, { props, template });

})(window.theme);
