(function () {

  const id = 'order-summary';

  const template = '#order-summary-template';

  const props = {
    visible: Boolean
  };

  const data = function () {
    return {
      isDesktop: window.matchMedia('(min-width: 1000px)').matches
    }
  }

  Vue.component(id, { props, template, data });

})();
