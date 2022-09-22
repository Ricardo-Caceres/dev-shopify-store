import SlideUpDown from 'vue-slide-up-down';
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';
import { DEFAULT_ZIP_CODE } from '../objects/Constants';
/**
 * Trade area header component definition
 * This component manages the data necessary for <trade-area-header />
 *
 * @type {object}
 */
export default {
  components: {
    SlideUpDown,
  },

  props: {
    /**
     * Customer object
     */
    customer: Object,
    /**
     * Cart status open/closed
     */
    isCartOpen: Boolean,
  },
  /**
   * @typedef {object} TradeAreaHeader
   * @property {boolean} isLocationSelectorOpen - Check state of locator open/closed
   */
  /**
   * Trade area data
   *
   * @returns {object} Component instance data
   */
  data() {
    return {
      isLocationSelectorOpen: false,
    };
  },

  computed: {
    /**
     * Check delivery status
     *
     * @returns {?boolean} store from customer object
     */
    locationServed() {
      if (!this.customer.location || this.customer.location === DEFAULT_ZIP_CODE) {
        return null;
      }
      return this.customer?.store?.shipping_eligibility;
    },
    /**
     * Serving store
     *
     * @returns {?object} Serving store
     */
    servingStore() {
      return this.customer.store;
    },
    /**
     * Store Name
     *
     * @returns {string} Store name
     */
    storeName() {
      return this.customer.store.name.toUpperCase();
    },
    /**
     * Not MFC
     *
     * @returns {boolean} Not MFC store
     */
    notMFC() {
      if (this.customer.store.shipping_types.indexOf('in_store_pickup') >= 0) {
        return true;
      }
      return false;
    },
  },
  watch: {
    isLocationSelectorOpen(isLocationSelectorOpen) {
      const { headerTradeContent } = this.$refs;
      if (isLocationSelectorOpen) {
        disableBodyScroll(headerTradeContent);
      } else {
        enableBodyScroll(headerTradeContent);
      }
    },
  },
  methods: {
    /**
     * Open trade modal and set open status
     */
    openTradeModal() {
      this.openModal();
      this.isLocationSelectorOpen = false;
    },
    /**
     * Toggle store locator and closes cart flyout if open
     */
    toggleLocationSelector() {
      this.isLocationSelectorOpen = !this.isLocationSelectorOpen;
    },
    /**
     * Dispatch custom event to open modal
     */
    openModal() {
      const openModal = new CustomEvent('open-modal');
      window.dispatchEvent(openModal);
    },
  },
};
