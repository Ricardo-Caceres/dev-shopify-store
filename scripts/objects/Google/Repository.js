import GoogleMapsApiLoader from 'google-maps-api-loader';

/** @constant {string} apiKey - Google Maps API key */
const { settings: { gmapsApiKey: apiKey } } = window.theme;

/** @constant {object} cache - Cached requests */
const cache = {};

/**
 * Get Google Maps API
 *
 * @param {object} options - API options
 * @returns {object} Google Maps API
 */
const getMapsApi = (options = {}) => {
  const params = {
    libraries: ['places'],
    apiKey,
    ...options,
  };
  const cacheKey = JSON.stringify(params);
  if (!(cacheKey in cache)) {
    cache[cacheKey] = GoogleMapsApiLoader(params).then(({ maps }) => maps);
  }
  return cache[cacheKey];
};

/**
 * Get Google Maps Geocoder
 *
 * @param {object} options - API options
 * @returns {object} Google Maps Geocoder instance
 */
const getGeocoder = (options = {}) => getMapsApi(options).then((mapsApi) => new mapsApi.Geocoder());

/**
 * Google Reposity API
 */
export default {
  getGeocoder,
  getMapsApi,
};
