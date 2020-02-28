((theme, Vue, $) => {
  const PDP_FORM_SELECTOR = '.vue-product-form';
  const PDP_FAVORITES_SELECTOR = '.vue-pdp-favorites';

  function initForm() {
    const el = document.querySelector(PDP_FORM_SELECTOR);

    if (!el) {
      return;
    }

    const product_id = parseInt(el.dataset.productId);

    /**
     * Setup a vue instance for the main product form
     * on the PDP
     */
    new Vue({
      el: PDP_FORM_SELECTOR,
      data: {
        product_id: product_id
      },
      mounted() {
        theme.productAtc(this.$el);
      }
    });
  }

  function initFavorites() {
    const productSelector = document.querySelectorAll(PDP_FAVORITES_SELECTOR);

    if (!productSelector) {
      return;
    }

    productSelector.forEach(productSelector => {
      new Vue({
        el: PDP_FAVORITES_SELECTOR,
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
