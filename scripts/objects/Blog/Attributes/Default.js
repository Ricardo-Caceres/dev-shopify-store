/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Blog attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['handle', ''],
  ['all_tags', []],
  ['articles', []],
  ['articles_count', 0],
  ['title', ''],
  ['url', ''],
];
