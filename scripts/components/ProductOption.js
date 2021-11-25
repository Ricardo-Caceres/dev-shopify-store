/**
 * Product option component definition
 * This component renders a product option as text swatches
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * Possible variants based on selected options
     */
    possibleVariants: Object,
    /**
     * Form field id
     */
    fieldId: String,
    /**
     * Product option with values
     */
    option: Object,
    /**
     * Selected value (v-model)
     */
    selection: String,
  },
  model: {
    prop: 'selection',
    event: 'change',
  },
};
