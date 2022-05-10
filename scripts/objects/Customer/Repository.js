import axios from 'axios';
import customerFactory from './Factory';
import Storage from '../../utilities/storage';
import StoreRepository from '../Store/Repository';
import storeFactory from '../Store/Factory';

/** @constant {Storage} locationCache - User location cache storage */
const locationCache = new Storage(window.localStorage, 'user_location');

const locationCacheProxy = new Proxy(locationCache, {
  get(target, prop) {
    if (typeof target[prop] === 'function' && prop === 'getJSON') {
      return new Proxy(target[prop], {
        apply(targetFunction, thisArg, argumentsList) {
          const zipcodeFormat = window.localStorage.getItem(target.key);
          if (Number(zipcodeFormat) && !zipcodeFormat.includes('""')) {
            return zipcodeFormat;
          }

          return Reflect.apply(targetFunction, thisArg, argumentsList);
        },
      });
    }

    return Reflect.get(target, prop);
  },
});

/** @constant {Storage} storeCache - User store cache storage */
const storeCache = new Storage(window.localStorage, 'user_store');

/** @constant {Storage} storeCache - User store cache storage */
const emailCache = new Storage(window.localStorage, 'user_email');

/**
 * Save customer location and assigned store data to storage
 *
 * @param {object} data - Customer data to store
 * @returns {object} Stored customer data
 */
const saveLocationDetailsToStorage = (data) => {
  const { location, store } = data;

  location ? locationCache.setJSON(location) : locationCache.remove();
  store ? storeCache.setJSON(store) : storeCache.remove();

  return data;
};

/**
 * Loads customer data from storage
 *
 * @returns {object} Stored customer data
 */
const loadFromStorage = () => {
  const cache = {
    location: locationCacheProxy.getJSON(),
    store: null,
    email: emailCache.getJSON(),
  };

  const cachedStore = storeCache.getJSON();
  if (cachedStore) {
    cache.store = storeFactory.create(cachedStore);
  }

  if (!cache.store && cache.location) {
    const params = {
      zip: cache.location,
      radius: 25,
    };
    // fetch the store and set to the cached object
    const promise = StoreRepository.findStore(params).then((store) => {
      cache.store = store;
      return cache;
    });

    promise.then(({ location: userLocation, store }) => {
      saveLocationDetailsToStorage({ location: userLocation, store });
    });
  }
  return Object.keys(cache).reduce((values, key) => (
    cache[key] === null ? values : { ...values, [key]: cache[key] }
  ), {});
};

const saveCustomerDetailsToStorage = ({ email }) => {
  email ? emailCache.setJSON(email) : emailCache.remove();
};

/** @constant {object} customerData - Customer data from Liquid */
const { customer: customerData = {} } = window.theme;

if (customerData) {
  saveCustomerDetailsToStorage(customerData);
}

/** @constant {object} singleton - Customer singleton */
const singleton = customerFactory.create({ ...customerData, ...loadFromStorage() });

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
  return axios.post('/apps/meat-me/customer_metafield', data);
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
  const promise = StoreRepository.findStore(params).then((store) => {
    singleton.location = location;
    singleton.store = store;
    return singleton;
  });

  promise.then(({ location: userLocation, store }) => {
    saveLocationDetailsToStorage({ location: userLocation, store });
  });

  return promise;
};

/**
 * Get customer's membership details from cache, otherwise from Wildfox
 *
 * @returns {Promise<object>} - Customer Membership Details
 */
const getMembershipDetails = () => {
  if (!singleton.id) return Promise.reject(new Error('Customer id not defined.'));

  return axios.get('/apps/wildfox/active_membership', { params: { customer_id: singleton.id } })
    .then(({ data: membershipDetails }) => membershipDetails)
    .catch((err) => window.console.warn(err));
};

/**
 * Set customer's membership details
 *
 */
const setMembershipDetails = () => {
  getMembershipDetails()
    .then((membershipDetails) => {
      let expiryTimestamp = null;
      if (membershipDetails.expiration_date) {
        expiryTimestamp = new Date(membershipDetails.expiration_date).getTime();
      }
      singleton.active_membership_id = membershipDetails.active_membership_id;
      singleton.membership_expiration_date = expiryTimestamp;
    })
    .catch((err) => window.console.warn(err));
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
  return axios.post('/apps/meat-me/sub_update', data);
};

/**
 * Sends the associated customer an email to update their subscription payment information
 *
 * @returns {Promise} Update payment email request
 */
const sendPaymentUpdateEmail = () => {
  const data = {
    customer_id: singleton.id,
  };

  return axios.post('/apps/wildfox/send_payment_method_update_email', data);
};

/**
 * Checks whether an order was made within the month range set by the client
 *
 * @param {string} date The date the order was made, in unix time
 * @returns {boolean} Represents whether given date is within set range
 */
const isDateWithinRange = (date) => {
  const dateMilliseconds = date * 1000;
  const monthRange = window.theme.settings.previously_ordered_range_months;
  const orderDate = new Date(dateMilliseconds);
  const currentDate = new Date();
  const totalMonths = currentDate.getFullYear() * 12 + currentDate.getMonth();
  const totalMonthsOrder = orderDate.getFullYear() * 12 + orderDate.getMonth();

  return totalMonths - totalMonthsOrder <= monthRange;
};

/**
 * Iterates through customer orders in order to list
 * previously ordered products with their most recently ordered date
 * Does not include product in returned Map if it was ordered outside of range set by client
 *
 * @returns {Map} Map of objects: key is ordered product handle and value is most recent order date
 */
const getPreviouslyOrderedProductDates = () => {
  if (singleton.previously_ordered_product_dates) {
    return singleton.previously_ordered_product_dates;
  }

  const previouslyOrderedProductDates = new Map();

  singleton.orders.forEach((order) => {
    order.line_items.forEach((lineItem) => {
      if (!previouslyOrderedProductDates.has(lineItem) && isDateWithinRange(order.created_at)) {
        previouslyOrderedProductDates.set(lineItem, order.created_at);
      }
    });
  });

  singleton.previously_ordered_product_dates = previouslyOrderedProductDates;

  return previouslyOrderedProductDates;
};

/**
 * Cancel membership
 *
 * @returns {Promise} Update payment email request
 */
const cancelMembership = () => {
  if (!singleton.id) return Promise.reject(new Error('Customer id not defined.'));
  if (!singleton.active_membership_id) return Promise.reject(new Error('Customer is not a member.'));

  return axios.get('/apps/wildfox/cancel_membership',
    {
      params: {
        customer_id: singleton.id,
        subscription_contract_id: singleton.active_membership_id,
      },
    })
    .catch((err) => window.console.warn(err));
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
  sendPaymentUpdateEmail,
  setMembershipDetails,
  cancelMembership,
  getPreviouslyOrderedProductDates,
};
