/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/**
 * Line item attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['discount_allocations', []],
  ['featured_image', {}],
  ['final_line_price', 0],
  ['final_price', 0],
  ['fulfillment', null],
  ['fulfillment_service', 'manual'],
  ['gift_card', false],
  ['grams', 0],
  ['id', 0],
  ['image', null],
  ['key', ''],
  ['line_level_discount_allocations', []],
  ['line_level_total_discount', 0],
  ['message', ''],
  ['options_with_values', []],
  ['original_line_price', 0],
  ['original_price', 0],
  ['product', {}],
  ['properties', null],
  ['quantity', 0],
  ['requires_shipping', false],
  ['sku', ''],
  ['successfully_fulfilled_quantity', 0],
  ['taxable', false],
  ['title', ''],
  ['unit_price', null],
  ['unit_price_measurement', null],
  ['variant', {}],
  ['vendor', ''],
  // Depend on product
  ['handle', (lineItem) => (lineItem.product ? lineItem.product.handle : '')],
  ['product_description', (lineItem) => (lineItem.product ? lineItem.product.description : '')],
  ['product_has_only_default_variant', (lineItem) => (
    lineItem.product ? lineItem.product.has_only_default_variant : true
  )],
  ['product_id', (lineItem) => (lineItem.product ? lineItem.product.id : 0)],
  ['product_title', (lineItem) => (lineItem.product ? lineItem.product.title : '')],
  ['product_type', (lineItem) => (lineItem.product ? lineItem.product.type : '')],
  // Depend on variant
  ['url', (lineItem) => (lineItem.variant ? lineItem.variant.url : '')],
  ['variant_id', (lineItem) => (lineItem.variant ? lineItem.variant.url : '')],
  ['variant_options', (lineItem) => lineItem.variant_title.split(' / ')],
  ['variant_title', (lineItem) => (lineItem.variant ? lineItem.variant.title : '')],
  // Depend on product, variant
  ['options_with_values', (lineItem) => (
    lineItem.product && lineItem.variant ? lineItem.product.options.map((option, index) => (
      { [option.name]: lineItem.variant[`option${index}`] }
    )) : []
  )],
];
