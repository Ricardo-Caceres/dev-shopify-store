import SlideUpDown from 'vue-slide-up-down';
import ConversionTracking from './ConversionTracking';
import createLineItemProperties from '../utilities/productLineItemProperties';
import QuickAdd from './ProductQuickAdd';

import '../../styles/components/_product-form.scss';

/**
 * Product form component definition
 * This component manages the data necessary to add a product to cart
 *
 * @type {object}
 */
export default {
  components: {
    ConversionTracking,
    QuickAdd,
    SlideUpDown,
  },
  props: {
    /**
     * Product data
     */
    product: Object,
    /**
     * Cart redirect flag
     */
    redirectToCart: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      bundleOpen: false,
      properties: createLineItemProperties(this.product),
    };
  },
  /**
   * Update component template after render
   */
  mounted() {
    if (!this.redirectToCart && this.$refs.productForm) {
      this.$refs.productForm.addEventListener('submit', (event) => {
        event.preventDefault();
      });
    }
  },
};
