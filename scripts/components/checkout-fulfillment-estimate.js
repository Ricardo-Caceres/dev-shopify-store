(function() {

  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const id = 'fulfillment-estimate';

  const template = '#checkout-fulfillment-estimate';

  const props = {
    loadWindows: Function,
    method: Object,
    storeId: String,
  };

  const data = function() {
    return {
      windows: [],
    };
  };

  const computed = {
    nextWindow() {
      return this.windows.find(window => window.available);
    },
    deliveryEstimate() {
      if (!this.nextWindow) {
        return '';
      }
      let date;
      const now = new Date();
      const days = Math.floor((this.nextWindow.start_time - now) / 86400000);
      if (days < 1 && this.nextWindow.start_time.getDay() - now.getDay() === 0) {
        date = 'Today';
      } else if (days < 2 &&  this.nextWindow.start_time.getDay() - now.getDay() === 1) {
        date = 'Tomorrow';
      } else {
        date = DAYS[this.nextWindow.start_time.getDay()];
      }
      return `Ready ${date}`;
    },
    pickupEstimate() {
      if (!this.nextWindow) {
        return '';
      }
      let date;
      const now = new Date();
      const days = Math.floor((this.nextWindow.start_time - now) / 86400000);
      if (days < 1 && this.nextWindow.start_time.getDay() - now.getDay() === 0) {
        const hours = Math.floor((this.nextWindow.start_time - now) / 3600000);
        date = `in ${hours}h`;
      } else if (days < 2 &&  this.nextWindow.start_time.getDay() - now.getDay() === 1) {
        date = 'Tomorrow';
      } else {
        date = DAYS[this.nextWindow.start_time.getDay()];
      }
      return `Ready ${date}`;
    }
  }

  const watch = {
    storeId() {
      this.loadWindows(this.method.type).done((windows) => this.windows = windows);
    }
  }

  const created = function() {
    this.loadWindows(this.method.type).done((windows) => this.windows = windows);
  }

  Vue.component(id, { props, data, computed, watch, created, template });

})();
