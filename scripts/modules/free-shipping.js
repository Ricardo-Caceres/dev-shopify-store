((theme, $) => {

  const SHIPPING_PROPERTY = '_customer';


  class FreeShipping {
    constructor() {
      this.update();
      $(document).on('cart_set', this.update.bind(this));
    }

    update() {
      if (theme.cart.content && theme.cart.content.items) {
        this.update_products(!!theme.customer);
      }
    }

    update_products() {
      let deferred = [];
      let property_value = 'logged_in';

      // Set shipping status on all items
      if(theme.shopify_customer) {
        theme.cart.content.items.forEach(item => {
          if (!item.properties || item.properties[SHIPPING_PROPERTY] !== property_value) {
            let update_item = {
              id: item.key,
              quantity: item.quantity,
              properties: item.properties || {}
            }

            update_item.properties[SHIPPING_PROPERTY] = property_value;
            deferred.push(theme.cart.change(update_item));
          }
        });
      } else {
        theme.cart.content.items.forEach(item => {
          if (item.properties && item.properties[SHIPPING_PROPERTY] === property_value) {
            let update_item = {
              id: item.key,
              quantity: item.quantity,
              properties: item.properties || {}
            }

            delete update_item.properties[SHIPPING_PROPERTY]
            deferred.push(theme.cart.change(update_item));
          }
        });
      }

      if (!deferred.length || !theme.checkout) {
        return;
      }

      // Reload if there are items updated and we are in checkout
      $.when.apply($, deferred).done(() => {
        location.reload();
      });
    }
  }

  theme.free_shipping = new FreeShipping();

})(window.theme = window.theme || {}, jQuery);
