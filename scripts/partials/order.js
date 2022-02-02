function initOrders() {
  $('.btn-order-details').click(function() {
    let button_id = $(this).attr('id');
    if ($(this).hasClass('active')) {
      $(this).removeClass('active');
      $('[data-order="' + button_id + '"]').removeClass('active');
      $('[data-order-details="' + button_id + '"]').removeClass('active').slideUp('slow');
    }
    else {
      $(this).addClass('active');
      $('[data-order="' + button_id + '"]').addClass('active');
      $('[data-order-details="' + button_id + '"]').addClass('active').slideDown('slow');
    }
  });

  $('.js-product-atc').each(function(index, element) {
    let inventory = null;
    const store_id = theme.customer?.store?.id;
    const product_id = $(this).data('product-id');
    const product_bundle = $(this).data('product-bundle');
    const is_product_available = $(this).data('available');

    theme.product_inventory.getInventory(store_id)
      .done(store => {
        const inventoryDetails = store[product_id];
        let inventories = [inventoryDetails ? inventoryDetails.quantity : 0];

        if (product_bundle.length) {
          inventories = product_bundle.map(item => {
            const product = store[item.product_id];
            const itemQty = item.qty || item.quantity;
            return product ? Math.floor(product.quantity / itemQty) : 0;
          });
        }

        inventory = Math.min(...inventories);

        if (inventory > 0 && is_product_available === true) {
          $(this).attr('disabled', false);
        }
      })
      .fail(() => {
        inventory = 0;
      });
  });

  $('.js-reorder').on('click', function(event) {
		event.preventDefault();
		$(this).closest('.js-order').find('.js-product-atc').trigger('click');
	});
}
