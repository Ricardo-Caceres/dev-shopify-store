((theme, $) => {

  function init() {
    theme.vm = new Vue({
      el: '.js-cart-flyout-app',
      data: {
        cart: theme.cart
      },
      computed: {
        total_price: function() {
          return Shopify.formatMoney(this.cart.content.total_price);
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
