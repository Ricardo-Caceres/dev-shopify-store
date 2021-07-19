import DefaultAttributes from './Default';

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
export default DefaultAttributes.concat([
  ['location', ''],
  ['store', null],
  ['favorites', []],
  ['previously_ordered', []],
]);
