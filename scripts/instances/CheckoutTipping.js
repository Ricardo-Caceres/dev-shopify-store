import '../../styles/components/_checkout-tip.scss';

/**
 * Checkout tipping module
 */
export default {
  name: 'CheckoutTipping',
  data: {
    currentTip: null,
    customTipSelected: false,
    customShown: false,
    customTipAmount: null,
    tipAmounts: [0, 5, 7, 10],
    tipSelected: window.Shopify.Checkout && window.sessionStorage.getItem('last_tip_checkout') === window.Shopify.Checkout.token,
    shopifyCustomTipEl: null,
    requestTip: false,
  },
  computed: {
    canSubmitCustomTip() {
      return parseFloat(this.customTipAmount) !== this.currentTip && this.customTipAmount;
    },
  },
  mounted() {
    this.shopifyCustomTipEl = document.querySelector('[data-tip-amount] [type="number"][name="checkout[amount_tip]"]');

    document.addEventListener('request-tip', this.onError);

    if (!this.tipSelected) {
      this.setTip(0);
    }

    this.currentTip = parseFloat(this.shopifyCustomTipEl.dataset.applied);
    this.customTipSelected = !this.tipAmounts.includes(parseFloat(this.currentTip));

    if (this.customTipSelected) {
      this.customTipAmount = this.currentTip;
    }
  },
  destroyed() {
    document.removeEventListener('request-tip', this.onError);
  },
  methods: {
    /**
     * Show the custom tip box
     */
    showCustomInput() {
      this.customTipSelected = true;
      this.customShown = true;
    },
    /**
     * apply the tip to shopify's native tip and submit it.
     *
     * @param {Event} event - click event
     */
    updateTip(event) {
      this.customTipSelected = false;
      this.customShown = false;
      this.applyTip(event.target.value);
    },
    /**
     * Take the custom tip and apply it.
     */
    submitCustom() {
      this.applyTip(this.customTipAmount);
    },
    /**
     * sets a tip amount.
     *
     * @param {number} tip - Tip amount
     */
    setTip(tip) {
      window.sessionStorage.setItem('last_tip_checkout', window.Shopify.Checkout.token);
      this.requestTip = false;
      this.shopifyCustomTipEl.value = tip;
    },
    /**
     * apply the tip to shopify's native tip and submit it.
     *
     * @param {number} tip - Tip amount
     */
    applyTip(tip) {
      this.setTip(tip);
      this.shopifyCustomTipEl.closest('form').submit();
    },
    onError() {
      this.requestTip = true;
      this.$el.scrollIntoView();
    },
  },
};
