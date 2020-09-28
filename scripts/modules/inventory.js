((theme, $) => {
  /**
   * The ProductInventory module can get the inventory
   * for products at a certain store. Calls to the same
   * store are cached.
   */
  class ProductInventory {
    constructor() {
      this._inventory_store = {};

      if(theme.customer.cart_store_id) {
        this.getInventory(theme.customer.cart_store_id);
      }
    }

    /**
     * Get the inventory for all products at a store
     * @param {Number} store_id - The store id to lookup product inventory for
     * @returns {Promise} - A promise that will be resolved with the store's inventory
     */
    getInventory(store_id) {
      if (!(store_id in this._inventory_store)) {
        this._inventory_store[store_id] = this.queryInventory(store_id);
      }

      return this._inventory_store[store_id];
    }

    queryInventory(store_id) {
      const sessionInventory = JSON.parse(sessionStorage.getItem(`inventory-${store_id}`));

      if (sessionInventory) {
        const { timestamp, inventory } = sessionInventory;
        const minutesFresh = 10;
        const minutesRotten = 15;
        const now = new Date();
        const age = Math.floor((now - timestamp) / 60000);

        if (age <= minutesRotten ) {
          if (age > minutesFresh) {
            // If not rotten but not fresh
            this.downloadInventory(store_id);
          }

          return $.when(inventory);
        }
      }

      return this.downloadInventory(store_id);
    }

    downloadInventory(store_id) {
      return $.ajax({
        url: '/apps/meat-me/product_availability',
        type: 'get',
        data: {
          store_id
        }
      })
      .then( response => response.inventory.reduce((acc, cur) => {
        return acc[cur.product_id] = cur, acc;
      }, {}))
      .done(inventory => this.createStorage(inventory, store_id));
    }

    createStorage(inventory, store_id) {
      const data = {
        timestamp: new Date().getTime(),
        inventory,
      };
      try {
        sessionStorage.setItem(`inventory-${store_id}`, JSON.stringify(data));
      }
      catch(error) {
        console.log(error);
      }
    }
  }

  $(() => {
    theme.product_inventory = new ProductInventory();
  })

})(window.theme = window.theme || {}, jQuery);
