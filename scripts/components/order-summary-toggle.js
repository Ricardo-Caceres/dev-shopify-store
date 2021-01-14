(function() {

  const id = 'order-summary-toggle';

  const template = '#order-summary-toggle-template';

  const props = {
    visible: Boolean
  };

  const model = {
    prop: 'visible',
    event: 'toggle'
  };

  Vue.component(id, { props, model, template });

})();
