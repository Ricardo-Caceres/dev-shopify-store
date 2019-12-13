((theme, $) => {
  class ProductInventory {
    constructor() {
      this._inventory_store = {};
    }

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
