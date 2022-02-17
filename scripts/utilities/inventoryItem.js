/**
 * Inventory quantity class
 * Inventory is stored in an object so a single reference exists
 */
export default class InventoryItem {
  /**
   * Inventory quantity constructor
   *
   * @param {number} quantity - Inventory quantity
   */
  constructor(quantity) {
    this.quantity = quantity;
  }

  /**
   * @returns {string} Inventory quantity
   */
  toString() {
    return String(this.quantity);
  }

  /**
   * @returns {number} Inventory quantity
   */
  valueOf() {
    return this.quantity;
  }
}
