(() => {
  const id = 'checkout-modal';

  const template = '#checkout-modal-template';

  const props = {
    open: Boolean,
    customClass: String
  };

  const data = function() {
    return {
      isOpen: this.open,
    };
  };

  const methods = {
    toggle() {
      this.isOpen = !this.isOpen;
    }
  };

  Vue.component(id, { props, data, methods, template });
})();
