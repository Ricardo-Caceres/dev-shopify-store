((theme, $) => {
  const cart_mixin = {
    data() {
      return {
        cart: theme.cart
      }
    },
    computed: {
      total_price: function() {
        return Shopify.formatMoney(this.cart.content.display_subtotal);
      }
    }
  }


  function init() {
    new Vue({
      el: '.js-cart-flyout-app',
      mixins: [cart_mixin]
    });

    new Vue({
      el: '.js-cart-subtotal-app',
      mixins: [cart_mixin]
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
