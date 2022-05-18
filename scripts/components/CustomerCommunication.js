import CustomerRepository from '../objects/Customer/Repository';
import { customerSubscriptionFactory as customerFactory } from '../objects/Customer/Factory';

/**
 * AccountLink component definition
 * This component renders the account link UI with content loaded through slots
 *
 * @type {object}
 */
export default {
  model: {
    prop: 'acceptsMarketing',
    event: 'submit',
  },
  props: {
    customer: {
      type: Object,
      required: true,
    },
    acceptsMarketing: {
      type: Boolean,
      default: false,
    },
    messageDelay: {
      type: Number,
      default: 5000,
    },
  },
  data() {
    return {
      checked: this.acceptsMarketing,
      postedSuccessfully: false,
      timeout: null,
    };
  },
  watch: {
    acceptsMarketing(acceptsMarketing) {
      this.checked = acceptsMarketing;
    },
  },
  created() {
    customerFactory.load(this.customer, { email: this.customer.email })
      .then(({ accepts_marketing: acceptsMarketing }) => {
        this.$emit('submit', acceptsMarketing);
      });
  },
  methods: {
    displayMessage() {
      this.postedSuccessfully = true;
      window.clearTimeout(this.timeout);
      this.timeout = window.setTimeout(
        () => { this.postedSuccessfully = false; },
        this.messageDelay,
      );
    },
    onSubmit() {
      CustomerRepository.setAcceptsMarketing(this.checked)
        .then(() => {
          this.displayMessage();
          this.$emit('submit', this.checked);
        });
    },
  },
};
