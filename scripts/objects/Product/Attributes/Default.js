import uniq from 'lodash/uniq';

/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/** @constant {string} productsUrl - Base product URL */
const { productsUrl } = window.theme.routes;

/**
 * Product attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['metafields', {}],
  ['body_html', ''],
  ['collections', []],
  ['content', (product) => product.description || product.body_html || ''],
  ['created_at', new Date(-1).toISOString()],
  ['description', (product) => product.body_html || ''],
  ['handle', ''],
  ['id', 0],
  ['images', []],
  ['media', []],
  ['options', []],
  ['published_at', new Date(-1).toISOString()],
  ['tags', []],
  ['template_suffix', ''],
  ['title', ''],
  ['type', (product) => product.product_type || ''],
  ['variants', []],
  ['vendor', ''],
  // Depends on images
  ['featured_image', (product) => product.images[0] || null],
  // Depends on media
  ['featured_media', (product) => product.media[0] || null],
  // Depends on variants
  ['available', (product) => product.variants.some((variant) => variant.available)],
  ['compare_at_price', (product) => (
    Math.min(...product.variants.map((variant) => variant.compare_at_price)) || null
  )],
  ['compare_at_price_max', (product) => (
    Math.max(...product.variants.map((variant) => variant.compare_at_price)) || 0
  )],
  ['compare_at_price_min', (product) => (
    Math.min(...product.variants.map((variant) => variant.compare_at_price)) || 0
  )],
  ['compare_at_price_varies', (product) => (
    uniq(product.variants.map((variant) => variant.compare_at_price)).length > 1
  )],
  ['first_available_variant', (product) => (
    product.variants.find((variant) => variant.available) || null
  )],
  ['has_only_default_variant', (product) => (
    product.variants.length === 1 && product.variants[0].is_default
  )],
  ['is_sale', (product) => product.variants.some((variant) => variant.is_sale)],
  ['price', (product) => Math.min(...product.variants.map((variant) => variant.price)) || null],
  ['price_max', (product) => Math.max(...product.variants.map((variant) => variant.price)) || 0],
  ['price_min', (product) => Math.min(...product.variants.map((variant) => variant.price)) || 0],
  ['price_varies', (product) => (
    uniq(product.variants.map((variant) => variant.price)).length > 1
  )],
  ['selected_variant', (product) => product.variants.find((variant) => variant.selected) || null],
  // Depends on variants, first_available_variant, selected_variant
  ['selected_or_first_available_variant', (product) => (
    product.selected_variant || product.first_available_variant || product.variants[0]
  )],
  // Depends on handle
  ['url', (product) => `${productsUrl}/${product.handle}`],
];
