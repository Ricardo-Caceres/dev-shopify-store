/**
 * FormInput component definition
 * This component renders a form input field
 *
 * @type {object}
 */
export default {
  template: '#form-input',
  props: {
    value: String,
    type: {
      type: String,
      default: 'text',
    },
    id: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    maxlength: {
      type: Number,
    },
    messages: Object,
    validation: Object,
  },
};
