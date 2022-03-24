import CustomerRepository from '../objects/Customer/Repository';

export default {
  computed: {
    previouslyOrderedProductDates() {
      return CustomerRepository.getPreviouslyOrderedProductDates();
    },
    previouslyOrderedDate() {
      let purchaseDate;

      if (this.previouslyOrderedProductDates.get(this.product.handle)) {
        const dateMilliseconds = this.previouslyOrderedProductDates.get(this.product.handle) * 1000;
        const date = new Date(dateMilliseconds);
        const dateString = date.toLocaleString('default', { month: 'short', day: 'numeric', year: 'numeric' });
        purchaseDate = `Purchased on ${dateString}`;
      }

      return purchaseDate;
    },
  },
};
