((theme, $) => {
  /**
   * The ProductInventory module can get the inventory
   * for products at a certain store. Calls to the same
   * store are cached.
   */
  class ProductInventory {
    constructor() {
      this._inventory_store = {};
      this._store_id = null;
    }

    /**
     * Get the inventory for all products at a store
     * @param {Number} store_id - The store id to lookup product inventory for
     * @returns {Promise} - A promise that will be resolved with the store's inventory
     */
    getInventory(store_id) {
      this._store_id = store_id;
      this._inventory_store[store_id] = this._inventory_store[store_id] || this.queryInventory(store_id);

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
        const promise = $.Deferred();

        if (age <= minutesRotten ) {
          promise.resolve(inventory);

          if (age > minutesFresh) {
            // If not rotten but not fresh
            this.downloadInventory(store_id);
          }

          return promise;
        }
      }

      return this.downloadInventory(store_id);
    }

    downloadInventory() {
      return $.ajax({
        url: '/apps/meat-me/product_availability',
        type: 'get',
        data: {
          store_id: this._store_id
        }
      }).then(response => {
        const storeInventory = response.inventory.reduce((acc, cur) => {
          return acc[cur.product_id] = cur, acc;
        }, {});

        this.createStorage(storeInventory);

        return storeInventory;
      });
    }

    createStorage(inventory) {
      const data = {
        timestamp: new Date().getTime(),
        inventory,
      };
      try {
        sessionStorage.setItem(`inventory-${this._store_id}`, JSON.stringify(data));
      }
      catch(error) {
        console.log(error);
      }
    }
  }

  theme.product_inventory = new ProductInventory();
})(window.theme = window.theme || {}, jQuery);
