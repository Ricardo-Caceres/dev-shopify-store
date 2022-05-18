import { getProducts, buildProductQuery } from '../../../utilities/algoliaClient';
import { normalizeData, createProducts } from '../../../utilities/productNormalization';

import { collectionProductsFactory } from '../../Collection/Factory';

const {
  settings: { oosRecommendationsLimit, oosFallbackCollectionHandle },
} = window.theme;

export default ({
  productHandle,
  enableRules = false,
  filters = '',
}) => {
  const options = {
    ...buildProductQuery(),
    similarQuery: productHandle,
    enableRules,
    filters,
  };

  /**
   * Check if product is in stock
   *
   * @param {object} product - Recommended Product
   * @returns {boolean} True if product is in stock, false otherwise
   */
  function checkStock(product) {
    return product.selected_or_first_available_variant.inventory_quantity.quantity > 0;
  }

  /**
   * Checks if the similarSearch query provided enough recommendations based on limit set by client
   * If yes, we just return the original recommendations, if not we add fallback recommendations
   *
   * @param {Array} recommendations - Recommendations curated by similarSearch query
   * @param {boolean} isMissingRecommendations - Whether we need to add fallback recommendations
   * @returns {Array} Final recommendations
   */
  function fillMissingRecommendations(recommendations, isMissingRecommendations) {
    return new Promise((resolve) => {
      if (!isMissingRecommendations) resolve(recommendations);

      const productDict = {};

      recommendations.forEach((prod) => { // allows for quick lookups in loop below
        productDict[prod.id] = '';
      });

      collectionProductsFactory.load(
        {},
        { handle: oosFallbackCollectionHandle, limit: oosRecommendationsLimit + 10 },
      )
        .then((collection) => {
          const fallbackProducts = collection.products;

          for (let i = 0; i < fallbackProducts.length; i += 1) {
            if (recommendations.length === oosRecommendationsLimit) break;

            // avoid duplicate products and out of stock products
            if (!(fallbackProducts[i].id in productDict) && checkStock(fallbackProducts[i])) {
              fallbackProducts[i].fallback_recommendation = true;
              recommendations.push(fallbackProducts[i]);
            }
          }

          resolve(recommendations);
        });
    });
  }

  /**
   * Returns related products based on a product's handle and query options
   *
   * @param {object} options - Options passed to the Algolia query
   * @returns {object} Object containing similar produts and data about query results
   */
  return getProducts(options)
    .then((results) => createProducts(normalizeData(results))
      .then((recommendations) => {
        const inStockRecommendations = recommendations.flat()
          .filter((product) => checkStock(product))
          .slice(0, oosRecommendationsLimit); // match # of results to the specified length param

        const isMissingRecommendations = inStockRecommendations.length < oosRecommendationsLimit;

        return fillMissingRecommendations(inStockRecommendations, isMissingRecommendations)
          .then((finalRecommendations) => ({
            performed: true,
            results: finalRecommendations,
            results_count: results.hits.length,
            terms: productHandle,
            types: ['product'],
          }));
      }));
};
