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
   * A vue component to represent radio
   * button to select a fulfillment type
   */
  Vue.component('cart-fulfillment-types', {
    props: {
      cart: { type: Object, required: true },
      fulfillment_type: { type: Object, required: true },
      shipping_schedule: { type: Object, required: true }
    },
    data() {
      return {
        id: null, // A unique id to populate id attributes
        customer_logged_in: !!theme.customer,
        next_delivery_window: null,
        next_pickup_window: null
      }
    },
    computed: {
      /**
       * @returns {String} The remaining amount of money to get free shipping
       */
      remaining_balance() {
        return Shopify.formatMoney(
          Math.max(theme.settings.delivery_threshold - this.cart.content.display_subtotal, 0)
        );
      },
      /**
       * @returns {Number} The percentage of progress towards free shipping
       */
      threshold_progress() {
        return Math.min(this.cart.content.display_subtotal / theme.settings.delivery_threshold, 1);
      },
      /**
       * Delivery is only available if the cart's subtotal is hight enough
       * @returns {Boolean} Whether delivery is available
       */
      delivery_available() {
        return this.cart.content.display_subtotal >= theme.settings.delivery_threshold;
      },
      /**
       * @returns {String} The next delivery window, either today or a day of the week
       */
      formatted_delivery_window() {
        return formatWindow(this.next_delivery_window);
      },
      /**
       * @returns {String} The next pickup window, either today or a day of the week
       */
      formatted_pickup_window() {
        return formatWindow(this.next_pickup_window);
      }
    },
    created() {
      // Lookup the next available windows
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
