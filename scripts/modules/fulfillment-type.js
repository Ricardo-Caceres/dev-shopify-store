((theme, $) => {
  class CurrentFulfillmentType {
    constructor() {
      this._fulfillment_type = theme.cart.content.attributes.fulfillment_type;
      this._debouncedSave = $.debounce(500, this._saveFulfillmentType);

      $(document).on('Cart:set', this._checkDeliveryThreshold.bind(this));
      this._checkDeliveryThreshold(null, theme.cart.content);
    }

    get current_fulfillment() {
      return this._fulfillment_type;
    }

    set current_fulfillment(value) {
      this._fulfillment_type = value;
      this._debouncedSave(value);
    }

    _saveFulfillmentType(fulfillment_type) {
      let type = fulfillment_type || '';
      theme.cart.updateAttributes({
        fulfillment_type: type
      });
    }

    _checkDeliveryThreshold(event, cart) {
      // Reset the fulfillment type if the user drops below the delivery threshold
      // or the cart is empty
      if (
        (this.current_fulfillment === 'delivery' && cart.display_subtotal < theme.settings.delivery_threshold) ||
        (this.current_fulfillment && cart.item_count === 0)
      ) {
        this.current_fulfillment = undefined;
      }
    }
  }

  function init() {
    theme.currentFulfillmentType = new CurrentFulfillmentType();
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
