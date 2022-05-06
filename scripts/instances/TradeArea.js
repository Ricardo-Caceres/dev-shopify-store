import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import InventoryRepository from '../objects/Inventory/Repository';
import Modal from '../components/Modal';
import TradeAreaModal from '../components/TradeAreaModal';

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
    // TODO: Replace this band-aid fix for [MEAT-1079]
    this.isModalOpen = !customer.location || !localStorage.getItem('user_store');

    window.addEventListener('open-modal', this.openTradeModal, false);
  },

  destroyed() {
    window.removeEventListener('open-modal', this.openTradeModal, false);
  },
};
