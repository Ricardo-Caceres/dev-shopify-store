import axios from 'axios';

/** @constant {string} searchUrl - Base product URL */
const { routes: { searchUrl } } = window.theme;

/**
 * Store data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.id - Store ID
 * @returns {Promise} Store data
 */
export default ({ id }) => axios.get(`${searchUrl}/?q=${id}&view=stores`)
  .then(({ data }) => data);
