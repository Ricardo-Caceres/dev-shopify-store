(function() {

  const id = 'pickup-address';

  const template = '#checkout-pickup-address';

  const props = {
    store: Object,
  };

  const computed = {
    todayHours() {
      let today = this.store.hours[(new Date().getUTCDay() + 6) % 7];
      if (!today.open) {
        return 'Closed today.';
      }
      let openHours, openMinutes, closeHours, closeMinutes;
      [openHours, openMinutes] = today.start_time.split(':');
      [closeHours, closeMinutes] = today.end_time.split(':');
      return `Abierto hoy:
        ${openHours % 12 || 12}:${openMinutes}<sub>${parseInt(openHours) >= 12 ? 'pm' : 'am'}</sub> -
        ${closeHours % 12 || 12}:${closeMinutes}<sub>${parseInt(closeHours) >= 12 ? 'pm' : 'am'}</sub>
      `;
    },
  };

  Vue.component(id, { props, computed, template });

})();
