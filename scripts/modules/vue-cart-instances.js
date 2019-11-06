((theme, $) => {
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

  Vue.directive('flyout-focus', {
    bind (el, binding, vnode) {
      //console.log(this, el, vnode);
      /*el.clickOutsideEvent = function (event) {
        // here I check that click was outside the el and his childrens
        if (!(el == event.target || el.contains(event.target))) {
          // and if it did, call method provided in attribute value
          vnode.context[binding.expression](event);
        }
      };*/
      //document.body.addEventListener('click', el.clickOutsideEvent)
      vnode.context[binding.expression].addFocusElement(el);
    },
    unbind (el) {
      //document.body.removeEventListener('click', el.clickOutsideEvent)
      vnode.context[binding.expression].removeFocusElement(el);
    },
  });


  function init() {
    cart_flyout = new theme.CartFlyout(document.querySelector('.js-cart-flyout'));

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
