import '../../styles/components/_checkout-totals.scss';

const { checkout: { currency } } = window.theme;

/**
 * CheckoutTotals component definition
 * This component renders the checkout totals
 *
 * @type {object}
 */
export default {
  template: '#checkout-totals-template',
  props: {
    currency: {
      type: String,
      default: currency,
    },
    subtotalPrice: {
      type: Number,
      default: 0,
    },
    shippingPrice: {
      type: Number,
      default: 0,
    },
    shippingDiscounts: {
      type: Array,
      default: [],
    },
    showTip: {
      type: Boolean,
      default: false,
    },
    taxPrice: {
      type: Number,
      default: 0,
    },
    totalPrice: {
      type: Number,
      default: 0,
    },
    totalTip: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      tipSelected: window.Shopify.Checkout && window.sessionStorage.getItem('last_tip_checkout') === window.Shopify.Checkout.token,
    };
  },
  computed: {
    discountTotal() {
      const total = this.totalPrice;
      const subtotal = this.subtotalPrice;
      const shipping = this.shippingPrice - this.shippingDiscounts;
      const tip = this.totalTip;
      const tax = this.taxPrice;
      return (total - (subtotal + shipping + tip + tax)) * -1; // * -1 to get a positive number
    },
    shippingDiscounted() {
      return this.shippingDiscounts.length > 0;
    },
    finalShippingPrice() {
      return this.shippingPrice - this.shippingDiscounts
        .reduce((acc, cur) => acc + cur.total_allocated_amount, 0);
    },
  },
};
