((theme, Vue) => {
  // A component that renders the atc button
  // for a product. The status of the button
  // is updated based on the available inventory
  // for the product.
  Vue.component('atc-button', {
    mixins: [theme.inventory_mixin],
    props: {
      product_bundle: { type: Array, required: true },
      product_id: { type: String, required: true }
    },
    data() {
      return {
        cart: theme.cart,
      };
    },
    computed: {
      lineItem() {
        if (!this.cart || !this.product_id) {
          return null;
        }
        return this.cart._object.items.find((line) => line.id === Number(this.product_id));
      },
      quantityInCart() {
        return this.lineItem ? this.lineItem.quantity : 0;
      },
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
