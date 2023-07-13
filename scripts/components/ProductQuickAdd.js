import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import QuantitySelector from './QuantitySelector';
import createLineItemProperties from '../utilities/productLineItemProperties';
import { oosSearchFactory as searchFactory } from '../objects/Search/Factory';
import OpenModalAddToCart from '../mixins/OpenModalAddToCart';

import {
  DEFAULT_ZIP_CODE,
  MEMBERSHIP_PAGE_URL,
} from '../objects/Constants';

import '../../styles/components/_quick-add.scss';

/**
 * A component to show a Quick Add button
 * for a product.
 * Shows an Add to Cart button if the
 * product is in stock.
 * If a product is in the cart, a quantity
 * selector is shown.
 */

export default {
  mixins: [OpenModalAddToCart],
  components: {
    QuantitySelector,
  },
  props: {
    product: { type: Object },
  },
  data() {
    return {
      cart: null,
      customer: CustomerRepository.getCustomer(),
      properties: createLineItemProperties(this.product),
      membershipPageUrl: MEMBERSHIP_PAGE_URL,
    };
  },
  computed: {
    /**
     * @returns {object} - the variant object
     */
    variant() {
      return this.product.selected_or_first_available_variant;
    },

    searchParams() {
      return {
        productHandle: this.product.handle,
        filters: `tags: "${this.getCategoryTag(this.product.tags)}" AND NOT objectID: ${this.variant.id}`,
      };
    },
    /**
     * @returns {boolean} - Whether the customer location is served
     */
    isServed() {
      return this.customer.store !== null;
    },
    /**
     * @returns {boolean} - Whether the product is in stock
     */
    inStock() {
      return this.variant.inventory_quantity > 0;
    },
    /**
     * @returns {number} - The max quantity for the product
     */
    maxQuantity() {
      if (!this.product.max_quantity) {
        return Number(this.variant.inventory_quantity);
      }

      return Math.min(this.product.max_quantity, this.variant.inventory_quantity);
    },
    /**
     * @returns {object|null} - The line item object for this
     * product if it is in the cart
     */
    lineItem() {
      if (!this.cart) {
        return null;
      }

      return this.cart.items.find((line) => line.variant_id === this.variant.id);
    },
    /**
     * @returns {number} - The quantity of the product in the cart
     */
    quantityInCart() {
      return this.lineItem ? this.lineItem.quantity : 0;
    },
  },
  created() {
    CartRepository.getCart().then((cart) => { this.cart = cart; });
  },
  methods: {
    /**
     * Update the quantity of the product in the cart
     *
     * @param {number} quantity - New quantity
     */
    updateQuantity(quantity) {
      // If the line item is defined, update its
      // quantity immediately for visual feedback
      if (this.lineItem) {
        this.lineItem.quantity = quantity;
        const getURL = window.location.href;
        const indexVal = this.cart.items.map((item, i) => i);
        const [indexPosition] = indexVal.slice(-1);
        const toNumber = this.lineItem.final_price / 100;
        const convertedPrice = toNumber.toFixed(2);

        window.dataLayer.push({
          event: 'select_item_wf',
          ecommerce: {
            item_list_name: '',
            items: [
              {
                item_id: this.lineItem.sku,
                item_name: this.lineItem.product_title,
                affiliation: 'Wild Fork Web',
                currency: 'MXN',
                discount: this.lineItem?.discount_allocations[0],
                index: indexPosition,
                item_brand: 'Wild Fork',
                item_category: this.product.tags[0].replace('class__', ''),
                item_category2: this.product.subtitle,
                item_category3: this.product.reviews_average,
                item_category4: this.product.reviews_count,
                item_category5: '',
                item_list_id: '',
                item_list_name: '',
                item_variant: this.lineItem.product_weight,
                location_id: getURL,
                price: convertedPrice,
                quantity: this.lineItem.quantity,
              },
            ],
          },
        });
      }
      CartRepository.change({
        id: `${this.variant.id}`,
        quantity: `${quantity}`,
        properties: this.properties,
      });
    },
    getCategoryTag(tags) {
      return tags.filter((tag) => tag.includes('category_'))[0];
    },
    /**
     * Add the product to cart
     */
    addToCart() {
      if (this.customer.location === DEFAULT_ZIP_CODE) {
        this.openTradeAreaModal();
      } else {
        CartRepository.addItems([{
          id: this.variant.id,
          quantity: 1,
          properties: this.properties,
        }]).then(([lineItem]) => {
          this.$emit('product-added');
          CartRepository.getCart().then((cart) => {
            const toastEvent = new CustomEvent('toast-success', {
              detail: { cart, lineItem, product: this.product },
            });
            const indexVal = cart.items.map((item, i) => i);
            const [indexPosition] = indexVal.slice(-1);
            const getURL = window.location.href;
            const notification = {
              event: 'add_to_cart_wf',
              ecommerce: {
                currency: cart.currency,
                value: (cart.total_price / 100).toFixed(2),
                items: [
                  {
                    item_id: cart.items[0].sku,
                    item_name: cart.items[0].product_title,
                    affiliation: 'Wild Fork Web',
                    currency: cart.currency,
                    discount: cart.items[0]?.discount_allocations[0],
                    index: indexPosition,
                    item_brand: cart.items[0].vendor,
                    item_category: cart.items[0].product_type,
                    item_category2: this.product.subtitle,
                    item_category3: this.product.reviews_average,
                    item_category4: this.product.reviews_count,
                    item_list_name: getURL,
                    item_variant: cart.items[0].product_weight,
                    price: (cart.items[0].original_price / 100).toFixed(2),
                    quantity: cart.items[0].quantity,
                  }],
              },
            };

            window.dataLayer.push(notification);
            window.dispatchEvent(toastEvent);
          });
        });
      }
    },
    showOOSRecommendations() {
      searchFactory.load({}, this.searchParams)
        .then(({ results }) => {
          const detail = { results };
          const getOOSRecommendations = new CustomEvent('get-oos-recommendations', { detail });
          window.dispatchEvent(getOOSRecommendations);
        });
    },
  },
};
