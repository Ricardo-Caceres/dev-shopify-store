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
        return Number(this.lineItem.variant.inventory_quantity);
      }

      return Math.min(this.lineItem.max_quantity, this.lineItem.variant.inventory_quantity);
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

      if (quantity === 0) {
        const getURL = window.location.href;

        const convertedPrice = this.lineItem.final_price / 100;
        const numberPrice = Number.parseFloat(convertedPrice).toFixed(2);

        window.dataLayer.push({
          event: 'remove_from_cart_wf',
          ecommerce: {
            currency: 'MXN',
            value: numberPrice,
            items: [
              {
                item_id: this.lineItem.variant.sku,
                item_name: this.lineItem.product_title,
                affiliation: 'Wild Fork Web',
                coupon: '',
                currency: 'MXN',
                discount: '',
                index: 0,
                item_brand: 'Wild Fork',
                item_category: this.lineItem.product_type,
                item_category2: '',
                item_category3: '',
                item_category4: '',
                item_category5: '',
                item_list_id: '',
                item_list_name: getURL,
                item_variant: this.lineItem.product_weight,
                location_id: '',
                price: numberPrice,
                quantity: this.lineItem.quantity,
              }],
          },
        });
      }
    },
  },

  template: '#line-item',
};
