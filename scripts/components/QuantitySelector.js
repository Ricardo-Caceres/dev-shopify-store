import '../../styles/components/_quantity-selector.scss';

/**
 * A quantity selector to increase and
 * descrease a number between 0 and
 * a max quantity.
 */

export default {
  props: {
    value: { type: Number },
    maxQuantity: { type: Number },
    name: { type: String },
    themes: { type: Array, default: () => [] },
    small: { type: Boolean, default: false },
  },
  data() {
    return {
      hitMaxQuantity: false,
    };
  },
  computed: {
    /**
     * @returns {string[]} - A list of modifier classes
     */
    modifiers() {
      return this.themes.map((theme) => `quantity-selector--${theme}`);
    },
    /**
     * The quantity to show, setting the value is
     * coerced between 0 and the max quantity
     */
    quantity: {
      get() {
        return this.value;
      },
      set(value) {
        const coercedValue = Math.floor(Math.max(0, Math.min(value, this.maxQuantity)));
        this.hitMaxQuantity = value > coercedValue;
        this.$emit('input', coercedValue);
      },
    },
  },
  methods: {
    increment() {
      this.quantity += 1;
      if (this.quantity !== 1) {
        const getURL = window.location.href;
        const notification = {
          event: 'add_to_cart_wf',
          ecommerce: {
            currency: 'MXN',
            value: this.$parent.$props.product.price,
            coupon: '',
            items: [{
              item_id: this.$parent.$props.product.variants[0].sku,
              item_name: this.$parent.$props.product.title,
              affiliation: 'Wild Fork WEB',
              coupon: '',
              currency: 'MXN',
              discount: 0.0,
              index: 0,
              item_brand: this.$parent.$props.product.vendor || 'Wild Fork',
              item_list_name: getURL,
              item_category: this.$parent.$props.product.named_tags.class,
              item_category2: this.$parent.$props.product.subtitle,
              item_category3: this.$parent.$props.product.reviews_average,
              item_category4: this.$parent.$props.product.reviews_count,
              item_variant: this.$parent.$props.product.max_weight.toString(),
              price: (this.$parent.$props.product.price / 100).toFixed(2),
              quantity: this.quantity,
            }],
          },
        };

        window.dataLayer.push(notification);
      }
    },
    decrement() {
      this.quantity -= 1;

      const { lineItem } = this.$parent;
      const convertedPrice = lineItem.final_price / 100;
      const numberPrice = Number.parseFloat(convertedPrice).toFixed(2);

      const items = [{
        item_id: lineItem.sku,
        item_name: lineItem.title,
        affiliation: 'Wild Fork WEB',
        coupon: '',
        currency: 'MXN',
        discount: '',
        index: 0,
        item_brand: lineItem.vendor || 'Wild Fork',
        item_category: lineItem.type,
        item_category2: lineItem.subtitle,
        item_category3: lineItem.reviews_average,
        item_category4: lineItem.reviews_count,
        item_category5: '',
        item_list_id: '',
        item_list_name: lineItem.handle,
        item_variant: `${lineItem.net_weight} ${lineItem.weight_unit}`,
        location_id: '',
        price: numberPrice,
        quantity: this.quantity,
      }];

      const notification = {
        event: 'remove_from_cart_wf',
        ecommerce: {
          currency: 'MXN',
          value: lineItem.price_per_unit,
          items,
        },
      };

      window.dataLayer.push(notification);
    },
  },
  template: '#vue-quantity-selector',
};
