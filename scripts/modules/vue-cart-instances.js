((theme, $) => {
  // A mixin to be shared by instances that use
  // the cart and its subtotal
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
    // Initialize the instance for the flyout
    new Vue({
      el: '.js-cart-flyout-app',
      mixins: [cart_mixin]
    });

    // Initialize the instance for the header's subtotal indicator
    new Vue({
      el: '.js-cart-subtotal-app',
      mixins: [cart_mixin]
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
