((theme, $) => {

  function init() {
    theme.vm = new Vue({
      el: '.js-cart-flyout-app',
      data: {
        cart: theme.cart.content
      },
      computed: {
        total_price: function() {
          return Shopify.formatMoney(this.cart.total_price);
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
