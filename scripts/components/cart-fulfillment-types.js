((theme, Vue, $) => {
  const DAYS_OF_THE_WEEK = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  function formatWindow(window) {
    if (!window) {
      return '';
    }

    let now = new Date();
    let window_date = new Date(window.start_time * 1000);
    if (now.toDateString() === window_date.toDateString()) {
      return 'hoy';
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
        customer_logged_in: !!theme.shopify_customer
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
       * The next delivery window
       * @returns {Object} A delivery window
       */
      next_delivery_window() {
        let delivery_windows = this.shipping_schedule.delivery_windows;

        if (!delivery_windows || !delivery_windows.window) {
          return null;
        }

        return delivery_windows.windows[0];
      },
      /**
       * The next pickup window
       * @returns {Object} A delivery window
       */
      next_pickup_window() {
        let pickup_windows = this.shipping_schedule.pickup_windows;

        if (!pickup_windows || !pickup_windows.window) {
          return null;
        }

        return pickup_windows.window[0];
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
      },
      has_store() {
        return !!this.shipping_schedule.store_id;
      },
      zip() {
        return this.shipping_schedule.user_location;
      }
    },
    methods: {
      openModal() {
        theme.trade_area_modal.openModal();
      }
    },
    mounted() {
      this.id = this._uid;
    },
    template: "#js-cart-fulfillment-types"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
