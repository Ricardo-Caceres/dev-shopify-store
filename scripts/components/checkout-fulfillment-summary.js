(function(theme) {

  const { stores } = theme;

  const id = 'fulfillment-summary';

  const template = '#checkout-fulfillment-summary';

  const props = {
    fulfillmentType: String,
    store: Object,
    windowStart: String,
    windowEnd: String,
    shippingAddress: Object,
  };

  const data = function() {
    return {
      startDate: this.$options.filters.shiftTime(this.windowStart * 1000),
      endDate: this.$options.filters.shiftTime(this.windowEnd * 1000),
    };
  };

  const computed = {
    isPickup() {
      return this.fulfillmentType == 'in_store_pickup';
    },
    fulfillmentName() {
      return this.isPickup ? 'ser recolectado' : 'la entrega';
    },
    date() {
      return this.startDate.toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    },
    time() {
      const startTime = this.startDate.toLocaleString('es-MX', { hour: 'numeric', hour12: true });
      const endTime = this.endDate.toLocaleString('es-MX', { hour: 'numeric', hour12: true });
      let time = `<strong>${startTime}</strong>`;
      if (this.isPickup) {
        time = `después de las ${time}`;
      } else {
        time = `entre las ${time} y las <strong>${endTime}</strong>`;
      }
      return time;
    },
  };

  Vue.component(id, { props, data, computed, template });

})(window.theme);
