((theme, Vue, $) => {
  let cart_flyout;
  const megaMenu =  document.querySelector('.js-mega-menu');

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
      },
      min_order_price: function() {
        return theme.settings.delivery_threshold;
      },
    },
    methods: {
      open(event) {
        if (!this.cart_flyout.open) {
          event.preventDefault();
          if (megaMenu.classList.contains('is-open')) {
            megaMenu.classList.remove('is-open')
          }
          this.cart_flyout.open = true;
        }
      },
      close(event) {
        event.preventDefault();
        this.cart_flyout.open = false;
      },
    }
  };


  const oos_mixin = {
    data() {
      return {
        oosItems: [],
        cart: theme.cart,
        customer: theme.customer,
        cart_flyout,
      };
    },
    computed: {
      storeId() {
        return this.customer.store_id;
      },
      isFlyoutOpen() {
        return cart_flyout.open;
      }
    },
    methods: {
      getOosItems() {
        return theme.product_inventory.getInventory(this.storeId).then(
          store => {
            const cartItems = this.cart.content.items;
            const removedItems = cartItems.filter(item => {
              const inventoryDetails = store[item.product_id];

              if (inventoryDetails) return !inventoryDetails.quantity;

              // Since inventoryDetails was falsy, item is most likely a product set
              const { properties: { _product_set: productSetStr } } = item;
              let productMustBeRemoved = false;

              const productSet = JSON.parse(productSetStr);

              if (productSet.length > 1) {
                productMustBeRemoved = productSet.some((setItem) => !store[setItem.product_id].quantity);
              }

              return productMustBeRemoved;
            });

            this.oosItems = removedItems;
            return removedItems;
          }
        );
      },
      removeOosItems(items) {
        return theme.cart.remove(items);
      }
    },
    watch: {
      isFlyoutOpen() {
        this.getOosItems().then((items) => {
          this.oosItems = items;
          this.removeOosItems(items)
        });
      }
    },
  }

  const fulfillment_mixin = {
    data() {
      return {
        customer: theme.customer
      };
    },
    computed: {
      checkout_enabled() {
        return this.customer.store_id;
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
        name: 'flyout-cart',
        mixins: [cart_mixin, fulfillment_mixin, oos_mixin]
      });
    }

    if (document.querySelector('.vue-cart-subtotal-app')) {
      // Initialize the instance for the header's subtotal indicator
      new Vue({
        el: '.vue-cart-subtotal-app',
        name: 'header-subtotal',
        mixins: [cart_mixin]
      });
    }


    if (document.querySelector('.vue-cart-page')) {
      new Vue({
        el: '.vue-cart-page',
        name: 'cart',
        mixins: [cart_mixin, fulfillment_mixin]
      })
    }
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
