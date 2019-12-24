/**
 * Function to action the serving size toggle button
 * on the recipe blog article page.
 * Based on the selected serving size value,
 * all serving-elements are populated with html
 * from their respective data attribute.
 *
 * Also handles adding serving ingredients to the cart
 * when the ingredients atc button is clicked
 */

($ => {
  $(() => {
    var $serving_toggle_container = $('.js-serving-toggle');
    var $serving_toggle_triggers = $('.js-serving-trigger', $serving_toggle_container);
    var serving_toggle_elements = $('.js-serving-element', $serving_toggle_container).get();

    $serving_toggle_triggers.on('change', function() {
      var $trigger = $(this);
      var servingSizeData = 'serving-' + $trigger.val();
      var qtyData = 'qty-serving-' + $trigger.val();

      serving_toggle_elements.forEach(element => {
        var $element = $(element);
        var $atc = $element.siblings('.js-ingredient-atc');

        $element.html($element.data(servingSizeData));
        $atc.data('qty', $element.data(qtyData));
      });
    });

    /**
     * Subscribe to ingredient atc click events
     */
    $('.js-ingredient-atc').on('click', (event) => {
      event.preventDefault();

      const $atc = $(event.currentTarget);

      // From the product's url get a variant id and line item
      // properties from product metafields
      $.get($atc.attr('href') + '?view=ingredient-json', (response) => {
        const response_data = JSON.parse(response);
        theme.cart.add({
          id: response_data.variant_id,
          quantity: parseInt($atc.data('qty')),
          properties: response_data.properties
        }).done(() => theme.flyoutManager.open(theme.cart_flyout.id));
      });

      return false;
    })

  });
})(jQuery);
