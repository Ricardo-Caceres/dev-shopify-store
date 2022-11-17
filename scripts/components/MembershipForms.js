import MembershipData from '../mixins/MembershipData';
import MembershipRepository from '../objects/Checkout/Membership';

import '../../styles/components/_membership-forms.scss';

/**
 * Membership component definition
 * This component renders a variant selector widget to guide the user towards the selection
 * of a membership to subscribe towards.
 *
 * @type {object}
 */

const { routes: { accountLoginUrl } } = window.theme;

export default {
  mixins: [MembershipData],
  data() {
    return {
      planSelection: 'monthly',
      loadingCheckoutMonthly: false,
      loadingCheckoutYearly: false,
    };
  },
  props: {
    arePricesSet: {
      type: Boolean,
      required: true,
    },
    membershipPrices: {
      type: Object,
      required: true,
    },
  },
  computed: {
    /**
     * Customer logged in state
     *
     * @returns {boolean} True if the customer is logged in
     */
    isCustomerLoggedIn() {
      return Boolean(this.customer.id);
    },
    monthlyPrice() {
      return `${this.$options.filters.money(this.membershipPrices.monthly)} ${this.$t('membership.monthly_suffix')}`;
    },
    monthlyInfo() {
      return this.$t('membership.monthly_billing_info');
    },
    yearlyPrice() {
      return `${this.$options.filters.money(this.membershipPrices.yearly)} ${this.$t('membership.yearly_suffix')}`;
    },
    yearlyInfo() {
      return `${this.$options.filters.money(this.membershipPrices.yearly / 12)} ${this.$t('membership.yearly_billing_info')}`;
    },
  },
  methods: {
    checkoutSubscription(plan) {
      if (!this.isAlreadySubscribed && this.isZipServed) {
        const planProduct = this.membershipHandles[plan];
        if (plan === 'monthly') this.loadingCheckoutMonthly = true;
        if (plan === 'yearly') this.loadingCheckoutYearly = true;

        if (this.isCustomerLoggedIn) {
          MembershipRepository.buyMembership(planProduct)
            .then((checkoutUrl) => {
              window.location.href = checkoutUrl;
            })
            .catch((err) => {
              window.console.warn(err);
              this.loadingCheckoutMonthly = false;
              this.loadingCheckoutYearly = false;
            });
        } else {
          window.location.href = accountLoginUrl;
        }
      }
    },
  },
  mounted() {
    /**
     * Clears loading indicator when returning to membership account page
     * from membership checkout using browser back button on Safari and any
     * other browser that loads the membership page using back-forward cache.
     *
     * Browsers that load pages using back-forward cache do not run the Vue
     * code responsible for re-initializing the loadingCheckout attribute.
     *
     * Source: https://web.dev/bfcache/#observe-when-a-page-is-restored-from-bfcache
     */
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        this.loadingCheckoutMonthly = false;
        this.loadingCheckoutYearly = false;
      }
    });
  },
};
