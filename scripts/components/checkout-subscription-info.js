(function() {
  const id = 'subscription-info';
  const template = '#checkout-subscription-info-template';

  const data = function() {
    return {
      isOpen: true
    }
  };

  const methods = {
    toggle() {
      this.isOpen = !this.isOpen
    },
  };

  Vue.component(id, { data, methods, template });
})();
