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
const findStore = ({ zip, radius }) => {
  const params = {
    zip_code: zip,
    distance: radius,
  };
  return axios.get('/apps/meat-me/locate_store', { params })
    .then(({
      data: {
        store,
        subscription_eligible: subscriptionEligible,
      },
    }) => storeFactory.create({ ...store, subscription_eligible: subscriptionEligible }))
    .catch((error) => {
      window.console.warn(error);
      return null;
    });
};

/**
 * Find stores by coordinates
 *
 * @param {object} params - Search parameters
 * @param {string} params.latitude - Postion latitude
 * @param {string} params.longitude - Position longitude
 * @param {number} params.radius - Radius in miles
 * @returns {Promise<object[]>} Stores found within radius
 */
const findStores = ({ latitude, longitude, radius }) => {
  const params = {
    latitude,
    longitude,
    distance: radius,
  };
  return axios.get('/apps/meat-me/stores', { params })
    .then(({ data: { stores } }) => stores.map((storeData) => storeFactory.create(storeData)))
    .catch((error) => {
      window.console.warn(error);
      return [];
    });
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
