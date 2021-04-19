(function() {

  const id = 'delivery-amount';
  const template = '#vue-delivery-amount';

  const props = {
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
  };

  const computed = {
    /**
     * Check if user qualifies for free delivery
     *
     * @returns {boolean} difference of cartTotal and minOrder
     */
    isFreeDelivery() {
      console.log(this.amountTillFreeDelivery)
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
    /**
     * Converts amount till free delivery to money format
     *
     * @returns {string} filtered $amount in money format
     */
    amountTillFreeDeliveryMoney() {
      return Shopify.formatMoney(this.amountTillFreeDelivery);
    },
  };

  Vue.component(id, { props, computed, template });
})();
