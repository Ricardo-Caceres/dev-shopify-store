import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import InventoryRepository from '../objects/Inventory/Repository';
import Modal from '../components/Modal';
import TradeAreaModal from '../components/TradeAreaModal';
import { DEFAULT_ZIP_CODE } from '../objects/Constants';

const customer = CustomerRepository.getCustomer();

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
  },

  methods: {
    /**
     * Sets store and location served
     *
     * @param {string} location - zip code emmitted
     */
    setLocation(location) {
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
  },

  mounted() {
    window.addEventListener('open-modal', this.openTradeModal, false);

    CartRepository.getMinimalCartData().then(({ attributes }) => {
      if (!attributes.user_location) {
        this.setLocation(DEFAULT_ZIP_CODE);
      }
    });
  },

  destroyed() {
    window.removeEventListener('open-modal', this.openTradeModal, false);
  },
};
