export default {
  methods: {
    openTradeAreaModal(items = null) {
      const openModal = new CustomEvent('open-modal');
      window.dispatchEvent(openModal);
      window.addEventListener('zip-code-added', () => this.handleZipCodeAdd(items));
    },
    handleZipCodeAdd(items = null) {
      this.addToCart(items);
      window.removeEventListener('zip-code-added', () => this.handleZipCodeAdd(items));
    },
  },
};
