import CustomerRepository from '../objects/Customer/Repository';

import '../../styles/components/_membership-zip.scss';

export default {
  props: {
    isWidgetDisabled: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      customer: CustomerRepository.getCustomer(),
    };
  },
  computed: {
    isZipServed() {
      return this.customer.store && !(this.customer.store?.shipping_eligibility === 'unqualified');
    },
  },
  methods: {
    openTradeModal() {
      const openModal = new CustomEvent('open-modal');
      window.dispatchEvent(openModal);
    },
  },
};
