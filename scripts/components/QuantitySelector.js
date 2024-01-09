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
      isDisabled: false,
      activeClass: 'quantity-selector--new',
      disabledClass: 'quantity-selector--disabled',
    };
  },
  computed: {
    /**
     * The quantity to show, setting the value is
     * coerced between 0 and the max quantity
     */
    quantity: {
      get() {
        return this.value;
      },
      set(value) {
        const maxQuantity = Math.floor(this.maxQuantity);
        const coercedValue = Math.max(0, Math.min(value, maxQuantity));
        const isHitMaxQuantity = value > coercedValue;
        this.hitMaxQuantity = isHitMaxQuantity;
        this.$emit('input', coercedValue);
      },
    },
  },
  methods: {
    increment() {
      this.quantity += 1;
    },
    decrement() {
      this.quantity -= 1;
    },
  },
  template: '#vue-quantity-selector',
};
