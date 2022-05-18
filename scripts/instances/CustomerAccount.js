import SlideUpDown from 'vue-slide-up-down';
import { load } from '../utilities/vue';
import AccountLink from '../components/AccountLink';
import AccountSection from '../components/AccountSection';
import { facetedCollectionFactory as collectionFactory } from '../objects/Collection/Factory';
import CustomerAddresses from '../components/CustomerAddresses';
import CustomerCommunication from '../components/CustomerCommunication';
import CustomerOrder from '../components/CustomerOrder';
import CustomerRepository from '../objects/Customer/Repository';
import FacetedCollection from '../components/FacetedCollection';
import QrCode from '../components/QrCode';
import Modal from '../components/Modal';
import MembershipTable from '../components/MembershipTable';
import MembershipWidget from '../components/MembershipWidget';
import scrollTo from '../utilities/scrollTo';
import MembershipSummary from '../components/MembershipSummary';
import MembershipCancel from '../components/MembershipCancel';
import isDateExpired from '../utilities/isDateExpired';

import '../../styles/templates/customers/account.scss';
import '../../styles/templates/collection.scss';

const instance = {
  name: 'Customer Account',
  components: {
    AccountLink,
    AccountSection,
    CustomerAddresses,
    FacetedCollection,
    CustomerCommunication,
    CustomerOrder,
    QrCode,
    Modal,
    SlideUpDown,
    MembershipTable,
    MembershipWidget,
    MembershipSummary,
    MembershipCancel,
  },
  data: {
    activeSection: null,
    customer: CustomerRepository.getCustomer(),
    defaultSection: 'orders',
    searchParam: 'tab',
    isHiddenSlideDown: false,
    isDropdownAccountNavOpen: false,
    isCustomerDetailsOpen: false,
  },
  computed: {
    subscriptionServed() {
      return !this.customer.store || this.customer.store.subscription_eligible;
    },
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
  },
  created() {
    const url = new URL(window.location.href);
    this.activeSection = url.searchParams.get('tab') || this.defaultSection;
  },
  watch: {
    activeSection: 'updateHistory',
  },
  mounted() {
    window.onpopstate = ({ state: { account } }) => {
      if (account) {
        this.activeSection = account.activeSection;
      }
    };
  },
  methods: {
    createCollection(collectionData) {
      return collectionFactory.create(collectionData);
    },
    updateHistory(activeSection) {
      const url = new URL(window.location.href);
      const paramValue = url.searchParams.get(this.searchParam);
      if (paramValue !== activeSection) {
        url.searchParams.set(this.searchParam, activeSection);
        const state = { account: { activeSection } };
        window.history[paramValue ? 'pushState' : 'replaceState'](state, '', url);
      }
    },
    toggleDropdownNav() {
      this.isDropdownAccountNavOpen = !this.isDropdownAccountNavOpen;
    },
    navigateToMembership() {
      this.activeSection = 'membership';
      this.$nextTick().then(() => {
        scrollTo('.membership-form');
      });
    },
    /**
     * Open trade modal and set open status
     */
    openTradeModal() {
      this.openModal();
      this.isLocationSelectorOpen = false;
    },
    /**
     * Dispatch custom event to open modal
     */
    openModal() {
      const openModal = new CustomEvent('open-modal');
      window.dispatchEvent(openModal);
    },
  },
};

load({
  account: () => Promise.resolve(instance),
});
