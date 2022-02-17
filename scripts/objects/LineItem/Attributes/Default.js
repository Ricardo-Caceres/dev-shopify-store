/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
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
  ['handle', ({ product }) => (product ? product.handle : '')],
  ['product_description', ({ product }) => (product ? product.description : '')],
  ['product_has_only_default_variant', ({ product }) => (
    product ? product.has_only_default_variant : true
  )],
  ['product_id', ({ product }) => (product ? product.id : 0)],
  ['product_title', ({ product }) => (product ? product.title : '')],
  ['product_type', ({ product }) => (product ? product.type : '')],
  // Depend on variant
  ['url', ({ variant }) => (variant ? variant.url : '')],
  ['variant_id', ({ variant }) => (variant ? variant.url : '')],
  ['variant_title', ({ variant }) => (variant ? variant.title : '')],
  // Depend on variant_title
  ['variant_options', ({ variant_title: variantTitle }) => variantTitle.split(' / ')],
  // Depend on product, variant
  ['options_with_values', ({ product, variant }) => (
    product && variant ? product.options.map((option, index) => (
      { [option.name]: variant[`option${index}`] }
    )) : []
  )],
];
