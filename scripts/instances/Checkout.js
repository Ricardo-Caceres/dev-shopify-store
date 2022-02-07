import Bugsnag from '@bugsnag/js';
import CheckoutCustomer from '../components/CheckoutCustomer';
import CheckoutInventory from '../components/CheckoutInventory';
import CheckoutItems from '../components/CheckoutItems';
import CheckoutNavigation from '../components/CheckoutNavigation';
import CheckoutRepository from '../objects/Checkout/Repository';
import CheckoutShipping from '../components/CheckoutShipping';
import CheckoutTotals from '../components/CheckoutTotals';
import FulfillmentSummary from '../components/CheckoutFulfillmentSummary';
import Modal from '../components/Modal';
import OrderSummary from '../components/OrderSummary';
import OrderSummaryToggle from '../components/OrderSummaryToggle';
import SubscriptionInfo from '../components/CheckoutSubscriptionInfo';
import CustomerRepository from '../objects/Customer/Repository';
import getMinDeliveryPrice from '../utilities/getMinDeliveryPrice';
import DeliveryProblems from '../components/CheckoutDeliveryProblem';

const url = new URL(window.location.href);
const requestedStep = parseInt(url.searchParams.get('step'), 10) || 0;

const checkout = CheckoutRepository.getCheckout();
const customer = CustomerRepository.getCustomer();

const {
  routes: { cartUrl },
  settings,
  checkout: { is_payment_update_page: isPaymentUpdatePage },
} = window.theme;
const {
  shipping_price: deliveryCost,
} = settings;
const { Checkout: ShopifyCheckout = {} } = window.Shopify;
const checkoutComplete = ShopifyCheckout.page === 'thank_you' || ShopifyCheckout.isOrderStatusPage;
const { settings: { subscriptionProducts } } = window.theme;

if (!checkout.attributes.user_location) {
  checkout.attributes.user_location = customer.location;
}
if (!checkout.attributes.store_id && customer.store) {
  checkout.attributes.store_id = customer.store.id;
}
if ((!checkout.attributes.user_location
    || !Number(checkout.attributes.store_id))
     && !isPaymentUpdatePage) {
  window.location.href = cartUrl;
}

/**
 * Checkout instance options
 *
 * @type {object}
 */
