import axios from 'axios';

/**
 * Get eligibility by zip code
 *
 * @returns {Promise<object>} A promise that resolves to the eligibility data.
 */
const getEligibilityZip = () => axios.get('https://wfretail-dev.wildfork-beta.mx/wildfork/v1/facade/zipcodes', {
  headers: {
    accept: '*/*',
    'accept-language': 'es-ES,es;q=0.9',
    'cache-control': 'no-cache',
    'ocp-apim-subscription-key': '0f18f7c9aa794f9899159e58e757d3e6',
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
const getEligibilityZipWithSku = (sku) => axios.get(`https://wfretail-dev.wildfork-beta.mx/wildfork/v1/facade/product/${sku}/slug`, {
  headers: {
    accept: '*/*',
    'ocp-apim-subscription-key': '0f18f7c9aa794f9899159e58e757d3e6',
    'x-wildfork-locale': 'es-MX',
  },
})
  .then((response) => response.data)
  .catch((err) => window.console.warn(err));

export default { getEligibilityZip, getEligibilityZipWithSku };
