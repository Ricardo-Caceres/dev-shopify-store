import '../../styles/components/_checkout-fulfillment-option.scss';

/**
 * CheckoutFulfillmentOption component definition
 * This component renders a fulfillment method option
 *
 * @type {object}
 */
export default {
  template: '#checkout-fulfillment-option',
  props: {
    method: Object,
  },
};
