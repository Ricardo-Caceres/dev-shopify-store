import CustomerRepository from '../objects/Customer/Repository';
import isDateExpired from '../utilities/isDateExpired';

import '../../styles/components/_membership-widget.scss';

const {
  settings: {
    subscription_product_monthly: monthlyMembershipHandle,
    subscription_product_yearly: yearlyMembershipHandle,
  },
} = window.theme;

export default {
  data() {
    return {
      customer: CustomerRepository.getCustomer(),
      monthlyHandle: monthlyMembershipHandle,
      yearlyHandle: yearlyMembershipHandle,
      membershipHandles: {
        monthly: monthlyMembershipHandle,
        yearly: yearlyMembershipHandle,
      },
    };
  },
  computed: {
    isExpiringMember() {
      if (!this.customer.is_modern_member && !this.customer.is_legacy_member) return false;

      if (this.customer.membership_expiration_date) {
        const twoWeeks = 1000 * 60 * 60 * 24 * 14;
        const now = Date.now();
        const expiryDate = this.customer.membership_expiration_date;

        return isDateExpired(now, expiryDate, twoWeeks);
      }

      return false;
    },
    isWidgetDisabled() {
      let isDisabled = false;
      if (
        !this.customer.store
        || this.customer.store.subscription_eligible !== true
        || this.customer.store?.shipping_eligibility === 'unqualified'
        || this.customer.is_modern_member
        || (this.customer.is_legacy_member && !this.isExpiringMember)
      ) isDisabled = true;

      return isDisabled;
    },
    isAlreadySubscribed() {
      return (
        this.customer.is_modern_member || (this.customer.is_legacy_member && !this.isExpiringMember)
      );
    },
    isZipServed() {
      return this.customer.store && this.customer.store?.subscription_eligible;
    },
  },
};
