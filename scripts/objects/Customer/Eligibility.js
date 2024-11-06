import axios from 'axios';

/**
 * Get eligibility by zip code
 *
 * @returns {Promise<object>} A promise that resolves to the eligibility data.
 */
const getEligibilityZip = () => axios.get('https://www.wildfork-beta.mx/wildfork/v1/facade/zipcodes', {
  headers: {
    accept: '*/*',
    'accept-language': 'es-ES,es;q=0.9',
    'cache-control': 'no-cache',
    'ocp-apim-subscription-key': '5455295fc37d4056af596271c80d9f15',
  },
})
  .then((response) => response.data)
  .catch((err) => window.console.warn(err));

/**
 * Get eligibility by zip code
 *
 * @param sku
 * @returns {Promise<object>} A promise that resolves to the eligibility data.
 */
const getEligibilityZipWithSku = (sku) => axios.get(`https://www.wildfork-beta.mx/wildfork/v1/facade/product/${sku}/slug`, {
  headers: {
    accept: '*/*',
    'ocp-apim-subscription-key': '5455295fc37d4056af596271c80d9f15',
    'x-wildfork-locale': 'es-MX',
  },
})
  .then((response) => response.data)
  .catch((err) => window.console.warn(err));

export default { getEligibilityZip, getEligibilityZipWithSku };
