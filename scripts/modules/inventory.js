((theme, $) => {
  /**
   * The ProductInventory module can get the inventory
   * for products at a certain store. Calls to the same
   * store are cached.
   */
  class ProductInventory {
    constructor() {
      this._inventory_store = {};
    }

    /**
     * Get the inventory for all products at a store
     * @param {Number} store_id - The store id to lookup product inventory for
     * @returns {Promise} - A promise that will be resolved with the store's inventory
     */
    getInventory(store_id) {
      this._inventory_store[store_id] = this._inventory_store[store_id] || $.ajax({
        url: '/apps/meat-me/product_availability',
        type: 'get',
        data: {
          store_id: store_id
        }
      }).then(response => {
        return response.inventory.reduce((acc, cur) => {
          return acc[cur.product_id] = cur, acc;
        }, {});
      });

      return this._inventory_store[store_id];
    }
  }

  theme.product_inventory = new ProductInventory();
})(window.theme = window.theme || {}, jQuery);
