import MembershipData from '../mixins/MembershipData';
import MembershipCancel from './MembershipCancel';
import scrollTo from '../utilities/scrollTo';
import productFactory from '../objects/Product/Factory';
import CustomerRepository from '../objects/Customer/Repository';
import '../../styles/components/_membership-summary.scss';

export default {
  name: 'MembershipSummary',
  mixins: [MembershipData],
  components: {
    MembershipCancel,
  },
  data() {
    return {
      currentMembershipPrice: '',
      arePricesSet: false,
      emailSent: false,
      emailError: false,
    };
  },
  computed: {
    renewalDate() {
      if (!this.customer.membership_expiration_date) return '';

      return this.$options.filters.toFormattedDate(this.customer.membership_expiration_date);
    },
    legacyMemberExpiryDate() {
      if (!this.customer.active_membership_id && this.customer.membership_expiration_date) {
        return this.$options.filters.toFormattedDate(this.customer.membership_expiration_date);
      }
      return '';
    },
  },
  methods: {
    scrollToMembership() {
      scrollTo('#membershipwidget');
    },
    togglePaymentUpdateNotice(isEmailSent) {
      if (isEmailSent) {
        this.emailSent = true;
        this.emailError = false;
      } else {
        this.emailSent = false;
        this.emailError = true;
      }
      setTimeout(() => {
        this.emailSent = false;
        this.emailError = false;
      }, 5000);
    },
    updatePmt() {
      CustomerRepository.sendPaymentUpdateEmail()
        .then(() => {
          this.togglePaymentUpdateNotice(true);
        }).catch(() => {
          this.togglePaymentUpdateNotice(false);
        });
    },
    getCurrentMembershipPrice() {
      let handle;
      let postfix;
      if (this.customer.is_unlimited_monthly) {
        handle = this.monthlyHandle;
        postfix = '/month';
      } else if (this.customer.is_unlimited_yearly || this.customer.is_legacy_member) {
        handle = this.yearlyHandle;
        postfix = '/year';
      }

      return productFactory.load({}, { handle }).then((product) => {
        this.currentMembershipPrice = this.$options.filters.money(product.price) + postfix;
      });
    },
  },

  mounted() {
    if (this.customer.is_modern_member) {
      this.getCurrentMembershipPrice().then(() => { this.arePricesSet = true; });
    }
  },
};
