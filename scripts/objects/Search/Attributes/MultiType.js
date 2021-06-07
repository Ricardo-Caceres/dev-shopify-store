import DefaultAttributes from './Default';

/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

export default DefaultAttributes.concat([
  ['results_by_type', ({ results, types }) => types.reduce((values, type) => ({
    ...values,
    [type]: results.filter(({ object_type: objectType }) => type === objectType),
  }), {})],
  ['results_count_by_type', ({ results_by_type: results }) => Object.entries(results).reduce(
    (values, [key, value]) => ({ ...values, [key]: value.length }), {},
  )],
]);
