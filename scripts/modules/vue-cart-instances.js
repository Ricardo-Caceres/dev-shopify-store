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
        if (!this.cart_flyout.open) {
          event.preventDefault();
          this.cart_flyout.open = true;
        }
      },
      close(event) {
        event.preventDefault();
        this.cart_flyout.open = false;
      }
    }
  }

  const fulfillment_mixin = {
    data() {
      return {
        fulfillment_type: theme.currentFulfillmentType,
        shipping_schedule: theme.shipping_schedule,
        customer: theme.customer
      };
    },
    computed: {
      checkout_enabled() {
        return !!this.fulfillment_type.current_fulfillment
          && this.customer.cart_store_id;
      }
    }
  }


  function init() {
    cart_flyout = new theme.CartFlyout(document.querySelector('.js-cart-flyout'));
    theme.cart_flyout = cart_flyout;

    if (document.querySelector('.vue-cart-flyout')) {
      // Initialize the instance for the flyout
      new Vue({
        el: '.vue-cart-flyout',
        mixins: [cart_mixin, fulfillment_mixin]
      });
    }

    if (document.querySelector('.vue-cart-subtotal-app')) {
      // Initialize the instance for the header's subtotal indicator
      new Vue({
        el: '.vue-cart-subtotal-app',
        mixins: [cart_mixin]
      });
    }


    if (document.querySelector('.vue-cart-page')) {
      new Vue({
        el: '.vue-cart-page',
        mixins: [cart_mixin, fulfillment_mixin]
      })
    }
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
