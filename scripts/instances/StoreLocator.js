import StoreLocator from '../components/StoreLocator';

const { settings: { gmapsApiKey: apiKey } } = window.theme;

/*
 * Store locator instance options
 */
export default {
  components: {
    StoreLocator,
  },
  data: {
    apiKey,
  },
};
