((theme, Vue, $) => {
  Vue.component('toggle-favorite', {
    delimiters: ['${', '}'],
    props: {
      product_handle: {
        type: String,
        required: true
      },
    },
    data() {
      return {
        on_wishlist: false
      }
    },
    methods: {
      toggle() {
        console.log('Button pressed');
      }
    },
    template: '#vue-toggle-favorite'
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
