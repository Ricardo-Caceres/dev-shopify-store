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

      MembershipRepository.buyMembership(planProduct).then((checkoutUrl) => {
        window.location.href = this.isCustomerLoggedIn ? checkoutUrl : accountLoginUrl;
      });
    },
    navigateToBenefits() {
      scrollTo('.membership-table');
    },
  },
};
