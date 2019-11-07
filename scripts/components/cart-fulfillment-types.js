((theme, Vue, $) => {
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
        customer_logged_in: !!theme.customer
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
      }
    },
    methods: {
    },
    mounted() {
      this.id = this._uid;
    },
    template: "#js-cart-fulfillment-types"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
