import { INVENTORY_CONTINUE, DEFAULT_TITLE, URL_PARAM } from '../../Constants';

/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/**
 * Variant attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['metafields', {}],
  ['available', (variant) => (
    !variant.inventory_management
    || variant.inventory_policy === INVENTORY_CONTINUE
    || variant.inventory_quantity > 0
  )],
  ['barcode', null],
  ['compare_at_price', null],
  ['featured_image', null],
  ['featured_media', null],
  ['id', 0],
  ['image', null],
  ['inventory_management', null],
  ['inventory_policy', INVENTORY_CONTINUE],
  ['inventory_quantity', 0],
  ['is_continue_selling', (variant) => variant.inventory_policy === INVENTORY_CONTINUE],
  ['is_default', (variant) => variant.title === DEFAULT_TITLE],
  ['is_sale', (variant) => variant.compare_at_price > variant.price],
  ['option1', DEFAULT_TITLE],
  ['option2', null],
  ['option3', null],
  ['options', (variant) => (
    [variant.option1, variant.option2, variant.option3].filter((value) => value)
  )],
  ['price', 0],
  ['requires_shipping', false],
  ['selected', (variant) => (
    new URLSearchParams(window.location.search).get(URL_PARAM) === String(variant.id)
  )],
  ['sku', null],
  ['taxable', false],
  ['title', DEFAULT_TITLE],
  ['url', (variant) => `?${URL_PARAM}=${variant.id}`],
  ['weight', 0],
];
