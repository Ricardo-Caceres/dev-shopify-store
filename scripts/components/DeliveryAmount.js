import '../../styles/components/_delivery-amount.scss';

/**
 * Deliver amount component definition
 * This component displays the distance between delivery and free delivery
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * Cart Total from instance
     *
     * @type {number}
     */
    cartTotal: Number,
    /**
     * Minimum order from liquid settings
     *
     * @type {number}
     */
    minOrder: {
      type: Number,
      default: 0,
    },
  },
  computed: {
    /**
     * Check if user qualifies for free delivery
     *
     * @returns {boolean} difference of cartTotal and minOrder
     */
    isFreeDelivery() {
      return this.amountTillFreeDelivery === 0;
    },
    /**
     * Creates the amount till free delivery
     *
     * @returns {string} filtered $amount
     */
    amountTillFreeDelivery() {
      return Math.max(this.minOrder - this.cartTotal, 0);
    },
  },

  /**
   * Loaded via x-template rendered in theme.liquid
   */
  template: '#vue-delivery-amount',
};
