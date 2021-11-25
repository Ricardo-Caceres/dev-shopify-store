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
  ['accepts_marketing', false],
  ['addresses', []],
  ['addresses_count', 0],
  ['default_address', null],
  ['email', ''],
  ['first_name', ''],
  ['has_account', false],
  ['id', 0],
  ['last_name', ''],
  ['last_order', null],
  ['name', ''],
  ['orders', []],
  ['orders_count', 0],
  ['phone', ''],
  ['tags', []],
  ['tax_exempt', false],
  ['total_spent', 0],
];
