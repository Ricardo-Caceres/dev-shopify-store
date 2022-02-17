import { INVENTORY_CONTINUE, DEFAULT_TITLE, URL_PARAM } from '../../Constants';

/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Variant attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['barcode', null],
  ['compare_at_price', null],
  ['featured_image', null],
  ['featured_media', null],
  ['id', 0],
  ['image', null],
  ['inventory_management', null],
  ['inventory_policy', INVENTORY_CONTINUE],
  ['inventory_quantity', 0],
  ['option1', DEFAULT_TITLE],
  ['option2', null],
  ['option3', null],
  ['price', 0],
  ['requires_shipping', false],
  ['sku', null],
  ['taxable', false],
  ['title', DEFAULT_TITLE],
  ['weight', 0],
  // Depends on option1, option2, option3
  ['options', ({ option1, option2, option3 }) => (
    [option1, option2, option3].filter((value) => value)
  )],
  // Depends on id
  ['url', ({ id }) => `?${URL_PARAM}=${id}`],
  ['selected', ({ id }) => (
    new URLSearchParams(window.location.search).get(URL_PARAM) === String(id)
  )],
  // Depends on inventory_management, inventory_policy, inventory_quantity
  ['available', ({
    inventory_management: management,
    inventory_policy: policy,
    inventory_quantity: quantity,
  }) => !management || policy === INVENTORY_CONTINUE || quantity > 0],
  // Depends on inventory_policy
  ['is_continue_selling', ({ inventory_policy: policy }) => policy === INVENTORY_CONTINUE],
  // Depends on title
  ['is_default', ({ title }) => title === DEFAULT_TITLE],
  // Depends on compare_at_price, price
  ['is_sale', ({ compare_at_price: compareAt, price }) => compareAt > price],
];
