import { AddressForm } from '@shopify/theme-addresses';
import axios from 'axios';

const { routes: { accountAddressesUrl } } = window.theme;

/**
 * Customer addresses component definition
 * This component adds dynamic functionality to the customer address form
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * Customer address
     *
     * @type {object}
     */
    address: Object,
    /**
     * Locale string
     *
     * @type {string}
     */
    locale: String,
  },
  data() {
    return {
      isPhoneFormatInfoShown: false,
    };
  },
  components: {
    tippy: () => import(/* webpackChunkName: "tippy" */ 'vue-tippy').then(({ TippyComponent }) => TippyComponent),
  },
  /**
   * Localize the address form after component mounts
   */
  mounted() {
    if (this.$refs.addressForm) {
      this.$refs.addressForm.addEventListener('submit', (event) => {
        this.saveAddress();
        event.preventDefault();
      });
    }
    if (this.$refs.addressFields) {
      AddressForm(this.$refs.addressFields, this.locale, { shippingCountriesOnly: true });
    }
  },
  methods: {
    saveAddress() {
      const url = accountAddressesUrl + (this.address.id ? `/${this.address.id}` : '');
      const data = new FormData(this.$refs.addressForm);
      if (this.address.id) {
        data.set('_method', 'put');
      }
      axios.post(url, data).then(() => {
        window.location.reload();
      });
    },
  },
};
