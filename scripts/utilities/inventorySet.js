/**
 * Product set inventory quantity class
 * Inventory is stored in an object so a single reference exists
 */
export default class InventorySet {
  /**
   * Inventory quantity constructor
   *
   * @param {object} items - Set items
   * @param {object[]} inventories - Inventory quantities
   */
  constructor(items, inventories) {
    this.items = items;
    this.inventories = inventories;
  }

  /**
   * The quantity for each item is the total inventory
   * divided by the multiple of the product in the set
   * The item with the lowest stock is used as the set inventory
   *
   * @returns {number} Lowest quantity
   */
  getLowestStock() {
    return Math.min(...this.items.map((variant, index) => (
      Math.floor(this.inventories[index] / variant.quantity)
    )));
  }

  /**
   * @returns {string} Inventory quantity
   */
  toString() {
    return String(this.getLowestStock);
  }

  /**
   * @returns {number} Inventory quantity
   */
  valueOf() {
    return this.getLowestStock();
  }
}
