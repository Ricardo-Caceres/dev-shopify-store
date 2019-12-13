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
      },
      loading() {
        return this.quantity === null;
      }
    },
    created() {
      this.updateQuantity();
    },
    methods: {
      updateQuantity() {
        this.quantity = null;
        theme.product_inventory.getInventory(this.store_id)
          .done(store => {
            const product = store[this.product_id];
            this.quantity = product ? product.quantity : 0;
          })
          .fail(() => {
            this.quantity = 0;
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
