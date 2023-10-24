import axios from 'axios';
import storeFactory from './Factory';

/**
 * Get store by ID
 *
 * @param {number} id - Store ID
 * @returns {Promise<object>} Store object
 */
const getStore = (id) => storeFactory.load({}, { id });

/**
 * Find store by zip code
 *
 * @param {object} params - Search parameters
 * @param {string} params.zip - Zip Code
 * @param {number} params.radius - Radius in miles
 * @returns {Promise<object>} Store that serves the zip code
 */
const findStore = async ({ zip, radius }) => {
  const params = {
    zip_code: zip,
    distance: radius,
  };
  try {
    const { data: { store, subscription_eligible: subscriptionEligible } } = await axios.get('/apps/meat-me/locate_store', { params });
    return storeFactory.create({ ...store, subscription_eligible: subscriptionEligible });
  } catch (error) {
    window.console.warn(error);
    return null;
  }
};

/**
 * Find stores by coordinates
 *
 * @param {object} params - Search parameters
 * @param {string} params.latitude - Position latitude
 * @param {string} params.longitude - Position longitude
 * @param {number} params.radius - Radius in miles
 * @returns {Promise<object[]>} Stores found within radius
 */
const findStores = async ({ latitude, longitude, radius }) => {
  const params = {
    latitude,
    longitude,
    distance: radius,
  };
  try {
    const { data: { stores } } = await axios.get('/apps/meat-me/stores', { params });
    return stores.map((storeData) => storeFactory.create(storeData));
  } catch (error) {
    window.console.warn(error);
    return [];
  }
};

/**
 * Stores repository API
 *
 * @type {object}
 */
export default {
  getStore,
  findStore,
  findStores,
};
