((theme, $) => {
  class CurrentFulfillmentType {
    constructor() {
      this._fulfillment_type = theme.cart.content.attributes.fulfillment_type;
      this._debouncedSave = $.debounce(500, this._saveFulfillmentType);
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
  }

  function init() {
    theme.currentFulfillmentType = new CurrentFulfillmentType();
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
