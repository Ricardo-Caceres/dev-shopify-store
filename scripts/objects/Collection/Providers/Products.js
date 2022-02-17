import axios from 'axios';
import productFactory from '../../Product/Factory';
import variantFactory from '../../Variant/Factory';

/** @constant {string} collectionsUrl - Base product URL */
const { routes: { collectionsUrl } } = window.theme;

const normalizeData = (productData) => productData.map((product) => {
  const { product_type: type } = product;
  const variants = product.variants.map((variant) => ({
    ...variant,
    compare_at_price: variant.compare_at_price * 100,
    price: variant.price * 100,
  }));
  return { ...product, type, variants };
});

/**
 * Create product entities
 *
 * @param {Array} productsData - Array of raw product data
 * @returns {Promise.<object[]>} Promise to hydrated product entities
 */
const createProducts = (productsData) => Promise.all(productsData.map((productData) => {
  const { variants: variantsData } = productData;
  return Promise.all(variantsData.map((variantData) => variantFactory.create(variantData)))
    .then((variants) => productFactory.create({ ...productData, variants }));
}));

/**
 * Collection products data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Collection handle
 * @param {number} params.limit - Page size
 * @param {number} params.page - Page number
 * @returns {Promise.<object>} Promise to collection products data
 */
export default ({ handle, limit = 10, page = 1 }) => (
  axios.get(`${collectionsUrl}/${handle}/products.json?limit=${limit}&page=${page}`)
    .then(({ data }) => createProducts(normalizeData(data.products)))
    .then((products) => ({ products }))
);
