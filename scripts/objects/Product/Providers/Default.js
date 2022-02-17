import axios from 'axios';
import variantFactory from '../../Variant/Factory';

/** @constant {string} productsUrl - Base product URL */
const { routes: { productsUrl } } = window.theme;

/**
 * Create variant entities
 *
 * @param {Array} variantsData - Array of raw variant data
 * @returns {Promise.<object[]>} Promise to hydrated variant entities
 */
const createVariants = (variantsData) => Promise.all(
  variantsData.map((variantData) => variantFactory.create(variantData)),
);

/**
 * Product data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Product handle
 * @returns {Promise.<object>} Promise to product data
 */
export default ({ handle }) => axios.get(`${productsUrl}/${handle}.js`)
  .then(({ data }) => createVariants(data.variants).then((variants) => ({ ...data, variants })));
