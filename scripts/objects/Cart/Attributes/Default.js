/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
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
