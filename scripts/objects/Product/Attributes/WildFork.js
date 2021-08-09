/* eslint-disable camelcase */
// TODO: Create MeatMe specific attributes

import DefaultAttributes from './Default';

const normalizeProductSets = (product) => {
  const productSet = product.metafields?.wildfox?.product_set;
  const productBundle = product.metafields?.wildfox?.bundle_product_ids;
  if (productSet) {
    return productSet.product_set;
  }

  if (productBundle) {
    return productBundle.map((bundleItem) => ({
      ...bundleItem,
      quantity: bundleItem.qty,
    }));
  }

  return undefined;
};

export default DefaultAttributes.concat([
  /**
   * @param {object} product - Product
   * @returns {string} - Number of pieces for the product
   */
  ['pieces', (product) => (product.metafields?.wildfox?.quantity_units_pieces || '')],
  /**
   * @param {object} product - Product
   * @returns {number} - The product's weight
   */
  ['net_weight', (product) => (parseFloat(product.metafields?.wildfox?.net_weight) || 0)],
  /**
   * @param {object} product - Product
   * @returns {string} - The unit for the product's weight
   */
  ['weight_unit', (product) => (product.metafields?.wildfox?.weight_unit || 'LB')],
  /**
   * @param {object} product - Product
   * @returns {boolean} Whether this product is variable weight or not
   */
  ['variable_weight', (product) => (!!product.metafields?.wildfox?.max_weight)],
  /**
   * Product's price per unit of weight, variable weights product store this info in
   * a metafields. For fixed weight products we must calculate it
   *
   * @param {object} product - Product
   * @returns {number} - The price per unit of this product
   */
  ['price_per_unit', (product) => Math.round(
    parseFloat(product.metafields?.wildfox?.price_per_unit) * 100
    || (product.price / parseFloat(product.net_weight)),
  )],
  /**
   * @param {object} product - Product
   * @returns {number} - The price to be displayed
   */
  ['display_price', (product) => {
    if (product.variable_weight) {
      return Math.round(product.net_weight * product.price_per_unit);
    }

    return product.price;
  }],
  /**
   * @param {object} product - Product
   * @returns {string} - The subtitle for this product
   */
  ['subtitle', (product) => (product.metafields?.wildfox?.product_sub)],
  ['max_quantity', (product) => parseInt(product.metafields?.wildfox?.max_quantity, 10)],
  ['product_set', normalizeProductSets],
  ['reviews_average', ({ metafields: { yotpo = {} } }) => parseFloat(yotpo.reviews_average) || 0],
  ['reviews_count', ({ metafields: { yotpo = {} } }) => parseInt(yotpo.reviews_count, 10) || 0],
]);
