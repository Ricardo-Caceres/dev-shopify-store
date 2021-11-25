import '../../styles/components/_order-summary.scss';

/**
 * OrderSummary component definition
 * This component renders the checkout sidebar
 *
 * @type {object}
 */
export default {
  template: '#order-summary-template',
  props: {
    visible: Boolean,
  },
};
