/**
 * FormSelect component definition
 * This component renders a form select field
 *
 * @type {object}
 */
export default {
  template: '#form-select',
  props: {
    value: String,
    options: {
      type: Array,
      required: true,
    },
    id: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    messages: Object,
    validation: Object,
  },
};
