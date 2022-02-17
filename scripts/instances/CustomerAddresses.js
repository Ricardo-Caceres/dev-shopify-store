import axios from 'axios';
import CustomerAddressForm from '../components/CustomerAddressForm';

/**
 * @constant {object[]} addressesData - Customer addresses data
 * @constant {string} accountAddressesUrl - Customer addresses route
 * @constant {string} locale - Shop locale
 */
const {
  customer: { addresses: addressesData },
  routes: { accountAddressesUrl },
  shop: { locale },
} = window.theme;

/** @constant {object} addresses - Customer addresses by id */
const addresses = addressesData.reduce((addressesById, address) => ({
  ...addressesById,
  [address.id]: address,
}), {});

/**
 * Customer addresses options
 */
export default {
  components: {
    CustomerAddressForm,
  },
  data: {
    /**
     * Customer addresses
     *
     * @type {object}
     */
    addresses,
    /**
     * Locale string
     *
     * @type {string}
     */
    locale,
  },
  methods: {
    /**
     * Delete customer address
     *
     * @param {number} addressId - ID of customer address to delete
     */
    deleteAddress(addressId) {
      // eslint-disable-next-line no-alert
      if (window.confirm(this.$t('customer.addresses.delete_confirm'))) {
        const params = new URLSearchParams();
        params.append('_method', 'delete');
        axios.post(`${accountAddressesUrl}/${addressId}`, params).then(() => {
          window.location.reload();
        });
      }
    },
  },
};
