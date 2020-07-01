((theme) => {
  /**
   * The inventory mixin checked a 'product_id' property
   * and updates an 'inventory' property with the available
   * quantity for the product
   */
  theme.inventory_mixin = {
    data() {
      return {
        inventory: null,
        storeInventory: null
      }
    },
    computed: {
      store_id() {
        return theme.customer.cart_store_id;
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

        try {
          sessionStorage.getItem(`inventory-date-${this.store_id}`);
          sessionStorage.getItem(`inventory-${this.store_id}`);

          const savedDate = sessionStorage.getItem(`inventory-date-${this.store_id}`);
          const currentDate = new Date();
          const timeDifference = Math.floor((currentDate - savedDate) / 60000);  - savedDate;
          const minutesFresh = 10;
          const minutesRotten = 15;

          if(timeDifference >= minutesFresh ) {
            this.loadStorage();
          } else if (timeDifference > minutesFresh && timeDifference <= minutesRotten) {
            this.loadStorage();
            this.queryInventory();
          } else {
            this.queryInventory();
          }
        }
        catch(err) {
          this.queryInventory();
        }
      },
      loadStorage() {
        this.storeInventory = JSON.parse(sessionStorage.getItem(`inventory-${this.store_id}`));
        this.checkInventory();
      },
      queryInventory() {
        theme.product_inventory.getInventory(this.store_id)
          .done(store => {
            this.storeInventory = store;

            this.createStorage(this.storeInventory);
            this.checkInventory();
          })
          .fail(() => {
            this.inventory = 0;
          });
      },
      checkInventory() {
        const inventories = this.product_bundle.map(item => {
          const product = this.storeInventory[item.product_id];
          const returned = product ? Math.floor(product.quantity / item.qty) : 0;

          return returned ? Math.floor(product.quantity / item.qty) : 0;
        });

        this.inventory = Math.min(...inventories);
      },
      createStorage(data) {
        const currentDate = new Date();

        sessionStorage.setItem(`inventory-${this.store_id}`, JSON.stringify(data));
        sessionStorage.setItem(`inventory-date-${this.store_id}`, currentDate.getTime());
      },
      clearStorage() {
        sessionStorage.removeItem(`inventory-${this.store_id}`);
        sessionStorage.removeItem(`inventory-date-${this.store_id}`);
      }
    }
  };
})((window.theme = window.theme || {}));
