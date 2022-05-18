import '../../styles/components/_order-summary-toggle.scss';

/**
 * OrderSummaryToggle component definition
 * This component renders the mobile order summary toggle
 *
 * @type {object}
 */
export default {
  template: '#order-summary-toggle-template',
  model: {
    prop: 'visible',
    event: 'toggle',
  },
  props: {
    visible: Boolean,
  },
};
