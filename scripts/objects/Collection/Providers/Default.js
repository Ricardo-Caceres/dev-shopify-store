import axios from 'axios';

/** @constant {string} collectionsUrl - Base product URL */
const { collectionsUrl } = window.theme.routes;

/**
 * Collection data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Collection handle
 * @returns {Promise} Collection data
 */
export default ({ handle }) => axios.get(`${collectionsUrl}/${handle}.json`)
  .then(({ data }) => data.collection);
