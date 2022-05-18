/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Imagee attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['alt', ''],
  ['aspect_ratio', NaN],
  ['attached_to_variant', false],
  ['height', NaN],
  ['id', 0],
  ['media_type', 'image'],
  ['position', 0],
  ['preview_image', ''],
  ['product_id', 0],
  ['src', ''],
  ['variants', []],
  ['width', NaN],
];
