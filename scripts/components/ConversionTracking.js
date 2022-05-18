import { trackProductAddedToCart } from '../utilities/algoliaTracking';
import QuickAdd from './ProductQuickAdd';

/**
 * A component to track add to cart conversions for a product.
 */

export default {
  components: {
    QuickAdd,
  },
  props: {
    product: { type: Object },
  },
  methods: {
    trackConversion() {
      trackProductAddedToCart(this.product);
    },
  },
};
