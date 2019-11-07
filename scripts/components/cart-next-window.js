((theme, Vue, $) => {
  const DAYS_OF_THE_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  Vue.component('cart-next-window', {
    data() {
      return {
        next_window: null
      };
    },
    props: {
      shipping_schedule: { type: Object, required: true },
      fulfillment_type: { type: String, required: true}
    },
    computed: {
      is_pickup() {
        return this.fulfillment_type === 'in_store_pickup';
      },
      formatted_window() {
        if (!this.next_window) {
          return '';
        }

        let now = new Date();
        let window = new Date(this.next_window.start_time * 1000);
        if (now.toDateString() === window.toDateString()) {
          return 'Today';
        }

        return `${DAYS_OF_THE_WEEK[window.getDay()]}`;
      }
    },
    created() {
      let scedule_function = fulfillment_type === 'in_store_pickup' ? 'getPickupTimes' : 'getDeliveryTimes';
      this.shipping_schedule[scedule_function]().then(response => {
        let all_windows = JSON.parse(response);
        this.next_window = all_windows.windows[0];
      });
    },
    template: '#js-cart-next-window'
  })
})((window.theme = window.theme || {}), window.Vue, jQuery);
