((theme, Vue, $) => {
  const PDP_FORM_SELECTOR = '.vue-product-form';

  function init() {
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

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
