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
        const coercedValue = Math.max(0, Math.min(value, this.maxQuantity));
        this.hitMaxQuantity = value > coercedValue;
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
