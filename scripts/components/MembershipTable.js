import CustomerRepository from '../objects/Customer/Repository';
import MembershipData from '../mixins/MembershipData';

export default {
  name: 'MembershipTable',
  mixins: [MembershipData],
  props: {
    classModifier: {
      type: String,
      required: false,
      default: '',
    },
  },
  data() {
    return {
      customer: CustomerRepository.getCustomer(),
      formActive: null,
      planSelected: 'monthly',
    };
  },
  watch: {
    'customer.store': {
      immediate: true,
      handler() {
        this.formActive = !!this.customer.store;
      },
    },
  },
  methods: {
    openTradeModal() {
      const openModal = new CustomEvent('open-modal');
      window.dispatchEvent(openModal);
    },
  },
};
