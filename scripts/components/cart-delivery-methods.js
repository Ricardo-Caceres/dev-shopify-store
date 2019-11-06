((theme, Vue, $) => {
  /**
   * A vue componen
   */
  Vue.component('cart-delivery-methods', {
    props: {
      cart: { type: Object, required: true }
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
    template: "#js-cart-delivery-methods"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
