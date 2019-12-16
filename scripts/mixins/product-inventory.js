((theme) => {
  /**
   * The inventory mixin checked a 'product_id' property
   * and updates an 'inventory' property with the available
   * quantity for the product
   */
  theme.inventory_mixin = {
    data() {
      return {
        inventory: null
      }
    },
    computed: {
      store_id() {
        return theme.customer.cart_store_id;
      }
    },
    created() {
      this.updateInventory();
    },
    watch: {
      store_id() {
        this.updateInventory();
      }
    },
    methods: {
      updateInventory() {
        this.inventory = null;
        theme.product_inventory.getInventory(this.store_id)
          .done(store => {
            const product = store[this.product_id];
            this.inventory = product ? product.quantity : 0;
          })
          .fail(() => {
            this.inventory = 0;
          });
      }
    }
  };
})((window.theme = window.theme || {}));
