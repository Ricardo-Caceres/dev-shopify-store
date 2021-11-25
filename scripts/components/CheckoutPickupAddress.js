import '../../styles/components/_checkout-pickup-address.scss';

/**
 * CheckoutPickupAddress component definition
 * This component renders a pickup address
 *
 * @type {object}
 */
export default {
  template: '#checkout-pickup-address',
  props: {
    store: Object,
  },
  computed: {
    todayHours() {
      const today = this.store.hours[(new Date().getUTCDay() + 6) % 7];
      if (!today.open) {
        return 'Closed today.';
      }
      const [openHours, openMinutes] = today.start_time.split(':');
      const [closeHours, closeMinutes] = today.end_time.split(':');
      return `Open today:
        ${openHours % 12 || 12}:${openMinutes}<sub>${parseInt(openHours, 10) >= 12 ? 'pm' : 'am'}</sub> -
        ${closeHours % 12 || 12}:${closeMinutes}<sub>${parseInt(closeHours, 10) >= 12 ? 'pm' : 'am'}</sub>
      `;
    },
  },
};
