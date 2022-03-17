import '../../styles/components/_checkout-fulfillment-summary.scss';

const { stores } = window.theme;

const fulfillmentTimeOptions = {
  hour: 'numeric',
  hour12: true,
  timeZone: 'America/New_York',
};

/**
 * CheckoutFulfillmentSummary component definition
 * This component renders a fulfillment summary
 *
 * @type {object}
 */
export default {
  template: '#checkout-fulfillment-summary',
  props: {
    fulfillmentType: String,
    storeId: Number,
    windowStart: String,
    windowEnd: String,
    isSubscribed: Boolean,
    deliveryAddress: Object,
  },
  data() {
    return {
      startDate: new Date(this.windowStart * 1000),
      endDate: new Date(this.windowEnd * 1000),
      store: stores[this.storeId],
    };
  },
  computed: {
    isPickup() {
      return this.fulfillmentType === 'in_store_pickup';
    },
    date() {
      return this.startDate.toLocaleString('es-MX', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'America/Mexico_City',
      });
    },
    time() {
      const startTime = this.startDate.toLocaleString('en-US', fulfillmentTimeOptions);
      const endTime = this.endDate.toLocaleString('en-US', fulfillmentTimeOptions);
      let time = `<strong>${startTime}</strong>`;
      if (this.isPickup) {
        time = `${this.$t('thank_you.before')} ${time}`;
      } else {
        time = `${this.$t('thank_you.between')} ${time} ${this.$t('thank_you.and')} <strong>${endTime}</strong>`;
      }
      return time;
    },
  },
};
