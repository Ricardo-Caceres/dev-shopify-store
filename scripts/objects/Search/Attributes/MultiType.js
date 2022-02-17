/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Multi-type search attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['results_by_type', ({ results, types }) => types.reduce((values, type) => ({
    ...values,
    [type]: results.filter(({ object_type: objectType }) => type === objectType),
  }), {})],
  ['results_count_by_type', ({ results_by_type: results }) => Object.entries(results).reduce(
    (values, [key, value]) => ({ ...values, [key]: value.length }), {},
  )],
  ['algolia_tracking', null],
];
