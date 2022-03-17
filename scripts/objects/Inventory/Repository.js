import axios from 'axios';
import InventoryItem from '../../utilities/inventoryItem';
import Storage from '../../utilities/storage';

/**
 * @constant {string} searchUrl - Base search URL
 * @constant {object} subscriptionProductHandle - Subscription product handle
 */
const {
  routes: { searchUrl },
  settings: { subscriptionProducts },
} = window.theme;

/** @constant {object} cache - Cached store inventory data */
const cache = {
  0: Promise.resolve({}),
};

/** @constant {number} cacheLifetime - Store inventory cache lifetime */
const cacheLifetime = 900; // Inventory is updated every 15 minutes

/** @member {number} activeStoreId - Active store ID */
let activeStoreId = 0;

/** @member {object} activeStoreInventory - Active store inventory */
let activeStoreInventory = {};

/** @constant {object} liveInventory - Inventory singleton */
const liveInventory = {};

/** @constant {Proxy} liveInventoryProxy - Inventory singleton proxy */
const liveInventoryProxy = new Proxy(liveInventory, {
  /**
   * Intercept requests for inventory quantity so they can be updated
   *
   * @param {object} inventory - Live inventory singleton
   * @param {string} sku - Variant sku
   * @returns {InventoryItem} Inventory quantity
   */
  get(inventory, sku) {
    if (!(sku in inventory)) {
      inventory[sku] = new InventoryItem(activeStoreInventory[sku] || 0);
    }
    return inventory[sku];
  },
});

/**
 * Load store inventory from source
 *
 * @param {number} storeId - Store ID
 * @returns {Promise.<object>} Promise of sku:quantity store inventory mapping
 */

const loadInventory = (storeId) => axios.get('/apps/meat-me/product_availability', { params: { store_id: storeId } })
  .then(({ data: { inventory } }) => inventory.reduce((items, item) => {
    items[item.sku] = item.quantity;
    items[item.product_id] = item.quantity; // Required for product sets, Nosto feeds
    return items;
  }, {}));

/**
 * Get store inventory, loaded from cache or from source
 *
 * @param {number} storeId - Store ID
 * @returns {Promise.<object>} Promise of sku:quantity store inventory mapping
 */
const getStoreInventory = (storeId) => {
  if (!(storeId in cache)) {
    const storage = new Storage(window.localStorage, `store_inventory_${storeId}`, cacheLifetime);
    const cachedInventory = storage.getJSON();
    if (cachedInventory) {
      cache[storeId] = Promise.resolve(cachedInventory);
    } else {
      cache[storeId] = loadInventory(storeId);
      cache[storeId].then((inventory) => storage.setJSON(inventory));
    }
  }
  return cache[storeId];
};

/**
 * Check if items are available at a store
 *
 * @param {number} storeId - Store ID
 * @param {Array} items - Line items to check
 * @returns {Promise.<object[]>} Unavailable items
 */
const checkStoreInventory = (storeId, items) => getStoreInventory(storeId)
  .then((inventory) => items.reduce((problems, item) => {
    const { _is_tax: isTaxItem } = item.properties || {};
    const isSubscriptionProduct = subscriptionProducts.includes(
      item.handle || item.product?.handle,
    );

    const isItemTrackInventory = isSubscriptionProduct || isTaxItem;

    if (isItemTrackInventory) {
      return problems;
    }

    const { _product_set: productSet } = item.properties || {};
    if (productSet) {
      const products = JSON.parse(productSet).map(({ sku, quantity, product_id: productID }) => ({
        sku, quantity, product_id: productID,
      }));
      const productSetStock = Math.min(...products
        .map((variant) => Math.floor(variant.product_id in inventory
          ? inventory[variant.product_id] / variant.quantity : 0)));

      if (item.quantity > productSetStock) {
        problems.push({ item, unavailable: item.quantity - productSetStock, reason: 'out_of_stock' });
      }
    } else {
      const { sku, quantity, max_quantity: maxQuantity } = item;
      const inventoryQuantity = sku in inventory ? inventory[sku] : 0;
      const allowedQuantity = maxQuantity ? Math
        .min(maxQuantity, inventoryQuantity) : inventoryQuantity;

      if (quantity > allowedQuantity) {
        problems.push({ item, unavailable: quantity - allowedQuantity, reason: 'out_of_stock' });
      }
    }

    return problems;
  }, []));

/**
 * Set active store ID
 * Reload live inventory if necessary
 *
 * @param {number} storeId - Store ID
 * @returns {Promise.<number>} Promise of active store ID
 */
const setActiveStoreId = (storeId) => {
  if (storeId === activeStoreId) {
    return Promise.resolve(activeStoreId);
  }

  activeStoreId = storeId;

  const liveSkus = Object.keys(liveInventory);
  if (liveSkus.length) {
    return getStoreInventory(activeStoreId).then((inventory) => {
      liveSkus.forEach((sku) => {
        liveInventory[sku].quantity = inventory[sku] || 0;
      });
      return activeStoreId;
    });
  }

  return Promise.resolve(activeStoreId);
};

/** @member {?Promise} loadPromise - Pending inventory request */
let loadPromise = null;

/**
 * Get active store inventory
 *
 * @returns {Promise.<object>} Promise of live inventory proxy
 */
const getActiveStoreInventory = () => {
  if (!loadPromise) {
    loadPromise = getStoreInventory(activeStoreId).then((inventory) => {
      activeStoreInventory = inventory;
      return { inventory: liveInventoryProxy };
    });
    loadPromise.finally(() => { loadPromise = null; });
  }
  return loadPromise;
};

/**
 * Inventory repository API
 *
 * @type {object}
 */
export default {
  checkStoreInventory,
  getActiveStoreInventory,
  getStoreInventory,
  setActiveStoreId,
};