export default {
  name: 'Checkout',
  components: {
    CheckoutCustomer,
    CheckoutInventory,
    CheckoutItems,
    CheckoutNavigation,
    CheckoutShipping,
    CheckoutTotals,
    DeliveryProblems,
    FulfillmentSummary,
    Modal,
    OrderSummary,
    OrderSummaryToggle,
    SubscriptionInfo,
  },
  data() {
    return {
      checkout,
      customer,
      deliveryCost,
      showSummary: false,
      inventoryModalOpen: false,
      stepIndex: 0,
      steps: [
        {
          key: 'customer',
          header: this.$t('navigation.customer.header'),
          footer: this.$t('navigation.customer.footer'),
          completed: Boolean(customer.id) || requestedStep > 0,
          disabled: Boolean(customer.id) && customer.has_account,
          action: null,
        },
        {
          key: 'shipping',
          header: this.$t('navigation.shipping.header'),
          footer: this.$t('navigation.shipping.footer'),
          completed: ShopifyCheckout.page,
          disabled: !(customer.id) || checkoutComplete,
          action: null,
        },
        {
          key: 'payment',
          header: this.$t('navigation.payment.header'),
          footer: this.$t('navigation.payment.footer'),
          completed: checkoutComplete,
          disabled: !checkoutComplete,
          action: null,
        },
      ],
    };
  },
  computed: {
    currentStep() {
      return this.steps[this.stepIndex];
    },
    previousStep() {
      return this.stepIndex - 1 >= 0 ? this.steps[this.stepIndex - 1] : null;
    },
    nextStep() {
      return this.stepIndex + 1 < this.steps.length ? this.steps[this.stepIndex + 1] : null;
    },
    currentStepComponent() {
      return `checkout-${this.currentStep.key}`;
    },
    currentStepProperties() {
      let props = [];
      const sharedProps = [
        { customer: this.customer },
        { nextStep: this.nextStep },
        { subscriptionStatus: this.subscriptionStatus },
      ];
      if (this.currentStep.key === 'shipping') {
        props = [
          { attributes: this.checkout.attributes },
          { lineItems: this.checkout.line_items },
          { minOrder: getMinDeliveryPrice(settings, customer.store) },
          { subtotalPrice: this.subtotalPrice },
          { subtotalForDelivery: this.subtotalForDelivery },
        ];
      }
      return sharedProps.concat(props);
    },
    shippingPrice() {
      return this.checkout.shipping_price || 0;
    },
    /**
     * Retrieve discounts applied to the shipping price
     *
     * @returns {object[]} - Shipping discounts
     */
    shippingDiscounts() {
      return this.checkout.discount_applications
        .filter((discount) => discount.target_type === 'shipping_line'
          && discount.total_allocated_amount > 0);
    },
    lineItemPercentageDiscounts() {
      return this.checkout.discount_applications
        .filter((discount) => discount.target_type === 'line_item'
          && discount.total_allocated_amount > 0 && discount.value_type === 'percentage');
    },
    subtotalPrice() {
      return this.checkout.line_items.reduce((sum, item) => (
        sum + this.getItemPrice(item) * item.quantity
      ), 0);
    },
    subtotalForDelivery() {
      const cartItemsLessMembership = this.checkout.line_items
        .filter((item) => !settings.subscriptionProducts.includes(item.product.handle));
      return cartItemsLessMembership.reduce((sum, item) => (
        sum + this.getItemPrice(item) * item.quantity
      ), 0);
    },
    partialPrice() {
      return this.checkout.total_price - this.checkout.line_items_subtotal_price
        + this.subtotalPrice;
    },
    totalPrice() {
      if (this.lineItemPercentageDiscounts.length > 0) {
        return this.totalPricePercentageDiscount;
      }
      return this.partialPrice;
    },
    totalPricePercentageDiscount() {
      return this.lineItemPercentageDiscounts.reduce((sum, discount) => (
        sum + this.percentageDiscount(discount)
      ), this.partialPrice);
    },
    subscriptionInCart() {
      return this.checkout.line_items.some(
        (item) => subscriptionProducts.includes(item.product.handle),
      );
    },
    subscriptionStatus() {
      return !!(this.customer.membership_tier || this.subscriptionInCart);
    },
    subscriptionServed() {
      return !this.customer.store || this.customer.store.subscription_eligible;
    },
    isLocal() {
      return this.checkout.attributes.window_fulfillment_type === 'local';
    },
  },
  watch: {
    stepIndex(step, oldStep) {
      if (oldStep === 2) {
        window.location.href = `/pages/checkout?step=${step}`;
      }
    },
  },
  created() {
    this.stepIndex = this.steps.findIndex((step) => !step.completed);
    this.$on('go-to-step', (step) => this.onChangeStep(step));
    Bugsnag.leaveBreadcrumb('Checkout Loaded', {
      user_location: checkout.attributes.user_location,
    }, 'log');
  },
  methods: {
    onChangeStep(step) {
      const stepIndex = this.steps.findIndex((s) => s.key === step);
      this.steps[stepIndex].action ? this.steps[stepIndex].action() : this.stepIndex = stepIndex;
    },
    getItemPrice(item) {
      const { _price: displayPrice } = item.properties;
      return Number(displayPrice || item.final_price);
    },
    percentageDiscount(discount) {
      const percentage = discount.value / 100;
      const subtotalDiscount = this.subtotalPrice * percentage;

      return discount.total_allocated_amount - subtotalDiscount;
    },
  },
};
