((theme, Vue, $) => {
  Vue.component('atc-button', {
    data() {
      return {
        quantity: null
      };
    },
    props: {
      product_id: { type: Number, required: true }
    },
    computed: {
      store_id() {
        return theme.customer.cart_store_id;
      }
    },
    created() {
      this.updateQuantity();
    },
    methods: {
      updateQuantity() {
        theme.product_inventory.getInventory(this.store_id).then(store => {
          const product = store[this.product_id];
          this.quantity = product ? product.quantity : 0;
        });
      }
    },
    watch: {
      store_id() {
        this.updateQuantity();
      }
    },
    template: '#vue-product-atc-button'
  });
})(window.theme = window.theme || {}, window.Vue, jQuery);
