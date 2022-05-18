import CustomerRepository from '../objects/Customer/Repository';
import Modal from '../components/Modal';

import '../../styles/components/_subscription-modal.scss';

export default {
  name: 'Subscription',
  components: {
    Modal,
  },
  data: {
    /** @property {object} customer - Customer singleton */
    customer: CustomerRepository.getCustomer(),
    /** @property {boolean} isModalOpen - True if subscription modal is open */
    isModalOpen: false,
  },
  computed: {
    /**
     * Subscription eligibility
     *
     * @returns {boolean} True if the customer store is set and subscription eligible
     */
    subscriptionServed() {
      return !this.customer.store || this.customer.store.subscription_eligible;
    },
  },
  watch: {
    /**
     * Subscription served state change
     * Hide subscription if store not served
     *
     * @param {boolean} isServed - True if subsription store is subscription eligible
     */
    subscriptionServed: {
      immediate: true,
      handler(isServed) {
        document.body.classList.toggle('hide-subscription', !isServed);
      },
    },
  },
  methods: {
    openModal() {
      this.isModalOpen = true;
    },
    /**
     * Close subscription modal
     */
    closeModal() {
      this.isModalOpen = false;
    },
  },
  mounted() {
    window.addEventListener('open-subscription-modal', this.openModal, false);
  },
  destroyed() {
    window.removeEventListener('open-subscription-modal', this.openModal, false);
  },
};
