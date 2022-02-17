import CustomerRepository from '../objects/Customer/Repository';
import Modal from './Modal';
import '../../styles/components/_membership-cancel.scss';

export default {
  name: 'MembershipCancel',
  components: {
    Modal,
  },
  data() {
    return {
      isCancelModalOpen: false,
      customer: CustomerRepository.getCustomer(),
      cancelInProgress: false,
      cancelSuccessful: false,
      cancelError: false,
    };
  },
  computed: {
    showCancelBtn() {
      return this.customer.is_modern_member;
    },
  },
  methods: {
    cancelMembership() {
      this.cancelInProgress = true;
      CustomerRepository.cancelMembership()
        .then(() => {
          this.cancelSuccessful = true;
        })
        .catch((err) => {
          window.console.warn(err);
          this.cancelError = true;
        })
        .finally(() => {
          this.cancelInProgress = false;
        });
    },
    openCancelModal() {
      this.isCancelModalOpen = true;
    },
    closeCancelModal() {
      this.isCancelModalOpen = false;
    },
    // The reason we want to reload the page after cancellation is so that the
    // customer's membership details get updated.
    reloadPage() {
      window.location.reload();
    },
  },
};
