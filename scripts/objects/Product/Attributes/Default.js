import uniq from 'lodash/uniq';

/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/** @constant {string} productsUrl - Base product URL */
const { routes: { productsUrl } } = window.theme;

/**
 * Product attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['body_html', ''],
  ['collections', []],
  ['created_at', new Date(-1).toISOString()],
  ['handle', ''],
  ['id', 0],
  ['images', []],
  ['media', []],
  ['options', []],
  ['published_at', new Date(-1).toISOString()],
  ['tags', []],
  ['template_suffix', ''],
  ['title', ''],
  ['type', ''],
  ['variants', []],
  ['vendor', ''],
  // Depends on handle
  ['url', ({ handle }) => `${productsUrl}/${handle}`],
  // Depends on body_html
  ['description', ({ body_html: bodyHtml }) => bodyHtml || ''],
  // Depends on body_html, description
  ['content', ({ body_html: bodyHtml, description }) => description || bodyHtml || ''],
  // Depends on images
  ['featured_image', ({ images }) => images[0] || null],
  // Depends on media
  ['featured_media', ({ media }) => media[0] || null],
  // Depends on variants
  ['available', ({ variants }) => variants.some(({ available }) => available)],
  ['compare_at_price', ({ variants }) => (
    Math.min(...variants.map(({ compare_at_price: compareAt }) => compareAt)) || null
  )],
  ['compare_at_price_max', ({ variants }) => (
    Math.max(...variants.map(({ compare_at_price: compareAt }) => compareAt)) || 0
  )],
  ['compare_at_price_min', ({ variants }) => (
    Math.min(...variants.map(({ compare_at_price: compareAt }) => compareAt)) || 0
  )],
  ['compare_at_price_varies', ({ variants }) => (
    uniq(variants.map(({ compare_at_price: compareAt }) => compareAt)).length > 1
  )],
  ['first_available_variant', ({ variants }) => (
    variants.find(({ available }) => available) || null
  )],
  ['has_only_default_variant', ({ variants }) => variants.length === 1 && variants[0].is_default],
  ['is_sale', ({ variants }) => variants.some(({ is_sale: isSale }) => isSale)],
  ['price', ({ variants }) => Math.min(...variants.map(({ price }) => price)) || null],
  ['price_max', ({ variants }) => Math.max(...variants.map(({ price }) => price)) || 0],
  ['price_min', ({ variants }) => Math.min(...variants.map(({ price }) => price)) || 0],
  ['price_varies', ({ variants }) => uniq(variants.map(({ price }) => price)).length > 1],
  ['selected_variant', ({ variants }) => variants.find(({ selected }) => selected) || null],
  // Depends on first_available_variant, selected_variant, variants
  ['selected_or_first_available_variant', ({
    selected_variant: selected,
    first_available_variant: firstAvailable,
    variants,
  }) => selected || firstAvailable || variants[0]],
];
