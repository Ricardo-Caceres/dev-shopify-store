/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Collection attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['all_products_count', 0],
  ['all_tags', []],
  ['all_types', []],
  ['all_vendors', []],
  ['body_html', ''],
  ['current_type', null],
  ['current_vendor', null],
  ['default_sort_by', 'best-selling'],
  ['description', ({ body_html: bodyHtml }) => bodyHtml || ''],
  ['handle', ''],
  ['id', 0],
  ['image', null],
  ['next_product', null],
  ['previous_product', null],
  ['products', []],
  ['products_count', 0],
  ['promos', []],
  ['published_at', new Date(-1).toISOString()],
  ['sort_by', ''],
  ['sort_options', []],
  ['template_suffix', ''],
  ['title', ''],
  ['tags', []],
  ['url', ''],
];
