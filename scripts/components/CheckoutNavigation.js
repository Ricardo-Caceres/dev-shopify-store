import '../../styles/components/_checkout-navigation.scss';

/**
 * CheckoutNavigation component definition
 * This component renders the checkout steps
 *
 * @type {object}
 */
export default {
  template: '#checkout-navigation-template',
  model: {
    prop: 'stepIndex',
    event: 'select-step',
  },
  props: {
    stepIndex: Number,
    steps: Array,
  },
  methods: {
    nextStep(step, index) {
      step.action ? step.action() : this.$emit('select-step', index);
    },
  },
};
