/**
 * MeatMe Algolia products adapter
 *
 * In this file, modifications to the Algolia products data can be made to
 * match the attributes and product normalization format of the codebase
 *
 * @param {object} searchData - Algolia response containing hits
 * @returns {object} Algolia response containing adapted hits
 */
export default (searchData) => {
  const {
    hits,
    ...etc
  } = searchData;

  // adapt here

  const adaptedData = {
    hits,
    ...etc,
  };
  return adaptedData;
};
