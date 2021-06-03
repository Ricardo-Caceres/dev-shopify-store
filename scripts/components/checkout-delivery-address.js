(function() {

  const id = 'delivery-address';

  const template = '#checkout-delivery-address';

  const props = {
    address: Object,
  };

  Vue.component(id, { props, template });

})();
