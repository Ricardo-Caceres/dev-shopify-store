/**
 * Product availability component definition
 * This component displays product availability based on the selected variant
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
     * Availability based on selected variant
     *
     * @returns {boolean} True if available
     */
    available() {
      if (this.product.selected_variant) {
        return this.product.selected_variant.available;
      }
      return this.product.available;
    },
  },
};
