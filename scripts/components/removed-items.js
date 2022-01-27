((theme, Vue, $) => {
  /**
   * A vue component to represent a single line item
   */
  Vue.component('removed-items', {
    props: {
      storeId: { type: Number, required: true },
      cartContent: { type: Object, required: true },
      isFlyoutOpen: { type: Boolean, required: true },
    },
    data() {
      return {
        oos_items: [],
        showOosMessaging: false,
      };
    },
    watch: {
      storeId: {
        handler: function(val) {
          this.getRemovedItems();
        },
        immediate: true
      },
      isFlyoutOpen(isOpen) {
        if (isOpen) {
          this.getRemovedItems().then((oos_items) => {
            if(oos_items.length) {
              this.removeOosItems(oos_items);
            }
          })
        } else {
          this.showOosMessaging = false;
        }
      }
    },
    methods: {
      getRemovedItems() {
        return theme.product_inventory.getInventory(this.storeId).then(
          store => {
            const cart_items = this.cartContent.items;
            const removed_items = cart_items.filter(item => {
              return !store[item.product_id]?.quantity;
            });
            this.oos_items = removed_items;
            return removed_items;
          }
        );
      },
      removeOosItems(items) {
        return theme.cart.remove(items).then(() => {
          this.showOosMessaging = true;
        });
      }
    },
    template: "#vue-removed-items"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
