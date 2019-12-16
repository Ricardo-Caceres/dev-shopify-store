((theme, Vue, $) => {
  Vue.component('atc-button', {
    mixins: [theme.inventory_mixin],
    props: {
      product_id: { type: Number, required: true }
    },
    computed: {
      quantity() {
        return this.inventory;
      },
      loading() {
        return this.quantity === null;
      }
    },
    template: '#vue-product-atc-button'
  });
})(window.theme = window.theme || {}, window.Vue, jQuery);
