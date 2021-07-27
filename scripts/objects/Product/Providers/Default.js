import axios from 'axios';
import Factory from '../../Factory';
import VariantAttributes from '../../Variant/Attributes/Default';

/** @constant {string} productsUrl - Base product URL */
const { productsUrl } = window.theme.routes;

/**
 * Create variant entities
 *
 * @param {Array} variantsData - Array of raw variant data
 * @returns {object[]} Hydrated variant entities
 */
const createVariants = (variantsData) => {
  const variantFactory = new Factory(VariantAttributes);
  return Promise.all(variantsData.map((variantData) => variantFactory.load(variantData)));
};

/**
 * Product data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Product handle
 * @returns {Promise} Product data
 */
export default ({ handle }) => axios.get(`${productsUrl}/${handle}.js`)
  .then(({ data }) => createVariants(data.variants).then((variants) => ({ ...data, variants })));
