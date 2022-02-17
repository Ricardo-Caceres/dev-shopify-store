import Modal from './Modal';
import '../../styles/components/_checkout-delivery.scss';

export default {
  name: 'DeliveryProblems',
  components: {
    Modal,
  },
  data() {
    return {
      deliveryIssue: false,
      zip: null,
      amountLeftForDelivery: 0,
    };
  },
  created() {
    document.addEventListener('delivery-minimum-problem', this.onShow);
  },
  destroyed() {
    document.removeEventListener('delivery-minimum-problem', this.onShow);
  },
  methods: {
    abort() {
      this.deliveryIssue = !this.deliveryIssue;
    },
    confirm() {
      window.location.href = '/';
    },
    onShow({ detail: { address, amountLeftForDelivery } }) {
      this.deliveryIssue = true;
      this.zip = address.zip;
      if (amountLeftForDelivery) {
        this.amountLeftForDelivery = this.$options.filters.money(amountLeftForDelivery);
      }
    },
  },
};
