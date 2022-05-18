import '../../styles/components/_product-pricing.scss';

/**
 * Product pricing component definition
 * This component displays product pricing based on the selected variant
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * Product data
     */
    product: Object,
  },
  computed: {
    /**
     * Compare at price based on selected variant
     *
     * @returns {number} Price in cents
     */
    compare_at_price() {
      if (this.product.selected_variant) {
        return this.product.selected_variant.compare_at_price;
      }
      return this.product.compare_at_price;
    },
    /**
     * Price based on selected variant
     *
     * @returns {number} Price in cents
     */
    price() {
      return this.product.display_price;
    },
    /**
     * Price variability
     *
     * @returns {boolean} True if no variant is selected and price varies
     */
    price_varies() {
      if (this.product.selected_variant) {
        return false;
      }
      return this.product.price_varies;
    },
  },
};
