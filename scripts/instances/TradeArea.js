/* eslint-disable max-len */
import GetEligibility from '../objects/Customer/Eligibility';
import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import InventoryRepository from '../objects/Inventory/Repository';
import Modal from '../components/Modal';
import TradeAreaModal from '../components/TradeAreaModal';
import { DEFAULT_ZIP_CODE } from '../objects/Constants';

const customer = CustomerRepository.getCustomer();
const { cart } = window.theme;

/**
 * Trade area instance options
 */
export default {
  name: 'Trade Area',
  components: {
    Modal,
    TradeAreaModal,
  },
  /**
   * @typedef {object} TradeArea
   * @property {object} customer - Customer data
   * @property {null|boolean} locationServed - Sets state of location served
   */
  /**
   * Trade Area
   *
   * @returns {TradeArea} Component instance data
   */
  data: {
    customer,
    locationServed: null,
    isModalOpen: false,
    isTradeSectionOpen: false,
    isEligible: false,
  },

  methods: {
    /**
     * Sets store and location served
     *
     * @param {string} location - zip code emmitted
     */
    setLocation(location) {
      this.eligibilityRedirect(location);

      if (this.isEligible === false) {
        CustomerRepository.setLocation(location)
          .then(({ store }) => {
            const storeId = store ? store.id : 0;
            this.locationServed = storeId !== 0;
            InventoryRepository.setActiveStoreId(storeId);
            CartRepository.updateAttributes({
              store_id: storeId || null,
              user_location: location,
            }).then(() => {
              const zipCodeAdded = new CustomEvent('zip-code-added');
              window.dispatchEvent(zipCodeAdded);
            });
          });
      }
    },
    /**
     * Reset locationServed to initial state
     */
    resetLocation() {
      this.locationServed = null;
    },
    /**
     * Reset location and open modal
     */
    openTradeModal() {
      this.isModalOpen = true;
      this.$nextTick(() => {
        document.getElementById('zipcodeFormInput').focus();
      });
      this.resetLocation();
    },
    openTradeSection() {
      this.isTradeSectionOpen = !this.isTradeSectionOpen;
    },
    /**
     * Redirect to eligibility page
     * if cart is empty
     * if location is in the whitelist
     * if user is not logged in
     *
     * @param {string} location - zip code emitted
     */
    async eligibilityRedirect(location) {
      try {
        const skuNumber = window.theme?.product?.variants[0]?.sku;
        const response = await GetEligibility.getEligibilityZip();
        const whitelist = response?.whitelist.includes(location);
        const isCartEmpty = () => cart.item_count === 0;
        const isLocationInWhitelist = () => response?.status === true && whitelist;
        const isLocationNotInWhitelist = () => response?.status === false && whitelist;
        const isUserNotLoggedIn = () => customer.id === 0 && !customer.has_account;
        const slugProduct = await GetEligibility.getEligibilityZipWithSku(skuNumber).then((res) => res);

        const shouldRedirect = (
          (isCartEmpty() && isLocationInWhitelist() && isUserNotLoggedIn())
          || (isLocationInWhitelist() && isCartEmpty() && isUserNotLoggedIn())
          || (isLocationNotInWhitelist() && isCartEmpty() && isUserNotLoggedIn())
          || (isUserNotLoggedIn() && isCartEmpty() && isLocationInWhitelist())
        );

        const isSearchPage = window.location.pathname.includes('/search');
        const isCollectionPage = window.location.pathname.includes('/collections');
        const isProductPage = window.location.pathname.includes('/products');

        if (shouldRedirect) {
          this.isEligible = true;
          if (isSearchPage) {
            const searchParams = new URLSearchParams(window.location.search);
            const searchTerms = searchParams.get('q');
            window.location.href = `https://wfretail-dev.wildfork-beta.mx/?zipcode=${customer.location}&q=${searchTerms}`;
          } else if (isCollectionPage) {
            const collection = window.theme.collection.handle;
            window.location.href = `https://wfretail-dev.wildfork-beta.mx/?zipcode=${customer.location}&collection=${collection}`;
          } else if (isProductPage) {
            window.location.href = `https://wfretail-dev.wildfork-beta.mx/products/${slugProduct.slug}?zipcode=${customer.location}`;
          } else {
            window.location.href = `https://wfretail-dev.wildfork-beta.mx/?zipcode=${customer.location}`;
          }
        }
      } catch (err) {
        window.console.warn(err);
      }
    },
  },

  mounted() {
    window.addEventListener('open-modal', this.openTradeModal, false);
    if (!this.customer.location) {
      this.setLocation(DEFAULT_ZIP_CODE);
    }
  },

  destroyed() {
    window.removeEventListener('open-modal', this.openTradeModal, false);
  },
};
