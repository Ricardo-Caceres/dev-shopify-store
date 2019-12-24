((theme, $) => {
  $(() => {
    /**
     * A vue instance to maintain a list of
     * devlivery and pickup windows for the
     * user's current store and zip
     */
    theme.shipping_schedule = new Vue({
      data: {
        pickup_windows: {},
        delivery_windows: {},
        customer: theme.customer
      },
      computed: {
        store_id() {
          return this.customer.cart_store_id;
        },
        user_location() {
          return this.customer.zip;
        }
      },
      created() {
        this.updateShippingWindows();
      },
      methods: {
        updateShippingWindows() {
          if (!this.store_id || !this.user_location) {
            this.pickup_windows = {};
            this.delivery_windows = {};
            return;
          }

          let pickup_params = {
            'store_id': this.store_id
          };

          $.get('/apps/meat-me/in_store_pickup_availability_windows', pickup_params)
            .then(resp => {
              this.pickup_windows = resp;
            });

          let delivery_params = {
            'store_id': this.store_id,
            'customer_zipcode': this.user_location
          };

          $.get('/apps/meat-me/ship_from_store_availability_windows', delivery_params)
            .then(resp => {
              this.delivery_windows = resp;
            });
        }
      },
      watch: {
        store_id() {
          this.updateShippingWindows();
        },
        user_location() {
          this.updateShippingWindows();
        }
      }
    })
  });

})(window.theme = window.theme || {}, jQuery);
