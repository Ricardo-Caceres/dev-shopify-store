import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import QuantitySelector from './QuantitySelector';
import createLineItemProperties from '../utilities/productLineItemProperties';
import { oosSearchFactory as searchFactory } from '../objects/Search/Factory';
import OpenModalAddToCart from '../mixins/OpenModalAddToCart';

import { DEFAULT_ZIP_CODE, MEMBERSHIP_PAGE_URL } from '../objects/Constants';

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
      const inventory = Math.floor(this.variant.inventory_quantity);
      return inventory > 0;
    },
    /**
     * @returns {number} - The max quantity for the product
     */
    maxQuantity() {
      if (!this.product.max_quantity) {
        const inventory = Math.floor(this.variant.inventory_quantity);
        return Number(inventory);
      }

      return Math.floor(Math.min(this.product.max_quantity, this.variant.inventory_quantity));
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
    CartRepository.getCart().then((cart) => {
      this.cart = cart;
    });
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
        const previousQuantity = this.lineItem.quantity;
        this.lineItem.quantity = quantity;

        if (quantity > previousQuantity) {
          const notification = {
            event: 'add_to_cart_wf',
            ecommerce: {
              currency: 'MXN',
              value: `${(this.lineItem.final_price / 100).toFixed(2)}`,
              items: [
                {
                  item_id: this.lineItem.sku,
                  item_name: this.lineItem.product_title,
                  item_brand: 'Wildfork',
                  item_category: this.product.tags.filter((e) => e.startsWith('category_')).length > 0 ? this.product.tags.filter((e) => e.startsWith('category_'))[0].split('category_')[1] : undefined,
                  item_category2: this.product.tags.filter((e) => e.startsWith('class_')).length > 0 ? this.product.tags.filter((e) => e.startsWith('class_'))[0].split('class_')[1] : undefined,
                  item_category3: undefined,
                  item_category4: undefined,
                  item_category5: undefined,
                  avg_rating: `${this.product.reviews_average}`,
                  reviews_count: `${this.product.reviews_count}`,
                  item_variant: `${this.lineItem.net_weight}KG`,
                  price: `${(this.lineItem.final_price / 100).toFixed(2)}`,
                  quantity: `${quantity - previousQuantity}`,
                  item_list_id: undefined,
                  item_list_name: undefined,
                  index: undefined,
                  discount: undefined,
                  location_id: undefined,
                  promotion_id: undefined,
                  promotion_name: undefined,
                  creative_name: undefined,
                  creative_slot: undefined,
                  is_in_stock: 'yes',
                  cms_id: `${this.lineItem.id}`,
                  cms_full_id: `${this.lineItem.variant_id}`,
                  cms_product_id: `${this.lineItem.product_id}`,
                },
              ],
            },
          };

          window.dataLayer.push(notification);
        } else if (quantity < previousQuantity) {
          const notification = {
            event: 'remove_from_cart_wf',
            ecommerce: {
              currency: 'MXN',
              value: `${(this.lineItem.final_price / 100).toFixed(2)}`,
              items: [
                {
                  item_id: this.lineItem.sku,
                  item_name: this.lineItem.product_title,
                  item_brand: 'Wildfork',
                  item_category: this.product.tags.filter((e) => e.startsWith('category_')).length > 0 ? this.product.tags.filter((e) => e.startsWith('category_'))[0].split('category_')[1] : undefined,
                  item_category2: this.product.tags.filter((e) => e.startsWith('class_')).length > 0 ? this.product.tags.filter((e) => e.startsWith('class_'))[0].split('class_')[1] : undefined,
                  item_category3: undefined,
                  item_category4: undefined,
                  item_category5: undefined,
                  avg_rating: `${this.product.reviews_average}`,
                  reviews_count: `${this.product.reviews_count}`,
                  item_variant: `${this.lineItem.net_weight}KG`,
                  price: `${(this.lineItem.final_price / 100).toFixed(2)}`,
                  quantity: `${previousQuantity - quantity}`,
                  item_list_id: undefined,
                  item_list_name: undefined,
                  index: undefined,
                  discount: undefined,
                  location_id: undefined,
                  promotion_id: undefined,
                  promotion_name: undefined,
                  creative_name: undefined,
                  creative_slot: undefined,
                  is_in_stock: 'yes',
                  cms_id: `${this.lineItem.id}`,
                  cms_full_id: `${this.lineItem.variant_id}`,
                  cms_product_id: `${this.lineItem.product_id}`,
                },
              ],
            },
          };

          window.dataLayer.push(notification);
        }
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
        CartRepository.addItems([
          {
            id: this.variant.id,
            quantity: 1,
            properties: this.properties,
          },
        ]).then(([lineItem]) => {
          this.$emit('product-added');
          CartRepository.getCart().then((cart) => {
            const toastEvent = new CustomEvent('toast-success', {
              detail: { cart, lineItem, product: this.product },
            });

            const notification = {
              event: 'add_to_cart_wf',
              ecommerce: {
                currency: 'MXN',
                value: `${(this.lineItem.final_price / 100).toFixed(2)}`,
                items: [
                  {
                    item_id: this.lineItem.sku,
                    item_name: this.lineItem.product_title,
                    item_brand: 'Wildfork',
                    item_category: this.product.tags.filter((e) => e.startsWith('category_')).length > 0 ? this.product.tags.filter((e) => e.startsWith('category_'))[0].split('category_')[1] : undefined,
                    item_category2: this.product.tags.filter((e) => e.startsWith('class_')).length > 0 ? this.product.tags.filter((e) => e.startsWith('class_'))[0].split('class_')[1] : undefined,
                    item_category3: undefined,
                    item_category4: undefined,
                    item_category5: undefined,
                    avg_rating: `${this.product.reviews_average}`,
                    reviews_count: `${this.product.reviews_count}`,
                    item_variant: `${this.lineItem.net_weight}KG`,
                    price: `${(this.lineItem.final_price / 100).toFixed(2)}`,
                    quantity: '1',
                    item_list_id: undefined,
                    item_list_name: undefined,
                    index: undefined,
                    discount: undefined,
                    location_id: undefined,
                    promotion_id: undefined,
                    promotion_name: undefined,
                    creative_name: undefined,
                    creative_slot: undefined,
                    is_in_stock: 'yes',
                    cms_id: `${this.lineItem.id}`,
                    cms_full_id: `${this.lineItem.variant_id}`,
                    cms_product_id: `${this.lineItem.product_id}`,
                  },
                ],
              },
            };

            window.dataLayer.push(notification);
            window.dispatchEvent(toastEvent);
          });
        });
      }
    },
    showOOSRecommendations() {
      searchFactory.load({}, this.searchParams).then(({ results }) => {
        const detail = { results };
        const getOOSRecommendations = new CustomEvent('get-oos-recommendations', { detail });
        window.dispatchEvent(getOOSRecommendations);
      });
    },
  },
};
