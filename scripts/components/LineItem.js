import Favorites from './Favorites';
import QuantitySelector from './QuantitySelector';

import '../../styles/components/_line_item.scss';

/**
 * Line item component definition
 * This component renders a cart line item
 *
 * @type {object}
 */
export default {
  components: {
    Favorites,
    QuantitySelector,
  },
  props: {
    /**
     * Line item data
     *
     * @type {object}
     */
    lineItem: Object,
  },

  computed: {
    /**
     * Get displayed properties
     * Property keys beginnig with an underscore are considered private
     *
     * @returns {object|null} Line item properties to display
     */
    displayedProperties() {
      if (!this.lineItem.properties) {
        return this.lineItem.properties;
      }
      const keys = Object.keys(this.lineItem.properties).filter((key) => key[0] !== '_');
      if (!keys.length) {
        return null;
      }
      return keys.reduce((properties, key) => {
        properties[key] = this.lineItem.properties[key];
        return properties;
      }, {});
    },

    /**
     * Calculates price per unit
     *
     * @returns {string} with fillter and weight ($1.99/KG)
     */
    pricePerUnit() {
      if (!this.lineItem.price_per_unit || !this.lineItem.variable_weight) return '';
      this.lineItem.price_per_unit = Math.round(this.lineItem.price_per_unit * 100) / 100;
      return `${this.$options.filters.money(this.lineItem.price_per_unit)}/${this.lineItem.weight_unit}`;
    },

    /**
     * Max quantity
     * Compares inventory and max quantities
     *
     * @returns {number} amount available
     */
    maxQuantity() {
      if (!this.lineItem.max_quantity) {
        const inventory = Math.floor(this.lineItem.variant.inventory_quantity);
        return Number(inventory);
      }

      return Math.floor(
        Math.min(this.lineItem.max_quantity,
          this.lineItem.variant.inventory_quantity),
      );
    },

    /**
     * Max quantity value
     * Calculates when user input has reached maximum limit
     *
     * @returns {number} remaining items
     */
    maxValueQuantity() {
      return this.lineItem.quantity <= this.maxQuantity
        ? this.lineItem.quantity
        : this.maxQuantity;
    },

    /**
     * Check for piece/pieces
     *
     * @returns {number} translation option
     */
    pieceTranslationChoice() {
      return this.piecesCount !== 1 ? 2 : 1;
    },

    piecesCount() {
      if (this.lineItem.quantity_units_pieces.indexOf('-') >= 0) {
        return NaN;
      }
      return parseInt(this.lineItem.quantity_units_pieces, 10);
    },

    isProductBundle() {
      return this.lineItem.product_set;
    },

    /**
     * Return the url for a line item.
     *
     * @returns {string} url
     */
    url() {
      return this.lineItem.url;
    },
  },

  methods: {
    /**
     * Change line item properties
     *
     * @param {object} properties - Line item properties
     */
    changeProperties(properties) {
      this.$emit('update-item', { properties });
    },
    /**
     * Update line item quantity
     *
     * @param {number} quantity - Line item quantity
     */
    updateQuantity(quantity) {
      this.$emit('update-item', { quantity: Math.min(parseInt(quantity, 10), this.maxQuantity) });
      const previousQuantity = this.lineItem.quantity;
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
                item_category: window.gtmCartProductsMeta[this.lineItem.product_id] && window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('category_')).length > 0 ? window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('category_'))[0].split('category_')[1] : undefined,
                item_category2: window.gtmCartProductsMeta[this.lineItem.product_id] && window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('class_')).length > 0 ? window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('class_'))[0].split('class_')[1] : undefined,
                item_category3: undefined,
                item_category4: undefined,
                item_category5: undefined,
                avg_rating: undefined,
                reviews_count: undefined,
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
                item_category: window.gtmCartProductsMeta[this.lineItem.product_id] && window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('category_')).length > 0 ? window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('category_'))[0].split('category_')[1] : undefined,
                item_category2: window.gtmCartProductsMeta[this.lineItem.product_id] && window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('class_')).length > 0 ? window.gtmCartProductsMeta[this.lineItem.product_id].tags.filter((e) => e.startsWith('class_'))[0].split('class_')[1] : undefined,
                item_category3: undefined,
                item_category4: undefined,
                item_category5: undefined,
                avg_rating: undefined,
                reviews_count: undefined,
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
    },
  },

  template: '#line-item',
};
