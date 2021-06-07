/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/**
 * Cart attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['attributes', {}],
  ['cart_level_discount_applications', []],
  ['currency', ''],
  ['discount_applications', []],
  ['item_count', 0],
  ['items', []],
  ['items_subtotal_price', 0],
  ['note', null],
  ['original_total_price', 0],
  ['token', null],
  ['total_discount', 0],
  ['total_price', 0],
  ['total_weight', 0],
];
