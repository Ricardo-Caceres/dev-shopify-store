((theme, Vue, $) => {
  const DAYS_OF_THE_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function formatWindow(window) {
    if (!window) {
      return '';
    }

    let now = new Date();
    let window_date = new Date(window.start_time * 1000);
    if (now.toDateString() === window_date.toDateString()) {
      return 'Today';
    }

    return `${DAYS_OF_THE_WEEK[window_date.getDay()]}`;
  }

  /**
   * A vue componen
   */
  Vue.component('cart-fulfillment-types', {
    props: {
      cart: { type: Object, required: true },
      fulfillment_type: { type: Object, required: true },
      shipping_schedule: { type: Object, required: true }
    },
    data() {
      return {
        id: null,
        customer_logged_in: !!theme.customer,
        next_delivery_window: null,
        next_pickup_window: null
      }
    },
    computed: {
      remaining_balance() {
        return Shopify.formatMoney(
          Math.max(theme.settings.delivery_threshold - this.cart.content.display_subtotal, 0)
        );
      },
      threshold_progress() {
        return Math.min(this.cart.content.display_subtotal / theme.settings.delivery_threshold, 1);
      },
      delivery_available() {
        return this.cart.content.display_subtotal >= theme.settings.delivery_threshold;
      },
      formatted_delivery_window() {
        return formatWindow(this.next_delivery_window);
      },
      formatted_pickup_window() {
        return formatWindow(this.next_pickup_window);
      }
    },
    methods: {
    },
    created() {
      this.shipping_schedule.getPickupTimes().then(resp => {
        let all_windows = JSON.parse(resp);
        this.next_pickup_window = all_windows.windows[0];
      });
      this.shipping_schedule.getDeliveryTimes().then(resp => {
        let all_windows = JSON.parse(resp);
        this.next_delivery_window = all_windows.windows[0];
      });
    },
    mounted() {
      this.id = this._uid;
    },
    template: "#js-cart-fulfillment-types"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
