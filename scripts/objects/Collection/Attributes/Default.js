/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/**
 * Collection attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['metafields', {}],
  ['all_products_count', 0],
  ['all_tags', []],
  ['all_types', []],
  ['all_vendors', []],
  ['body_html', ''],
  ['current_type', null],
  ['current_vendor', null],
  ['default_sort_by', 'best-selling'],
  ['description', (collection) => collection.body_html || ''],
  ['handle', ''],
  ['id', 0],
  ['image', null],
  ['next_product', null],
  ['previous_product', null],
  ['products', []],
  ['products_count', 0],
  ['published_at', new Date(-1).toISOString()],
  ['sort_by', ''],
  ['sort_options', []],
  ['template_suffix', ''],
  ['title', ''],
  ['tags', []],
  ['url', ''],
];
