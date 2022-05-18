import Klaviyo from '../utilities/klaviyo';

/**
 * Newsletter form component
 */
export default {
  props: {
    customSuccessMessage: {
      type: Boolean,
      default: false,
    },
    extraProperties: {
      Object,
      required: false,
    },
    hideOnSuccess: {
      type: Boolean,
      default: false,
    },
    klaviyoId: {
      type: String,
      required: true,
    },
    successMessage: {
      type: String,
      required: false,
    },
    successUrl: {
      type: String,
      required: false,
    },
  },
  data() {
    return {
      klaviyoApi: Klaviyo(this.klaviyoId),
    };
  },
  computed: {
    options() {
      const options = {
        hide_form_on_success: this.hideOnSuccess,
        custom_success_message: this.customSuccessMessage,
      };
      if (this.extraProperties) {
        options.extra_properties = this.extraProperties;
      }
      if (this.successMessage) {
        options.extra_properties = this.successMessage;
      }
      if (this.successUrl) {
        options.extra_properties = this.successUrl;
      }
      return options;
    },
  },
  mounted() {
    if (this.$refs.form) {
      this.bindForm(this.$refs.form.id);
    }
  },
  methods: {
    bindForm(formId) {
      this.klaviyoApi.then(({ initForm }) => initForm(formId, this.options));
    },
  },
};
