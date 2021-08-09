import throttle from 'lodash/throttle';
import loadScript from './loadScript';

/** @member {?object} api - Yotpo API singleton */
let api;

/** @member {?Promise} apiPromise - Yotpo API load promise */
let apiPromise;

/**
 * Load Yotpo Api
 *
 * @param {string} appKey - Yotpo application key
 * @returns {Promise.<object>} Promise of Yotpo API
 */
const getApi = (appKey) => {
  if (!apiPromise) {
    apiPromise = loadScript(`//staticw2.yotpo.com/${appKey}/widget.js`).then(() => {
      api = new window.Yotpo.API(window.yotpo);
      return api;
    });
  }
  return apiPromise;
};

/**
 * Refresh the Yotpo widgets
 */
const refreshWidgets = throttle(() => api.refreshWidgets(), 1000);

/**
 * Initialize a new Yotpo instance
 *
 * @param {string} appKey - Yotpo application key
 * @returns {Promise.<object>} - Promise of Yotpo API wrapper
 */
export default (appKey) => ({
  getApi: () => getApi(appKey),
  refreshWidgets: () => (api ? refreshWidgets() : getApi(appKey)),
});
