/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/**
 * Store attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['id', 0],
  ['name', ''],
  ['address', null],
  ['location', null],
  ['distance', []],
  ['google_360_url', null],
  ['hours', []],
  ['shipping_types', []],
  ['shipping_level', []],
  ['delivery_type', []],
  ['is_delivery_available', ({ delivery_type: types }) => types.length > 0],
  ['is_pickup_available', ({ shipping_types: types }) => types.indexOf('in_store_pickup') >= 0],
  ['time_zone', 'America/New_York'],
  ['subscription_eligible', true],
];
