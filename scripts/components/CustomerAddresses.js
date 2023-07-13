import axios from 'axios';
import CustomerAddressForm from './CustomerAddressForm';
import '../../styles/snippets/_address.scss';
// import CustomerRepository from '../objects/Customer/Repository';
import Modal from './Modal';

const { routes: { accountAddressesUrl }, shop: { locale } } = window.theme;

/**
 * AccountLink component definition
 * This component renders the account link UI with content loaded through slots
 *
 * @type {object}
 */
export default {
  components: {
    CustomerAddressForm,
    Modal,
  },
  model: {
    prop: 'addresses',
    event: 'update-addresses',
  },
  props: {
    customer: {
      type: Object,
      required: true,
    },
    addresses: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      addressToEdit: {},
      /**
       * Locale string
       *
       * @type {string}
       */
      locale,
      showAddressForm: false,
      allAddresses: this.addresses,
      addressesPage: 2, // Starting at 2 to load extra page
    };
  },
  computed: {
    /**
     * @returns {Array} Addresses with the default first
     */
    sortedAddresses() {
      const addresses = this.allAddresses.slice(0);
      const uniqueAddresses = addresses.filter((address, index, self) => {
        const { address1 } = address;
        const { zip } = address;
        const found = self.findIndex((a) => a.address1 === address1 && a.zip === zip);
        if (found !== index) {
          this.deleteAddressHidden(address.id);
        }
        return found === index;
      });
      return uniqueAddresses;
    },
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
        const data = new FormData();
        data.set('_method', 'delete');
        axios.post(`${accountAddressesUrl}/${addressId}`, data).then(() => {
          window.location.reload();
        });
      }
    },

    deleteAddressHidden(addressId) {
      // eslint-disable-next-line no-alert
      const data = new FormData();
      data.set('_method', 'delete');
      axios.post(`${accountAddressesUrl}/${addressId}`, data);
    },

    editAddress(address) {
      this.addressToEdit = address;
      this.showAddressForm = true;
    },
    /**
     * Get an extra page of addresses
     *
     */
    loadMoreAddresses() {
      axios.get(`search?view=addresses&page=${this.addressesPage}`).then(({ data }) => {
        this.allAddresses = this.allAddresses.concat(data.addresses);
        this.addressesPage += 1;
      });
    },
  },
};
