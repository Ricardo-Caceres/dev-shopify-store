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
  ['metafields', {}],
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
