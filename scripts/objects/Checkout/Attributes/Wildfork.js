import DefaultAttributes from './Default';

/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Custom checkout attributes
 *
 * @type {Attribute[]}
 */
export default DefaultAttributes.concat([
  ['currency', ''],
  ['token', null],
  ['windows', []],
]);
