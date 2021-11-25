/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Store attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['address', null],
  ['description', ''],
  ['id', 0],
  ['latitude', NaN],
  ['longitude', NaN],
  ['name', ''],
];
