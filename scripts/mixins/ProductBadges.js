import CustomerRepository from '../objects/Customer/Repository';
import { PERMITTED_BADGES, BADGE_PREFIX } from '../objects/Constants';

const { settings } = window.theme;
const customer = CustomerRepository.getCustomer();

export default {
  computed: {
    /**
     * @returns {string} - The badge to show for this tile
     */
    badge() {
      const collectionBadge = this.product.tags.find((tag) => tag.startsWith(BADGE_PREFIX));

      if (!collectionBadge) {
        return '';
      }

      const badgeString = collectionBadge.substr(BADGE_PREFIX.length);
      const badge = PERMITTED_BADGES.find((tag) => tag === badgeString);

      return badge;
    },
    hasStore() {
      return customer.store;
    },
    previouslyOrderedProductDates() {
      return CustomerRepository.getPreviouslyOrderedProductDates();
    },
    previouslyOrderedDate() {
      let purchaseDate;

      if (this.previouslyOrderedProductDates.get(this.product.handle)) {
        const dateMilliseconds = this.previouslyOrderedProductDates.get(this.product.handle) * 1000;
        const date = new Date(dateMilliseconds);
        const dateString = date.toLocaleString('es-MX', { month: '2-digit', day: 'numeric', year: 'numeric' });
        purchaseDate = `${this.$t('customer.previously_ordered.purchased_on')} ${dateString}`;
      }

      return purchaseDate;
    },
    /**
     * @returns {boolean} - New products badge to show for this tile
     */
    newProduct() {
      const publishedAtDate = new Date(this.product.published_at);
      const msElapsedSincePublish = Math.abs(new Date() - publishedAtDate);
      const daysElapsedSincePublish = Math.ceil(msElapsedSincePublish / (1000 * 60 * 60 * 24));
      return daysElapsedSincePublish <= settings.newProductsBadgeExpirationDays;
    },
    isOverstockPrice() {
      return this.product?.tags?.includes('overstock_price');
    },
  },
};
