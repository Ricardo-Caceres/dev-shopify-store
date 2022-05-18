import axios from 'axios';

/** @constant {string} collectionsUrl - Base product URL */
const { routes: { collectionsUrl } } = window.theme;

/**
 * Collection data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Collection handle
 * @returns {Promise.<object>} Promise to collection data
 */
export default ({ handle }) => axios.get(`${collectionsUrl}/${handle}.json`)
  .then(({ data }) => data.collection);
