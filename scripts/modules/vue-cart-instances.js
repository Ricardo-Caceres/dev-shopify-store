((theme, Vue, $) => {
  let cart_flyout;

  // A mixin to be shared by instances that use
  // the cart and its subtotal
  const cart_mixin = {
    data() {
      return {
        cart: theme.cart,
        cart_flyout
      }
    },
    computed: {
      total_price: function() {
        return Shopify.formatMoney(this.cart.content.display_subtotal);
      }
    },
    methods: {
      open(event) {
        event.preventDefault();
        this.cart_flyout.open = true;
      },
      close(event) {
        event.preventDefault();
        this.cart_flyout.open = false;
      }
    }
  }


  function init() {
    cart_flyout = new theme.CartFlyout(document.querySelector('.js-cart-flyout'));
    theme.cart_flyout = cart_flyout;

    // Initialize the instance for the flyout
    new Vue({
      el: '.js-cart-flyout-app',
      mixins: [cart_mixin],
      data: {
        fulfillment_type: theme.currentFulfillmentType,
        shipping_schedule: theme.shipping_schedule
      },
      computed: {
        checkout_enabled() {
          return !!this.fulfillment_type.current_fulfillment;
        }
      },
      methods: {
        submit(event) {
          event.preventDefault();
        }
      }
    });

    // Initialize the instance for the header's subtotal indicator
    new Vue({
      el: '.js-cart-subtotal-app',
      mixins: [cart_mixin]
    });
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
