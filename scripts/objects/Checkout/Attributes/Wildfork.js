import DefaultAttributes from './Default';

/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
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
