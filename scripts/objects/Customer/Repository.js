import axios from 'axios';
import CustomerAttributes from './Attributes/WildFork';
import Factory from '../Factory';
import Storage from '../../utilities/storage';
import StoresRepository from '../Stores/Repository';
import StoreAttributes from '../Stores/Attributes/Default';

/** @constant {Storage} locationCache - User location cache storage */
const locationCache = new Storage(window.localStorage, 'user_location');

/** @constant {Storage} storeCache - User store cache storage */
const storeCache = new Storage(window.localStorage, 'user_store');

/** @constant {Factory} factory - Customer factory */
const factory = new Factory(CustomerAttributes);
/** @constant {Factory} factory - Store factory */
const storeFactory = new Factory(StoreAttributes);

/**
 * Loads customer data from storage
 *
 * @returns {object} Stored customer data
 */
const loadFromStorage = () => {
  const cache = {
    location: locationCache.getJSON(),
    store: null,
  };

  const store = storeCache.getJSON();
  if (store) {
    cache.store = storeFactory.create(store);
  }

  return Object.keys(cache).reduce((values, key) => (
    cache[key] === null ? values : { ...values, [key]: cache[key] }
  ), {});
};

/**
 * Save customer data to storage
 *
 * @param {object} data - Customer data to store
 * @returns {object} Stored customer data
 */
const saveToStorage = (data) => {
  const { location, store } = data;

  location ? locationCache.setJSON(location) : locationCache.remove();
  store ? storeCache.setJSON(store) : storeCache.remove();

  return data;
};

/** @constant {object} customerData - Customer data from Liquid */
const { customer: customerData = {} } = window.theme;

/** @constant {object} singleton - Customer singleton */
const singleton = factory.create({ ...customerData, ...loadFromStorage() });

/**
 * Get customer singleton
 *
 * @returns {object} Customer singleton
 */
const getCustomer = () => singleton;

/**
 * Set Favourites for customer
 *
 * @param {Array} favorites - Customer favourites data
 * @returns {Promise<object>} - Customer singleton
 */
const setFavorites = (favorites) => {
  const data = {
    customer_id: singleton.id,
    namespace: 'wishlist',
    key: 'favorites',
    content: favorites.join(','),
  };
  singleton.favorites = favorites;
  return axios.post('/apps/wildfox/customer_metafield', data);
};

/**
 * Set customer location
 *
 * @param {string} location - Customer zip code
 * @returns {Promise<object>} - Customer singleton
 */
const setLocation = (location) => {
  const params = {
    zip: location,
    radius: 25,
  };
  const promise = StoresRepository.findStore(params).then((store) => {
    singleton.location = location;
    singleton.store = store;
    return singleton;
  });

  promise.then(({ location: userLocation, store }) => {
    saveToStorage({ location: userLocation, store });
  });

  return promise;
};

/**
 * Set customer marketing preference
 *
 * @param {boolean} subscription - True if the customer accepts marketing
 * @returns {Promise} Save request
 */
const setAcceptsMarketing = (subscription) => {
  const { email } = singleton;
  const data = Object.entries({ email, subscription }).reduce((formData, [key, value]) => {
    formData.set(key, value);
    return formData;
  }, new FormData());
  return axios.post('/apps/wildfox/sub_update', data);
};

/**
 * Customer repository API
 *
 * @type {object}
 */
export default {
  getCustomer,
  setAcceptsMarketing,
  setFavorites,
  setLocation,
};
