/**
 * Checkout modal component definition
 *
 * @type {object}
 */
export default {
  template: '#checkout-modal-template',
  props: {
    open: Boolean,
  },
  data() {
    return {
      isOpen: this.open,
    };
  },
  methods: {
    toggle() {
      this.isOpen = !this.isOpen;
    },
  },
};
