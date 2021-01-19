(function() {
  const id = 'checkout-subscription';
  const template = '#checkout-subscription-template';

  const { cart, util } = theme;

  const props = {
    toggle: Function,
  };

  const methods = {
    close() {
      this.toggle();
    },
    addSubscription() {
      cart.add({
        id: util.subscription_product.variant_id,
        quantity: 1
      }).done(() => window.location.reload());
    }
  };

  Vue.component(id, { props, methods, template });
})();
