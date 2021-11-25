import CustomerRepository from '../objects/Customer/Repository';

export default {
  props: {
    isWidgetDisabled: {
      type: Boolean,
      required: true,
    },
    classModifier: {
      type: String,
      required: false,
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
