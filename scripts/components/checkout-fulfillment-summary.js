(function(theme) {

  const { stores } = theme;

  const id = 'fulfillment-summary';

  const template = '#checkout-fulfillment-summary';

  const props = {
    fulfillmentType: String,
    storeId: String,
    windowStart: String,
    windowEnd: String,
    isSubscribed: Boolean,
    shippingAddress: Object,
  };

  const data = function() {
    return {
      startDate: this.$options.filters.shiftTime(this.windowStart * 1000),
      endDate: this.$options.filters.shiftTime(this.windowEnd * 1000),
      store: stores[this.storeId],
    };
  };

  const computed = {
    isPickup() {
      return this.fulfillmentType == 'in_store_pickup';
    },
    date() {
      const dateTime = this.$options.filters.formattedDateTime(this.startDate);
      return `${dateTime.day} ${dateTime.month} ${this.startDate.getDate()}, ${this.startDate.getFullYear()}`;
    },
    time() {
      const startTime = this.startDate.toLocaleString('en-US', { hour: 'numeric', hour12: true });
      const endTime = this.endDate.toLocaleString('en-US', { hour: 'numeric', hour12: true });
      let time = `<strong>${startTime}</strong>`;
      if (this.isPickup) {
        time = `after ${time}`;
      } else {
        time = `between ${time} and <strong>${endTime}</strong>`;
      }
      return time;
    },
  };

  Vue.component(id, { props, data, computed, template });

})(window.theme);
