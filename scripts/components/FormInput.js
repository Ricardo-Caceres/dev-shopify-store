/**
 * FormInput component definition
 * This component renders a form input field
 *
 * @type {object}
 */
import { TippyComponent as tippy } from 'vue-tippy';

export default {
  template: '#form-input',
  data() {
    return {
      isPhoneFormatInfoShown: false,
    };
  },
  components: {
    tippy,
  },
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
  computed: {
    placeholder() {
      return this.type === 'tel' ? this.$t('addresses.phone_format') : '';
    },
  },
};
