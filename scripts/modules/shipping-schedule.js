((theme, $) => {
  /**
   * Class returning the slot times
   */
  class ShippingSchedule {
    /**
     * Returns the delivery times if they're okay
     *
     * @param {string} [zip] - zipcode of the item
     * @constructs ShippingSchedule
     * @memberof ShippingSchedule
     */
    constructor() {
      this.user_location = !!theme.checkout ?
        theme.checkout.attributes._user_location :
        theme.cart.content.attributes._user_location;

      this.store_id = !!theme.checkout ?
        theme.checkout.attributes.store_id :
        theme.cart.content.attributes.store_id;
    }

    getPickupTimes() {
      if (!this.store_id) {
        //return $.when();
      }

      let params = {
        'store_id': this.store_id
      };

      return $.get('/search?view=shipping_windows', params)
        .fail((e) => {
          console.error('failure', e);
        });
    }

    getDeliveryTimes() {
      if (!this.store_id) {
        //return $.when();
      }

      let params = {
        'store_id': this.store_id,
        'customer_zipcode': this.user_location
      };

      return $.get('/search?view=shipping_windows', params)
        .fail((e) => {
          console.error('failure', e);
        });
    }
  }

  theme.shipping_schedule = new ShippingSchedule();
})(window.theme = window.theme || {}, jQuery);
