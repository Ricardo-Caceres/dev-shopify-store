import Modal from '../components/Modal';
import CustomerRepository from '../objects/Customer/Repository';

export default {
  name: 'Membership',
  components: {
    Modal,
  },
  data: {
    customer: CustomerRepository.getCustomer(),
  },
  computed: {
    subscriptionServed() {
      return !this.customer.store || this.customer.store.subscription_eligible;
    },
  },
};
