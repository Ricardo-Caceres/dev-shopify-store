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
        return theme.customer.store_id;
      },
      no_store() {
        return !this.store_id && this.store_id !== 0;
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
        if (this.no_store) {
          this.inventory = 0;
          return;
        }

        this.inventory = null;

        theme.product_inventory.getInventory(this.store_id)
          .done(store => {
            const inventoryDetails = store[this.product_id];
            let inventories = [inventoryDetails ? inventoryDetails.quantity : 0];

            if (this.product_bundle.length) {
              inventories = this.product_bundle.map(item => {
                const product = store[item.product_id];
                const itemQty = item.qty || item.quantity;
                return product ? Math.floor(product.quantity / itemQty) : 0;
              });
            }

            this.inventory = Math.min(...inventories);
          })
          .fail(() => {
            this.inventory = 0;
          });
      }
    }
  };
})((window.theme = window.theme || {}));
