import axios from 'axios';
import cartFactory from './Factory';

/** @constant {string} cartUrl - Base cart URL */
const { routes: { cartUrl } } = window.theme;

/** @constant {object} singleton - Cart singleton */
const singleton = cartFactory.create();

/** @member {boolean} stale - True if the cart singleton needs to be refreshed */
let stale = true;

/** @member {Promise|null} loadPromise - Pending cart fetch request promise */
let loadPromise = null;

/** @member {Promise} updateQueue - Cart update queue */
let updateQueue = Promise.resolve();

/**
 * Queue cart requests
 *
 * @param {string} method - Request method
 * @param {string} url - Request URL
 * @param {object} params - Request parameters
 * @returns {Promise<object>} Promise to the response data
 */
const queue = (method, url, params = {}) => {
  const promise = updateQueue.then(() => axios[method](url, params)).then(
    (response) => response.data,
  );
  updateQueue = updateQueue.then(promise).catch((error) => window.console.warn(error));
  return promise;
};

/**
 * Success callback for cart operations that return the full cart
 *
 * @param {object} cartData - Updated cart data
 * @param {boolean} partial - True if partial data
 * @returns {object} Cart singleton
 */
const cartCallback = (cartData, partial = false) => {
  stale = partial;
  Object.assign(singleton, cartFactory.hydrate(singleton, cartData));
  return singleton;
};

/**
 * Success callback for cart operations that return line items
 *
 * @param {object} itemsData - New line items
 * @returns {object[]} Added line items
 */
const itemsCallback = (itemsData) => {
  stale = true;
  return itemsData.items;
};

/**
 * `Fetch` cart data
 *
 * @returns {Promise<object>} Promise to the cart singleton
 */
const fetch = () => {
  if (!loadPromise) {
    loadPromise = cartFactory.load(singleton).then(cartCallback).finally(() => {
      loadPromise = null;
    });
  }
  return loadPromise;
};

/**
 * Get cart singleton
 * Fetches updated cart if stale
 *
 * @returns {Promise<object>} Promise to the cart singleton
 */
const getCart = () => (stale ? fetch() : Promise.resolve(singleton));

/**
 * Add items to the cart
 *
 * @param {object} params - Line items to add
 * @returns {Promise<object[]>} Promise to the add line items
 * @see {@link https://shopify.dev/docs/themes/ajax-api/reference/cart#post-cart-add-js|Shopify Cart API reference}
 */
const add = (params) => queue('post', `${cartUrl}/add.js`, params).then(itemsCallback);

/**
 * Updates the cart
 *
 * @param {object} params - Cart updates
 * @returns {Promise<object>} Promise to the cart singleton
 * @see {@link https://shopify.dev/docs/themes/ajax-api/reference/cart#post-cart-update-js|Shopify Cart API reference}
 */
const update = (params) => queue('post', `${cartUrl}/update.js`, params).then(() => {
  stale = true;
  return getCart();
});

/**
 * Changes a cart item
 *
 * @param {object} params - Line item to change
 * @returns {Promise<object>} Promise to the cart singleton
 * @see {@link https://shopify.dev/docs/themes/ajax-api/reference/cart#post-cart-change-js|Shopify Cart API reference}
 */
const change = (params) => queue('post', `${cartUrl}/change.js`, params).then(() => {
  stale = true;
  return getCart();
});

/**
 * Clear cart items
 *
 * @returns {Promise<object>} Promise to the cart singleton
 * @see {@link https://shopify.dev/docs/themes/ajax-api/reference/cart#post-cart-clear-js|Shopify Cart API reference}
 */
const clear = () => queue('post', `${cartUrl}/clear.js`).then(cartCallback);

/**
 * Update cart attributes
 *
 * @param {object} attributes - Attribute key/value pairs
 * @returns {Promise<object>} Promise to the cart singleton
 */
const updateAttributes = (attributes) => update({ attributes });

/**
 * Remove cart attributes
 *
 * @param {Array} keys - Attribute keys
 * @returns {Promise<object>} Promise to the cart singleton
 */
const removeAttributes = (keys) => {
  const attributes = keys.reduce((object, key) => ({ ...object, [key]: null }), {});
  return update({ attributes });
};

/**
 * Clear cart attributes
 *
 * @returns {Promise<object>} Promise to the cart singleton
 */
const clearAttributes = () => removeAttributes(Object.keys(getCart().attributes));

/**
 * Update cart note
 *
 * @param {string} note - Cart note
 * @returns {Promise<object>} Promise to the cart singleton
 */
const updateNote = (note) => update({ note });

/**
 * Clear cart note
 *
 * @returns {Promise<object>} Promise to the cart singleton
 */
const clearNote = () => update({ note: '' });

/**
 * Add items to the cart
 *
 * @param {Array} items - Line items to add
 * @returns {Promise<object[]>} Promise to the add line items
 */
const addItems = (items) => add({ items });

/**
 * Update line item quantities
 *
 * @param {Array} items - Line items to update
 * @returns {Promise<object>} Promise to the cart singleton
 */
const updateItems = (items) => {
  const updates = Object.assign({}, ...items.map((item) => ({ [item.id]: item.quantity })));
  return update({ updates });
};

/**
 * Remove line items
 *
 * @param {Array} items - Line items to remove
 * @returns {Promise<object>} Promise to the cart singleton
 */
const removeItems = (items) => {
  const updates = Object.assign({}, ...items.map((item) => ({ [item.id]: 0 })));
  return update({ updates });
};

/**
 * Clear all line items, attributes, and note
 *
 * @returns {Promise<object>} Promise to the cart singleton
 */
const clearAll = () => {
  const cart = getCart();
  return update({
    attributes: Object.assign({}, ...Object.keys(cart.attributes).map((key) => ({ [key]: null }))),
    note: '',
    updates: Object.assign({}, ...cart.items.map((item) => ({ [item.id]: 0 }))),
  });
};

/**
 * Get minimal cart data required to rebuild cart
 *
 * @returns {Promise<object>} Promise to minimal cart data
 */
const getMinimalCartData = () => getCart().then(({ attributes, note, items }) => ({
  attributes,
  items: items.map(({ id, properties, quantity }) => ({ id, properties, quantity })),
  note,
}));

/**
 * Restores the cart from minimal cart data
 *
 * @param {object} cartData - Cart data to restore
 * @returns {Promise<object>} Promise to the cart singleton
 */
const restoreCart = (cartData) => {
  const { attributes = {}, note, items = [] } = cartData;
  return addItems(items.reverse()).then(() => update({ attributes, note }));
};

/**
 * Cart repository API
 *
 * @type {object}
 */
export default {
  fetch,
  update,
  change,
  clear,
  getCart,
  setCart: cartCallback,
  setPartialCart: (cartData) => cartCallback(cartData, true),
  addAttributes: updateAttributes,
  updateAttributes,
  removeAttributes,
  clearAttributes,
  updateNote,
  clearNote,
  addItems,
  updateItems,
  changeItem: change,
  removeItems,
  clearItems: clear,
  clearAll,
  getMinimalCartData,
  restoreCart,
};
