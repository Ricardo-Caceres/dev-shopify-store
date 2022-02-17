import '../../styles/components/_variant-selector.scss';

/**
 * Variant selector component definition
 * This component selects a variant based on selected product options
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * Product options with values
     */
    options: Array,
    /**
     * Selected variant (v-model)
     */
    selected_variant: Object,
    /**
     * Product variants
     */
    variants: Array,
    /**
     * Initial selections
     * Must be a valid combination of option values
     *
     * @example ['Red']
     * @example [, 'Small']
     * @example ['Red', , 'Cotton']
     */
    initialSelections: Array,
  },
  model: {
    prop: 'selected_variant',
    event: 'select-variant',
  },
  /**
   * @typedef {object} VariantSelectorData
   * @property {Array} selections - Selected options
   */
  /**
   * Variant selector data
   *
   * @returns {VariantSelectorData} Instance data
   */
  data() {
    let selections = [];
    if (this.initialSelections) {
      selections = this.initialSelections;
    } else if (this.selected_variant) {
      selections = this.selected_variant.options;
    }

    return {
      selections,
    };
  },
  computed: {
    /**
     * Possible variants based on selection options
     *
     * @returns {Array} Possible variants
     */
    possibleVariants() {
      return this.options.map((option, optionIndex) => {
        const optionKey = `option${optionIndex + 1}`;
        let { selections } = this;
        if (this.selections[optionIndex]) {
          selections = selections.slice(0, optionIndex);
        }
        const possibleVariants = this.variants.filter((variant) => selections.every((selection, index) => selection === null || variant[`option${index + 1}`] === selection));
        return possibleVariants.reduce((options, variant) => {
          const { [variant[optionKey]]: optionVariants = [] } = options;
          optionVariants.push(variant);
          return { ...options, [variant[optionKey]]: optionVariants };
        }, {});
      });
    },
  },
  watch: {
    /**
     * Select variant when options are selected
     * Reset selections when combination is impossible
     *
     * @param {Array} selections - Selected Options
     */
    selections(selections) {
      let possibleVariants = this.variants;
      selections.forEach((selection, index) => {
        const filteredVariants = possibleVariants.filter((variant) => variant[`option${index + 1}`] === selection);
        if (!filteredVariants.length) {
          this.selections[index] = null;
          return;
        }
        possibleVariants = filteredVariants;
      });
      this.$emit('select-variant', possibleVariants.find((variant) => variant.title === selections.join(' / ')) || null);
    },
  },
  /**
   * @typedef {object} VariantSelectorSlot
   * @property {Array} possibleVariants - Possible variants based on selected options
   * @property {Array} options - Product options with values
   * @property {Array} selections - Selected options
   */
  /**
   * VariantSelector is a renderless component
   *
   * @returns {VariantSelectorSlot} Scoped slot data
   */
  render() {
    return this.$scopedSlots.default({
      possibleVariants: this.possibleVariants,
      options: this.options,
      selections: this.selections,
    });
  },
};
