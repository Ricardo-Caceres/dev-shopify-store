import '../../styles/components/_checkout-inventory.scss';

import CartRepository from '../objects/Cart/Repository';

/**
 * CheckoutInventory component definition
 * This component renders the inventory problems
 *
 * @type {object}
 */
export default {
  template: '#checkout-inventory-template',
  props: {
    toggle: Function,
  },
  data() {
    return {
      problems: [],
      shippingAddress: {},
      fulfillmentType: null,
    };
  },
  computed: {
    /**
     * Group problems by reason
     *
     * @returns {object} - Mapping of reasons to problem items
     */
    itemProblems() {
      return this.problems.reduce((result, problem) => ({
        ...result,
        [problem.reason]: [
          ...(result[problem.reason] || []),
          problem.item,
        ],
      }), {});
    },
    isPickup() {
      return this.fulfillmentType === 'in_store_pickup';
    },
  },
  mounted() {
    document.addEventListener('inventory-problems', this.onShow);
  },
  destroyed() {
    document.removeEventListener('inventory-problems', this.onShow);
  },
  methods: {
    abort() {
      this.toggle();
    },
    confirm() {
      const updates = this.problems.map((({ item: { key: id, quantity }, unavailable }) => ({
        id,
        quantity: quantity - unavailable,
      })));
      CartRepository.updateItems(updates).then(() => { window.location.reload(); });
    },
    productPrice(item) {
      const { _price: displayPrice } = item.properties;
      return displayPrice || item.final_price;
    },
    onShow({ detail: { problems, shippingAddress, fulfillmentType } }) {
      this.problems = problems;
      this.shippingAddress = shippingAddress;
      this.fulfillmentType = fulfillmentType;
      this.toggle();
    },
  },
};
