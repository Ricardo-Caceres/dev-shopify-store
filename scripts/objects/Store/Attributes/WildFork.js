/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Custom store attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['location', null],
  ['distance', []],
  ['google_360_url', null],
  ['hours', []],
  ['shipping_types', []],
  ['shipping_level', []],
  ['delivery_type', []],
  ['is_delivery_available', ({ delivery_type: types }) => types.length > 0],
  ['is_pickup_available', ({ shipping_types: types }) => types.indexOf('in_store_pickup') >= 0],
  ['curbside_pickup', null],
  ['time_zone', 'America/Mexico_City'],
  ['subscription_eligible', true],
  ['fastest_shipping', ({ shipping_types: types, shipping_level: level }) => {
    if (types.includes('local')) {
      return 'local';
    }
    if (types.includes('ground')) {
      return 'ground';
    }
    if (types.includes('air')) {
      if (level.includes('one_day')) {
        return 'one_day_air';
      }
      if (level.includes('two_day')) {
        return 'two_day_air';
      }
      return 'air';
    }
    return '';
  }],
  ['shipping_eligibility', ({ fastest_shipping: fastestShipping }) => {
    if (fastestShipping === 'local') {
      return 'qualifies_local';
    }
    if (fastestShipping === 'ground') {
      return 'qualifies_ground';
    }

    return 'unqualified';
  }],
];
