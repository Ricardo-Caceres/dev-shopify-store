import SlideUpDown from 'vue-slide-up-down';
import { INVENTORY_DENY } from '../objects/Constants';
import ProductOption from './ProductOption';
import CartRepository from '../objects/Cart/Repository';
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
    ProductOption,
    ConversionTracking,
    QuickAdd,
    SlideUpDown,
  },
  props: {
    /**
     * Maximum quantity allowed
     */
    maxQuantity: {
      type: Number,
      default: 100,
    },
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
  /**
   * @typedef {object} ProductFormData
   * @property {boolean|null} errorState - Form status
   * @property {string} message - Form message
   * @property {boolean} pending - Form submission state
   * @property {number} quantity - Quantity value
   */
  /**
   * Product form data
   *
   * @returns {ProductFormData} Component instance data
   */
  data() {
    return {
      errorState: null,
      message: '',
      pending: false,
      quantity: 1,
      bundleOpen: false,
      properties: createLineItemProperties(this.product),
    };
  },
  computed: {
    /**
     * Form state
     *
     * @returns {boolean} True if a variant is selected and availble
     */
    canSubmit() {
      if (!this.product.selected_variant) {
        return false;
      }
      return this.product.selected_variant.available;
    },
    /**
     * Maximum quantity available
     *
     * @returns {?number} Lower variant inventory and max quantity allowed, null if no limit
     */
    maxAvailable() {
      const limits = [this.maxQuantity];
      if (this.product.selected_variant
        && this.product.selected_variant.available
        && this.product.selected_variant.inventory_policy === INVENTORY_DENY
      ) {
        limits.push(this.product.selected_variant.inventory_quantity);
      }
      return Math.max(Math.min(...limits), 0) || null;
    },
    /**
     * Selected variant ID
     *
     * @returns {?number} Variant ID or null if none is selected
     */
    variantId() {
      if (!this.product.selected_variant) {
        return null;
      }
      return this.product.selected_variant.id;
    },
  },
  /**
   * Update component template after render
   */
  mounted() {
    if (!this.redirectToCart && this.$refs.productForm) {
      this.$refs.productForm.addEventListener('submit', (event) => {
        event.preventDefault();
        this.addToCart();
      });
    }
  },
  methods: {
    /**
     * AJAX add to cart action
     */
    addToCart() {
      this.pending = false;
      this.errorState = null;
      this.message = '';
      const params = this.getParams(this.product);

      CartRepository.addItems([{ params }])
        .then(
          this.addToCartSuccess,
          (error) => {
            this.errorState = true;
            let message = 'Product could not be added to cart!';
            if (error.response && error.response.data && error.response.data.description) {
              message = error.response.data.description;
            }
            this.message = message;
          },
        ).finally(() => {
          this.pending = false;
          setTimeout(() => {
            this.errorState = null;
            this.message = '';
          }, 10000);
        });
    },

    addToCartSuccess([lineItem]) {
      this.errorState = false;
      CartRepository.getCart().then((cart) => {
        const toastEvent = new CustomEvent('toast-success', {
          detail: { cart, lineItem, product: this.product },
        });
        window.dispatchEvent(toastEvent);
      });
    },

    getParams(product) {
      const params = {
        id: product.variant.id,
        quantity: product.quantity,
        properties: product.properties,
      };

      if (product.isSellingPlan) {
        params.selling_plan_id = product.variant.selling_plan.id;
      }

      return params;
    },
  },
};
