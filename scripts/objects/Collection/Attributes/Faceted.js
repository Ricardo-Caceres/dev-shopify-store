/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Faceted collection attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['all_facets', []], // Full list of facets and refinements that can filter this collection
  ['facets', []], // Current facets and refinements that can filter this collection
];
