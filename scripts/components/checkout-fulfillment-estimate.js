(function() {

  const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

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
        date = 'hoy';
      } else if (days < 2 &&  this.nextWindow.start_time.getDay() - now.getDay() === 1) {
        date = 'mañana';
      } else {
        date = DAYS[this.nextWindow.start_time.getDay()];
      }
      return `listo ${date}`;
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
        date = `en ${hours}h`;
      } else if (days < 2 &&  this.nextWindow.start_time.getDay() - now.getDay() === 1) {
        date = 'mañana';
      } else {
        date = DAYS[this.nextWindow.start_time.getDay()];
      }
      return `listo ${date}`;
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
