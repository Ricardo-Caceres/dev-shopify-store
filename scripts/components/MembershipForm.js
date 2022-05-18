import MembershipData from '../mixins/MembershipData';
import MembershipRepository from '../objects/Checkout/Membership';
import CustomerZipPicker from './CustomerZipPicker';
import scrollTo from '../utilities/scrollTo';

import '../../styles/components/_membership-form.scss';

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
  components: {
    CustomerZipPicker,
  },
  data() {
    return {
      planSelection: 'monthly',
      loadingCheckout: false,
    };
  },
  props: {
    sellingPlanOptionsWithValues: {
      type: Array,
      required: true,
    },
    arePricesSet: {
      type: Boolean,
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
  },
  methods: {
    selectedPlan() {
      const planProduct = this.membershipHandles[`${this.planSelection}`];
      this.loadingCheckout = true;

      if (this.isCustomerLoggedIn) {
        MembershipRepository.buyMembership(planProduct)
          .then((checkoutUrl) => {
            window.location.href = checkoutUrl;
          })
          .catch((err) => {
            window.console.warn(err);
            this.loadingCheckout = false;
          });
      } else {
        window.location.href = accountLoginUrl;
      }
    },
    navigateToBenefits() {
      scrollTo('.membership-table');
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
      if (e.persisted) this.loadingCheckout = false;
    });
  },
};
