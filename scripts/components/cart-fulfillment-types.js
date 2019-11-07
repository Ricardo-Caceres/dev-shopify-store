((theme, Vue, $) => {
  /**
   * A vue componen
   */
  Vue.component('cart-fulfillment-types', {
    props: {
      cart: { type: Object, required: true },
      fulfillment_type: { type: Object, required: true }
    },
    data() {
      return {
        id: null
      }
    },
    computed: {
    },
    methods: {
    },
    mounted() {
      this.id = this._uid;
    },
    template: "#js-cart-fulfillment-types"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
