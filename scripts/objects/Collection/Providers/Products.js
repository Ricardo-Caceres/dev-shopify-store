import axios from 'axios';
import Factory from '../../Factory';
import ProductAttributes from '../../Product/Attributes/Default';
import VariantAttributes from '../../Variant/Attributes/Default';

/** @constant {string} collectionsUrl - Base product URL */
const { collectionsUrl } = window.theme.routes;

const normalizeData = (productData) => productData.map((product) => {
  const variants = product.variants.map((variant) => ({
    ...variant,
    compare_at_price: variant.compare_at_price * 100,
    price: variant.price * 100,
  }));
  return { ...product, variants };
});

/**
 * Create product entities
 *
 * @param {Array} productsData - Array of raw product data
 * @returns {object[]} Hydrated product entities
 */
const createProducts = (productsData) => {
  const productFactory = new Factory(ProductAttributes);
  const variantFactory = new Factory(VariantAttributes);
  return Promise.all(productsData.map((productData) => {
    const { variants: variantsData } = productData;
    return Promise.all(variantsData.map((variantData) => variantFactory.load(variantData)))
      .then((variants) => productFactory.load({ ...productData, variants }));
  }));
};

/**
 * Collection products data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Collection handle
 * @param {number} params.limit - Page size
 * @param {number} params.page - Page number
 * @returns {Promise} Collection products data
 */
export default ({ handle, limit = 10, page = 1 }) => (
  axios.get(`${collectionsUrl}/${handle}/products.json?limit=${limit}&page=${page}`)
    .then(({ data }) => createProducts(normalizeData(data.products)))
    .then((products) => ({ products }))
);
