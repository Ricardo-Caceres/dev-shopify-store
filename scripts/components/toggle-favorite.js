((theme, Vue, $) => {
  /**
   * A compontent to show a button to
   * toggle whether a product is on the wishlist
   */
  Vue.component('toggle-favorite', {
    delimiters: ['${', '}'],
    props: {
      product_handle: {
        type: String,
        required: true
      },
    },
    computed: {
      on_wishlist() {
        return theme.wishlist.wishlist.indexOf(this.product_handle) >= 0;
      }
    },
    methods: {
      toggle(e) {
        e.preventDefault();
        if (!this.on_wishlist) {
          theme.wishlist.addProduct(this.product_handle);
        } else {
          theme.wishlist.removeProduct(this.product_handle);
        }
      }
    },
    template: '#vue-toggle-favorite'
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
