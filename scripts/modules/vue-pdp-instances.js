((theme, Vue, $) => {
  const PDP_FORM_SELECTOR = '.vue-product-form';
  const PDP_FAVORITES_SELECTOR = '.vue-pdp-favorites';

  function initForm() {
    const el = document.querySelector(PDP_FORM_SELECTOR);

    if (!el) {
      return;
    }

    const product_bundle = JSON.parse(el.dataset.productBundle);

    /**
     * Setup a vue instance for the main product form
     * on the PDP
     */
    new Vue({
      name: 'product-form-instance',
      el: PDP_FORM_SELECTOR,
      data: {
        product_bundle: product_bundle.product_set || product_bundle
      },
      mounted() {
        theme.productAtc(this.$el);
      }
    });
  }

  function initFavorites() {
    const productSelectors = document.querySelectorAll(PDP_FAVORITES_SELECTOR);

    productSelectors.forEach(productSelector => {
      new Vue({
        el: productSelector,
        data: {
          product_handle: productSelector.dataset.productHandle
        }
      });
    });
  }

  function init() {
    initForm();
    initFavorites();
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
