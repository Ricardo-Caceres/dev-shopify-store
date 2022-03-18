((theme, Vue) => {
  /**
   * A vue component to remove out of stock items when changing zip
   */
  Vue.component('removed-items', {
    props: {
      storeId: { type: Number, required: true },
      cartContent: { type: Object, required: true },
      isFlyoutOpen: { type: Boolean, required: true },
    },
    data() {
      return {
        oosItems: [],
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
          this.getRemovedItems().then((oosItems) => {
            if(oosItems.length) {
              this.removeOosItems(oosItems);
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
            const cartItems = this.cartContent.items;
            const removedItems = cartItems.filter(item => {
              const inventoryDetails = store[item.product_id];

              if (inventoryDetails) return !inventoryDetails.quantity;

              // Since inventoryDetails was falsy, item is most likely a product set
              const { properties: { _product_set: productSetStr } } = item;
              let productMustBeRemoved = false;

              if (productSetStr) {
                const productSet = JSON.parse(productSetStr);

                if (productSet.length > 1) {
                  productMustBeRemoved = productSet.some((setItem) => !store[setItem.product_id].quantity);
                } else {
                  productMustBeRemoved = !store[productSet[0].product_id].quantity;
                }
              }
              return productMustBeRemoved;
            });

            this.oosItems = removedItems;
            return removedItems;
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
})((window.theme = window.theme || {}), window.Vue);
