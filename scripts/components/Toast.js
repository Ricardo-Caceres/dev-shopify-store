import DeliveryAmount from './DeliveryAmount';
import ResponsiveImage from './ResponsiveImage';
import Klaviyo from '../utilities/klaviyo';
import CustomerRepository from '../objects/Customer/Repository';
import getMinDeliveryPrice from '../utilities/getMinDeliveryPrice';

import '../../styles/components/_toast.scss';

const { settings: { klaviyoId, ...settings } } = window.theme;

/**
 * Toast component definition
 * This component manages the data necessary for <toast />
 *
 * @type {object}
 */
export default {
  name: 'Toast',
  components: {
    DeliveryAmount,
    ResponsiveImage,
  },
  data() {
    return {
      product: null,
      lineItem: null,
      cart: null,
      timer: null,
      keepAlive: 4000,
      customer: CustomerRepository.getCustomer(),
    };
  },
  methods: {
    toastSuccess({ detail: { cart, lineItem, product } }) {
      this.product = product;
      this.lineItem = lineItem;
      this.cart = cart;

      if (this.timer) {
        clearTimeout(this.timer);
      }

      this.timer = setTimeout(() => {
        this.product = null;
        this.cart = null;
      }, this.keepAlive);

      Klaviyo(klaviyoId).then(({ track }) => track(['Added to Cart', { ProductID: this.product.id }]));
    },
  },
  computed: {
    image() {
      const { url: src, ...image } = this.lineItem.featured_image;
      return { ...image, src };
    },
    /**
     * @returns {string} - Number of pieces for the product
     */
    pieces() {
      // Remove all whitespace from pieces
      return this.product.pieces?.split(/\s+/).join('');
    },
    /**
     * Returns the number of pieces as a number, may be NaN for piece ranges (ex: 5-6 pieces)
     *
     * @returns {number} - Parsed number
     */
    piecesCount() {
      if (this.pieces?.includes('-')) {
        return NaN;
      }
      return parseInt(this.pieces, 10);
    },
    price() {
      const { _price: propertyPrice } = this.lineItem.properties || {};

      return propertyPrice || this.lineItem.price;
    },
    minOrderPrice() {
      return getMinDeliveryPrice(settings, this.customer.store);
    },
    pricePerUnit() {
      let pricePerUnit = this.product.price_per_unit;
      if (!pricePerUnit) {
        pricePerUnit = this.product.price / this.product.net_weight;
      }

      return `${this.$options.filters.money(pricePerUnit)} / ${this.product.weight_unit}`;
    },
    isProductBundle() {
      return this.product.product_set;
    },
  },
  mounted() {
    window.addEventListener('toast-success', this.toastSuccess, false);
  },
  beforeDestroy() {
    window.removeEventListener('toast-success', this.toastSuccess, false);
  },
  destroy() {
    clearTimeout(this.timer);
  },
};
