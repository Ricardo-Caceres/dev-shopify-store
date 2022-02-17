/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Checkout attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['applied_gift_cards', []],
  ['attributes', {}],
  ['billing_address', null],
  ['buyer_accepts_marketing', false],
  ['cart_level_discount_applications', []],
  ['customer', null],
  ['discount_applications', []],
  ['discounts_amount', 0],
  ['discounts_savings', 0],
  ['email', ''],
  ['gift_cards_amount', 0],
  ['id', 0],
  ['line_items', []],
  ['line_items_subtotal_price', 0],
  ['name', ''],
  ['note', ''],
  ['order', null],
  ['order_id', null],
  ['order_name', null],
  ['requires_shipping', false],
  ['shipping_address', null],
  ['shipping_method', null],
  ['shipping_methods', []],
  ['shipping_price', 0],
  ['tax_lines', []],
  ['tax_price', 0],
  ['total_price', 0],
  ['total_tip', 0],
  ['transactions', 0],
];
