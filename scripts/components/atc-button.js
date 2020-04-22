((theme, Vue) => {
  // A component that renders the atc button
  // for a product. The status of the button
  // is updated based on the available inventory
  // for the product.
  Vue.component('atc-button', {
    mixins: [theme.inventory_mixin],
    props: {
      product_bundle: { type: Array, required: true }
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
})(window.theme = window.theme || {}, window.Vue);
